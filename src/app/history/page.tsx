"use client";

import { useEffect, useState } from "react";
import { PotteryPiece } from "@/lib/types";
import { getArchivedPieces, deletePiece } from "@/lib/storage";
import { getStageName, formatDuration } from "@/lib/drying";

const FORM_EMOJI: Record<string, string> = {
  bowl: "🥣",
  mug: "☕",
  plate: "🍽️",
  vase: "🏺",
  other: "🫙",
};

export default function History() {
  const [pieces, setPieces] = useState<PotteryPiece[]>([]);
  const [mounted, setMounted] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [expandedImageId, setExpandedImageId] = useState<string | null>(null);

  const refreshPieces = () => {
    setPieces(
      getArchivedPieces().sort(
        (a, b) => (b.archivedAt || 0) - (a.archivedAt || 0)
      )
    );
  };

  useEffect(() => {
    setMounted(true);
    refreshPieces();
  }, []);

  const handleDelete = (id: string) => {
    deletePiece(id);
    setDeleteConfirmId(null);
    refreshPieces();
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-clay-light">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-earth">History</h1>
        <p className="text-clay text-sm mt-1">
          {pieces.length === 0
            ? "No archived pieces yet"
            : `${pieces.length} completed piece${pieces.length === 1 ? "" : "s"}`}
        </p>
      </header>

      {pieces.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📚</div>
          <p className="text-clay">
            Archived pieces will appear here so you can learn from past drying
            times.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {pieces.map((piece) => {
            const totalTime = piece.archivedAt
              ? piece.archivedAt - piece.createdAt
              : piece.transitions[piece.transitions.length - 1].timestamp -
                piece.createdAt;

            return (
              <div
                key={piece.id}
                className="bg-warm-white rounded-xl p-4 shadow-sm"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-xl">
                    {FORM_EMOJI[piece.formType] || "🫙"}
                  </span>
                  <div className="flex-1">
                    <h2 className="font-semibold text-earth">{piece.name}</h2>
                    <p className="text-xs text-clay">
                      {piece.clayType} · {piece.formType} · {piece.thickness} ·{" "}
                      {piece.storageMethod.replace(/_/g, " ")}
                    </p>
                    <p className="text-xs text-clay-light mt-0.5">
                      Total drying time: {formatDuration(totalTime)}
                    </p>
                  </div>
                </div>

                {/* Completion image */}
                {piece.completionImage && (
                  <div className="mb-3">
                    <img
                      src={piece.completionImage}
                      alt={`${piece.name} finished`}
                      className="w-full rounded-lg object-cover max-h-48 cursor-pointer"
                      onClick={() => setExpandedImageId(piece.id)}
                    />
                  </div>
                )}

                {/* Completion notes */}
                {piece.completionNotes && (
                  <div className="mb-3 bg-sage/5 border border-sage-light/30 rounded-lg p-3">
                    <p className="text-xs text-sage">
                      ✨ {piece.completionNotes}
                    </p>
                  </div>
                )}

                {/* Mini timeline */}
                <div className="pl-2 border-l-2 border-terracotta/20 space-y-1.5">
                  {piece.transitions.map((t, i) => {
                    const prevTime =
                      i > 0 ? piece.transitions[i - 1].timestamp : null;
                    const duration = prevTime ? t.timestamp - prevTime : null;
                    return (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-terracotta/60 -ml-[5px]" />
                        <span className="text-xs font-medium text-earth">
                          {getStageName(t.stage)}
                        </span>
                        <span className="text-xs text-clay-light">
                          {new Date(t.timestamp).toLocaleDateString()}
                          {duration && ` · ${formatDuration(duration)}`}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {piece.notes && (
                  <p className="text-xs text-clay mt-3 italic">
                    📝 {piece.notes}
                  </p>
                )}

                {/* Remove button */}
                <div className="mt-3 pt-3 border-t border-clay-light/15">
                  {deleteConfirmId === piece.id ? (
                    <div className="bg-red-warm/5 border border-red-warm/20 rounded-lg p-3">
                      <p className="text-xs text-earth mb-2">
                        Remove this piece permanently?
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDelete(piece.id)}
                          className="flex-1 bg-red-warm text-white py-1.5 rounded-lg text-xs font-medium hover:bg-red-warm/90 transition-colors"
                        >
                          Yes, remove
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="flex-1 bg-clay-light/20 text-earth py-1.5 rounded-lg text-xs font-medium hover:bg-clay-light/30 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirmId(piece.id)}
                      className="text-xs text-red-warm/50 hover:text-red-warm transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Expanded image overlay */}
      {expandedImageId && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setExpandedImageId(null)}
        >
          <div className="relative max-w-lg w-full">
            <img
              src={
                pieces.find((p) => p.id === expandedImageId)?.completionImage
              }
              alt="Expanded view"
              className="w-full rounded-xl object-contain max-h-[80vh]"
            />
            <button
              onClick={() => setExpandedImageId(null)}
              className="absolute top-3 right-3 bg-white/20 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm hover:bg-white/30 backdrop-blur-sm"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
