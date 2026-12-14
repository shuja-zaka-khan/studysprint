"use client";

// Route-level error boundary: users see a generic message, details stay in server logs (AC-E1).
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-5 py-16">
      <p role="alert" className="font-serif text-2xl">
        Something went wrong. Please try again.
      </p>
      <button type="button" onClick={reset} className="btn btn-primary self-start">
        Try again
      </button>
    </main>
  );
}
