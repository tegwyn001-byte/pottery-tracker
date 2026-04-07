"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PotteryPiece } from "@/lib/types";
import { getActivePieces } from "@/lib/storage";
import {
  getStageName,
  getStageAction,
  getUrgency,
  getEstimatedRangeText,
  formatTimeAgo,
  Urgency,
} from "@/lib/drying";

const URGENCY_STYLES: Record<Urgency, string> = {
  green: "border-l-green-warm bg-green-warm/5",
  amber: "border-l-amber-warm bg-amber-warm/5",
  red: "border-l-red-warm bg-red-warm/5",
};

const URGENCY_BADGE: Record<Urgency, { label: string; className: string }> = {
  green: { label: "On track", className: "bg-green-warm/15 text-green-warm" },
  amber: { label: "Check soon", className: "bg-amber-warm/15 text-amber-warm" },
  red: { label: "Overdue", className: "bg-red-warm/15 text-red-warm" },
};

const FORM_EMOJI: Record<string, string> = {
  bowl: "🥣",
  mug: "☕",
  plate: "🍽️",
  vase: "🏺",
  other: "🫙",
};

export default function Dashboard() {
  const [pieces, setPieces] = useState<PotteryPiece[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setPieces(getActivePieces());
  }, []);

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
        <h1 className="text-2xl font-bold text-earth">
          🏺 PotTracker
        </h1>
        <p className="text-clay text-sm mt-1">
          {pieces.length === 0
            ? "No pieces yet — add one to get started"
            : `${pieces.length} piece${pieces.length === 1 ? "" : "s"} in progress`}
        </p>
      </header>

      {/* Install banner */}
      <Link
        href="/install"
        className="flex items-center gap-3 bg-warm-white border border-clay-light/20 rounded-xl p-3 mb-6 hover:shadow-sm transition-shadow"
      >
        <span className="text-2xl">📲</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-earth">
            Install on your phone
          </p>
          <p className="text-xs text-clay">
            Add to home screen for the best experience
          </p>
        </div>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="w-5 h-5 text-clay-light shrink-0"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </Link>

      {pieces.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🫙</div>
          <p className="text-clay mb-6">Your pottery shelf is empty</p>
          <Link
            href="/add"
            className="inline-flex items-center gap-2 bg-terracotta text-white px-6 py-3 rounded-xl text-lg font-medium hover:bg-terracotta-dark transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add your first piece
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {pieces.map((piece) => {
            const urgency = getUrgency(piece);
            const badge = URGENCY_BADGE[urgency];
            return (
              <Link key={piece.id} href={`/piece/${piece.id}`}>
                <div
                  className={`border-l-4 rounded-xl p-4 bg-warm-white shadow-sm hover:shadow-md transition-shadow ${URGENCY_STYLES[urgency]}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl shrink-0">
                        {FORM_EMOJI[piece.formType] || "🫙"}
                      </span>
                      <div className="min-w-0">
                        <h2 className="font-semibold text-earth truncate">
                          {piece.name}
                        </h2>
                        <p className="text-xs text-clay truncate">
                          {piece.clayType} · {piece.formType}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium bg-terracotta/10 text-terracotta px-2 py-0.5 rounded-full whitespace-nowrap">
                      {getStageName(piece.currentStage)}
                    </span>
                    <span className="text-xs text-clay truncate">
                      · Created {formatTimeAgo(piece.createdAt)}
                    </span>
                  </div>

                  <div className="text-xs text-clay mb-1">
                    <span className="font-medium">Est. to next stage:</span>{" "}
                    {getEstimatedRangeText(
                      piece.thickness,
                      piece.storageMethod,
                      piece.currentStage
                    )}
                  </div>

                  <p className="text-sm text-clay-light italic">
                    💡 {getStageAction(piece.currentStage)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
