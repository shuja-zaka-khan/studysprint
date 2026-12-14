"use client";

// Route-level error boundary: users see a generic message, details stay in server logs (AC-E1).
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-6">
      <p role="alert">Something went wrong. Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="self-start rounded bg-neutral-900 px-4 py-2 text-white"
      >
        Try again
      </button>
    </main>
  );
}
