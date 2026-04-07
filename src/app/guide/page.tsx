"use client";

import { useState } from "react";
import { GUIDE_TOPICS } from "@/lib/guidance";

export default function Guide() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-earth">Pottery Guide</h1>
        <p className="text-clay text-sm mt-1">
          From wet clay to finished piece
        </p>
      </header>

      <div className="space-y-2">
        {GUIDE_TOPICS.map((topic, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className="bg-warm-white rounded-xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span className="font-medium text-earth">{topic.title}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className={`w-5 h-5 text-clay transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isOpen && (
                <div className="px-4 pb-4">
                  <p className="text-sm text-clay mb-3">{topic.content}</p>
                  <ul className="space-y-2">
                    {topic.tips.map((tip, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-clay"
                      >
                        <span className="text-terracotta mt-0.5 shrink-0">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick reference */}
      <div className="mt-6 bg-sage/5 border border-sage-light/30 rounded-xl p-4">
        <h2 className="font-medium text-earth mb-2">Quick Reference</h2>
        <div className="space-y-2 text-sm text-clay">
          <p>
            <strong>Wet → Leather Hard:</strong> Clay firms up, cool to touch,
            holds shape. Best for trimming.
          </p>
          <p>
            <strong>Leather Hard → Bone Dry:</strong> All moisture gone. Feels
            warm, light, and uniform in colour.
          </p>
          <p>
            <strong>Bone Dry → Bisque:</strong> Final inspection for
            cracks. First firing at cone 06.
          </p>
          <p>
            <strong>Bisque → Glazed:</strong> Apply glaze by dipping, pouring,
            or brushing. Let dry 24hrs.
          </p>
          <p>
            <strong>Glaze Fired → Done:</strong> Your piece is complete!
            Let kiln cool fully before opening.
          </p>
        </div>
      </div>
    </div>
  );
}
