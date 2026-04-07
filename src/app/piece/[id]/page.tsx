"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { PotteryPiece, DryingStage } from "@/lib/types";
import { getPieceById, advanceStage, archivePiece, deletePiece } from "@/lib/storage";
import {
  getStageName,
  getStageShortName,
  getStageAction,
  getNextStage,
  getUrgency,
  getEstimatedRangeText,
  formatTimeAgo,
  formatDuration,
  ALL_STAGES,
} from "@/lib/drying";

const STAGE_TIPS: Record<DryingStage, string> = {
  wet: "Keep covered with plastic when not working on it. Attach handles now while clay is soft.",
  leather_hard: "Perfect time to trim! Clay should feel like firm cheese — cool but not cold.",
  bone_dry: "Handle carefully — very fragile. Check for even colour (no dark damp spots).",
  ready_for_bisque: "Make sure it's completely bone dry before loading. Any moisture = danger!",
  bisque_fired: "Your piece survived its first fire! Clean off dust before glazing.",
  glazed: "Handle carefully to avoid fingerprints. Let dry 24 hours before firing.",
  glaze_fired: "Let the kiln cool completely. Don't rush — crazing can happen if opened too early.",
  completed: "Congratulations! Your piece has completed its full journey.",
};

export default function PieceDetail() {
  const params = useParams();
  const router = useRouter();
  const [piece, setPiece] = useState<PotteryPiece | null>(null);
  const [mounted, setMounted] = useState(false);
  const [showArchiveForm, setShowArchiveForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [completionNotes, setCompletionNotes] = useState("");
  const [completionImage, setCompletionImage] = useState<string | undefined>();
  const [imagePreview, setImagePreview] = useState<string | undefined>();

  const id = params.id as string;

  useEffect(() => {
    setMounted(true);
    const p = getPieceById(id);
    if (!p) {
      router.push("/");
      return;
    }
    setPiece(p);
  }, [id, router]);

  if (!mounted || !piece) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-clay-light">Loading...</div>
      </div>
    );
  }

  const nextStage = getNextStage(piece.currentStage);
  const urgency = getUrgency(piece);
  const currentStageIndex = ALL_STAGES.indexOf(piece.currentStage);

  const handleAdvance = () => {
    if (!nextStage) return;
    advanceStage(piece.id, nextStage);
    setPiece(getPieceById(piece.id) || piece);
  };

  const handleArchive = () => {
    archivePiece(piece.id, completionNotes.trim() || undefined, completionImage);
    router.push("/");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 800;
        let width = img.width;
        let height = img.height;

        if (width > height && width > maxSize) {
          height = (height * maxSize) / width;
          width = maxSize;
        } else if (height > maxSize) {
          width = (width * maxSize) / height;
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
        setCompletionImage(dataUrl);
        setImagePreview(dataUrl);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDelete = () => {
    deletePiece(piece.id);
    router.push("/");
  };

  return (
    <div>
      {/* Back button */}
      <button
        onClick={() => router.push("/")}
        className="flex items-center gap-1 text-clay hover:text-earth mb-4 transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        <span className="text-sm">Back</span>
      </button>

      {/* Piece header */}
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-earth">{piece.name}</h1>
        <p className="text-clay text-sm mt-1">
          {piece.clayType} · {piece.formType} · {piece.thickness} ·{" "}
          {piece.storageMethod.replace(/_/g, " ")}
        </p>
        <p className="text-xs text-clay-light mt-1">
          Created {formatTimeAgo(piece.createdAt)}
        </p>
      </header>

      {/* Stage progress */}
      <div className="bg-warm-white rounded-xl p-4 shadow-sm mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-earth">Progress</h2>
          <span className="text-xs text-clay">
            Stage {currentStageIndex + 1} of {ALL_STAGES.length}
          </span>
        </div>
        <div className="flex items-center gap-0.5 mb-2">
          {ALL_STAGES.map((stage, i) => (
            <div key={stage} className="flex-1">
              <div
                className={`h-2 w-full rounded-full ${
                  i <= currentStageIndex
                    ? "bg-terracotta"
                    : "bg-clay-light/20"
                }`}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          {ALL_STAGES.map((stage, i) => (
            <span
              key={stage}
              className={`text-[9px] leading-tight text-center flex-1 ${
                i === currentStageIndex ? "text-terracotta font-semibold" : "text-clay-light"
              }`}
            >
              {getStageShortName(stage)}
            </span>
          ))}
        </div>
      </div>

      {/* Current status card */}
      <div
        className={`rounded-xl p-4 mb-4 border-l-4 ${
          urgency === "green"
            ? "border-l-green-warm bg-green-warm/5"
            : urgency === "amber"
            ? "border-l-amber-warm bg-amber-warm/5"
            : "border-l-red-warm bg-red-warm/5"
        }`}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-semibold text-earth">
            Currently: {getStageName(piece.currentStage)}
          </span>
        </div>
        <p className="text-sm text-clay mb-2">
          💡 {getStageAction(piece.currentStage)}
        </p>
        {nextStage && (
          <p className="text-xs text-clay">
            ⏱️ Est. time to {getStageName(nextStage)}:{" "}
            {getEstimatedRangeText(
              piece.thickness,
              piece.storageMethod,
              piece.currentStage
            )}
          </p>
        )}
      </div>

      {/* Tip */}
      <div className="bg-sage/5 border border-sage-light/30 rounded-xl p-4 mb-6">
        <p className="text-sm text-sage">
          📝 {STAGE_TIPS[piece.currentStage]}
        </p>
      </div>

      {/* Action buttons */}
      <div className="space-y-3 mb-6">
        {nextStage && (
          <button
            onClick={handleAdvance}
            className="w-full bg-terracotta text-white py-4 rounded-xl text-lg font-medium hover:bg-terracotta-dark transition-colors"
          >
            Mark as {getStageName(nextStage)}
          </button>
        )}

        {/* Archive form — shown at completed stage or when user clicks archive early */}
        {(piece.currentStage === "completed" && !showArchiveForm) && (
          <button
            onClick={() => setShowArchiveForm(true)}
            className="w-full bg-earth text-white py-4 rounded-xl text-lg font-medium hover:bg-earth/90 transition-colors"
          >
            ✨ Archive finished piece
          </button>
        )}

        {/* Archive early option for post-bisque stages */}
        {!showArchiveForm && piece.currentStage !== "completed" && (
          <button
            onClick={() => setShowArchiveForm(true)}
            className="w-full text-clay py-2 rounded-xl text-sm font-medium hover:text-earth transition-colors"
          >
            Archive early
          </button>
        )}

        {showArchiveForm && (
          <div className="bg-warm-white border border-clay-light/30 rounded-xl p-4 space-y-4">
            <h3 className="font-semibold text-earth">Archive this piece</h3>

            {/* Completion notes */}
            <div>
              <label className="block text-sm font-medium text-earth mb-1">
                How did it go? (optional)
              </label>
              <textarea
                value={completionNotes}
                onChange={(e) => setCompletionNotes(e.target.value)}
                placeholder="e.g. Trimmed nicely, no cracks, glaze turned out great..."
                rows={3}
                className="w-full px-3 py-2 rounded-lg border border-clay-light/30 bg-cream text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta resize-none text-sm"
              />
            </div>

            {/* Image upload */}
            <div>
              <label className="block text-sm font-medium text-earth mb-1">
                Add a photo (optional)
              </label>
              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Piece photo"
                    className="w-full rounded-lg object-cover max-h-48"
                  />
                  <button
                    onClick={() => {
                      setCompletionImage(undefined);
                      setImagePreview(undefined);
                    }}
                    className="absolute top-2 right-2 bg-earth/70 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm hover:bg-earth/90"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-clay-light/30 rounded-lg cursor-pointer hover:border-terracotta/30 transition-colors">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-clay-light">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                  </svg>
                  <span className="text-sm text-clay">Tap to add a photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Archive buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleArchive}
                className="flex-1 bg-earth text-white py-3 rounded-lg font-medium hover:bg-earth/90 transition-colors"
              >
                Archive piece
              </button>
              <button
                onClick={() => {
                  setShowArchiveForm(false);
                  setCompletionNotes("");
                  setCompletionImage(undefined);
                  setImagePreview(undefined);
                }}
                className="flex-1 bg-clay-light/20 text-earth py-3 rounded-lg font-medium hover:bg-clay-light/30 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Remove piece */}
        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full text-red-warm/60 py-3 rounded-xl text-sm font-medium hover:text-red-warm transition-colors"
          >
            Remove piece
          </button>
        ) : (
          <div className="bg-red-warm/5 border border-red-warm/20 rounded-xl p-4">
            <p className="text-sm text-earth mb-3">
              Remove this piece permanently? This can&apos;t be undone.
            </p>
            <div className="flex gap-2">
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-warm text-white py-2 rounded-lg font-medium hover:bg-red-warm/90 transition-colors"
              >
                Yes, remove
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 bg-clay-light/20 text-earth py-2 rounded-lg font-medium hover:bg-clay-light/30 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Timeline */}
      <div className="bg-warm-white rounded-xl p-4 shadow-sm mb-4">
        <h2 className="text-sm font-medium text-earth mb-3">Timeline</h2>
        <div className="space-y-3">
          {piece.transitions.map((t, i) => {
            const prevTime =
              i > 0 ? piece.transitions[i - 1].timestamp : null;
            const duration = prevTime ? t.timestamp - prevTime : null;
            return (
              <div key={i} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-terracotta mt-0.5" />
                  {i < piece.transitions.length - 1 && (
                    <div className="w-0.5 h-6 bg-terracotta/20 mt-1" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-earth">
                    {getStageName(t.stage)}
                  </p>
                  <p className="text-xs text-clay">
                    {new Date(t.timestamp).toLocaleString()}
                    {duration && (
                      <span className="text-clay-light">
                        {" "}
                        · took {formatDuration(duration)}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Notes */}
      {piece.notes && (
        <div className="bg-warm-white rounded-xl p-4 shadow-sm">
          <h2 className="text-sm font-medium text-earth mb-2">Notes</h2>
          <p className="text-sm text-clay">{piece.notes}</p>
        </div>
      )}
    </div>
  );
}
