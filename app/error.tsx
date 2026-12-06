"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-white">Something broke</h1>
      <p className="mt-2 text-sm text-neutral-400">The page could not be loaded.</p>
      <button onClick={reset} className="mt-6 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white">
        Retry
      </button>
    </div>
  );
}