"use client";

import { useRouter } from "next/navigation";

export default function Privacy() {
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
        <h1 className="text-2xl font-bold text-earth">Privacy Policy</h1>
        <p className="text-clay text-sm mt-1">Last updated: February 2026</p>
      </header>

      <div className="space-y-5">
        <section className="bg-warm-white rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-earth mb-2">
            Your data stays on your device
          </h2>
          <p className="text-sm text-clay">
            PotTracker stores all your pottery data locally on your device using
            your browser&apos;s built-in storage. Your pieces, drying times, notes,
            and history never leave your phone or computer. We cannot see, access,
            or retrieve your data — it simply doesn&apos;t exist on any server.
          </p>
        </section>

        <section className="bg-warm-white rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-earth mb-2">No accounts or login</h2>
          <p className="text-sm text-clay">
            PotTracker does not require an account, email address, or any personal
            information to use. There is no sign-up, no login, and no way for us
            to identify who you are.
          </p>
        </section>

        <section className="bg-warm-white rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-earth mb-2">
            Anonymous analytics
          </h2>
          <p className="text-sm text-clay">
            We use Google Analytics to understand how many people use PotTracker
            and which pages are most popular. This helps us improve the app. Google
            Analytics collects anonymous usage data such as pages visited, time
            spent, and general location (country level). It does not have access to
            your pottery data, and we cannot identify individual users. You can
            learn more at{" "}
            <a
              href="https://support.google.com/analytics/answer/6004245"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta underline"
            >
              Google Analytics privacy
            </a>
            .
          </p>
        </section>

        <section className="bg-warm-white rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-earth mb-2">Advertising</h2>
          <p className="text-sm text-clay">
            PotTracker uses Google AdSense to display ads. Google may use cookies
            to serve ads based on your browsing history across other websites. You
            can learn more about how Google uses your data at{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta underline"
            >
              Google&apos;s advertising policies
            </a>
            . You can opt out of personalised ads in your{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta underline"
            >
              Google Ads Settings
            </a>
            .
          </p>
        </section>

        <section className="bg-warm-white rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-earth mb-2">
            What happens if you clear your browser data
          </h2>
          <p className="text-sm text-clay">
            Since all data is stored locally in your browser, clearing your
            browser data or cache will permanently delete your pottery records.
            There is no way to recover this data as we do not have a copy of it.
          </p>
        </section>

      </div>
    </div>
  );
}
