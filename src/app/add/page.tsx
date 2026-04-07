"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addPiece } from "@/lib/storage";
import { FormType, Thickness, StorageMethod } from "@/lib/types";
import { getEstimatedRangeText } from "@/lib/drying";

const FORM_TYPES: { value: FormType; label: string; emoji: string }[] = [
  { value: "bowl", label: "Bowl", emoji: "🥣" },
  { value: "mug", label: "Mug", emoji: "☕" },
  { value: "plate", label: "Plate", emoji: "🍽️" },
  { value: "vase", label: "Vase", emoji: "🏺" },
  { value: "other", label: "Other", emoji: "🫙" },
];

const THICKNESSES: { value: Thickness; label: string; desc: string }[] = [
  { value: "thin", label: "Thin", desc: "~5mm or less" },
  { value: "medium", label: "Medium", desc: "~5-10mm" },
  { value: "thick", label: "Thick", desc: "~10mm+" },
];

const STORAGE_METHODS: { value: StorageMethod; label: string; desc: string }[] = [
  { value: "open_air", label: "Open Air", desc: "Dries fastest" },
  { value: "under_plastic", label: "Under Plastic", desc: "Slow, controlled" },
  { value: "damp_box", label: "Damp Box", desc: "Slowest, most even" },
];

export default function AddPiece() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [clayType, setClayType] = useState("");
  const [formType, setFormType] = useState<FormType>("bowl");
  const [thickness, setThickness] = useState<Thickness>("medium");
  const [storageMethod, setStorageMethod] = useState<StorageMethod>("under_plastic");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addPiece({
      name: name.trim(),
      clayType: clayType.trim() || "Unknown clay",
      formType,
      thickness,
      storageMethod,
      notes: notes.trim(),
    });

    router.push("/");
  };

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-earth">Add a Piece</h1>
        <p className="text-clay text-sm mt-1">
          Tell us about your new creation
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-earth mb-1">
            Piece name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Morning mug"
            required
            className="w-full px-4 py-3 rounded-xl border border-clay-light/30 bg-warm-white text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
          />
        </div>

        {/* Clay type */}
        <div>
          <label className="block text-sm font-medium text-earth mb-1">
            Clay type
          </label>
          <input
            type="text"
            value={clayType}
            onChange={(e) => setClayType(e.target.value)}
            placeholder="e.g. Stoneware, Porcelain, Earthenware"
            className="w-full px-4 py-3 rounded-xl border border-clay-light/30 bg-warm-white text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
          />
        </div>

        {/* Form type */}
        <div>
          <label className="block text-sm font-medium text-earth mb-2">
            What did you make?
          </label>
          <div className="grid grid-cols-5 gap-2">
            {FORM_TYPES.map((ft) => (
              <button
                key={ft.value}
                type="button"
                onClick={() => setFormType(ft.value)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                  formType === ft.value
                    ? "border-terracotta bg-terracotta/5"
                    : "border-clay-light/20 bg-warm-white hover:border-clay-light/40"
                }`}
              >
                <span className="text-2xl">{ft.emoji}</span>
                <span className="text-xs font-medium">{ft.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Thickness */}
        <div>
          <label className="block text-sm font-medium text-earth mb-2">
            Approximate thickness
          </label>
          <div className="grid grid-cols-3 gap-2">
            {THICKNESSES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setThickness(t.value)}
                className={`flex flex-col items-center gap-0.5 p-3 rounded-xl border-2 transition-all ${
                  thickness === t.value
                    ? "border-terracotta bg-terracotta/5"
                    : "border-clay-light/20 bg-warm-white hover:border-clay-light/40"
                }`}
              >
                <span className="text-sm font-medium">{t.label}</span>
                <span className="text-xs text-clay">{t.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Storage method */}
        <div>
          <label className="block text-sm font-medium text-earth mb-2">
            How are you storing it?
          </label>
          <div className="space-y-2">
            {STORAGE_METHODS.map((sm) => (
              <button
                key={sm.value}
                type="button"
                onClick={() => setStorageMethod(sm.value)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all text-left ${
                  storageMethod === sm.value
                    ? "border-terracotta bg-terracotta/5"
                    : "border-clay-light/20 bg-warm-white hover:border-clay-light/40"
                }`}
              >
                <div>
                  <span className="text-sm font-medium">{sm.label}</span>
                  <span className="text-xs text-clay ml-2">{sm.desc}</span>
                </div>
                {storageMethod === sm.value && (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-terracotta">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Drying estimate preview */}
        <div className="bg-sage/5 border border-sage-light/30 rounded-xl p-4">
          <p className="text-sm text-sage font-medium">
            ⏱️ Estimated time to leather hard:{" "}
            {getEstimatedRangeText(thickness, storageMethod, "wet")}
          </p>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-earth mb-1">
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any details to remember..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-clay-light/30 bg-warm-white text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta resize-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!name.trim()}
          className="w-full bg-terracotta text-white py-4 rounded-xl text-lg font-medium hover:bg-terracotta-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Start tracking
        </button>
      </form>
    </div>
  );
}
