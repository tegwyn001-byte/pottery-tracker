"use client";

import { useRouter } from "next/navigation";

export default function InstallGuide() {
  const router = useRouter();

  return (
    <div>
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1 text-clay hover:text-earth mb-4 transition-colors"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        <span className="text-sm">Back</span>
      </button>

      <header className="mb-6">
        <h1 className="text-2xl font-bold text-earth">Install PotTracker</h1>
        <p className="text-clay text-sm mt-1">
          Add it to your home screen so it works like a real app
        </p>
      </header>

      {/* iPhone */}
      <div className="bg-warm-white rounded-xl p-5 shadow-sm mb-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">🍎</span>
          <h2 className="text-lg font-semibold text-earth">
            iPhone / iPad (Safari)
          </h2>
        </div>
        <ol className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center text-sm font-bold">
              1
            </span>
            <p className="text-sm text-clay pt-0.5">
              Open this page in <strong>Safari</strong> (it won&apos;t work from
              Chrome or other browsers on iPhone)
            </p>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center text-sm font-bold">
              2
            </span>
            <div className="text-sm text-clay pt-0.5">
              <p>
                Tap the <strong>Share</strong> button at the bottom of the
                screen
              </p>
              <p className="text-clay-light mt-1">
                (the square icon with an arrow pointing up)
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center text-sm font-bold">
              3
            </span>
            <p className="text-sm text-clay pt-0.5">
              Scroll down and tap{" "}
              <strong>&quot;Add to Home Screen&quot;</strong>
            </p>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center text-sm font-bold">
              4
            </span>
            <p className="text-sm text-clay pt-0.5">
              Tap <strong>&quot;Add&quot;</strong> in the top right corner
            </p>
          </li>
        </ol>
      </div>

      {/* Android */}
      <div className="bg-warm-white rounded-xl p-5 shadow-sm mb-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">🤖</span>
          <h2 className="text-lg font-semibold text-earth">
            Android (Chrome)
          </h2>
        </div>
        <ol className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center text-sm font-bold">
              1
            </span>
            <p className="text-sm text-clay pt-0.5">
              Open this page in <strong>Chrome</strong>
            </p>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center text-sm font-bold">
              2
            </span>
            <div className="text-sm text-clay pt-0.5">
              <p>
                Tap the <strong>three-dot menu</strong> in the top right corner
              </p>
              <p className="text-clay-light mt-1">(⋮ icon)</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center text-sm font-bold">
              3
            </span>
            <p className="text-sm text-clay pt-0.5">
              Tap <strong>&quot;Add to Home screen&quot;</strong> or{" "}
              <strong>&quot;Install app&quot;</strong>
            </p>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center text-sm font-bold">
              4
            </span>
            <p className="text-sm text-clay pt-0.5">
              Tap <strong>&quot;Install&quot;</strong> or{" "}
              <strong>&quot;Add&quot;</strong> to confirm
            </p>
          </li>
        </ol>
      </div>

      {/* What you get */}
      <div className="bg-sage/5 border border-sage-light/30 rounded-xl p-4">
        <h3 className="font-medium text-earth mb-2">
          ✨ What you get
        </h3>
        <ul className="space-y-1.5 text-sm text-clay">
          <li className="flex items-start gap-2">
            <span className="text-terracotta shrink-0">•</span>
            Opens full-screen like a real app (no browser bar)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-terracotta shrink-0">•</span>
            Works offline once loaded
          </li>
          <li className="flex items-start gap-2">
            <span className="text-terracotta shrink-0">•</span>
            Your data stays private on your device
          </li>
          <li className="flex items-start gap-2">
            <span className="text-terracotta shrink-0">•</span>
            No account or sign-up needed
          </li>
        </ul>
      </div>
    </div>
  );
}
