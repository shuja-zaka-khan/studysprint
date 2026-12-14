// A ruled index card that turns over to show the answer. Purely visual:
// the parent decides when it is flipped. Give it key={card.id} so a new card
// starts face up instead of animating the flip back (which would flash its answer).

type Props = { front: string; back: string; flipped: boolean };

function Face({ label, text, side }: { label: string; text: string; side: "front" | "back" }) {
  return (
    <div
      className={`flip-face flex min-h-64 flex-col overflow-hidden rounded-xl border border-ink/10 bg-stock shadow-[0_1px_0_rgba(31,36,48,0.06),0_12px_28px_-18px_rgba(31,36,48,0.45)] sm:aspect-[5/3] sm:min-h-0 ${
        side === "back" ? "flip-face-back" : ""
      }`}
    >
      {/* Header strip above the blue rule, like a real index card. */}
      <p className="flex h-12 shrink-0 items-end border-b-2 border-accent px-6 pb-2 text-sm text-pencil sm:px-8">
        {label}
      </p>
      <div className="ruled-lines flex-1 px-6 pb-6 sm:px-8">
        <p className="font-serif text-2xl break-words sm:text-[1.75rem]">{text}</p>
      </div>
    </div>
  );
}

export function FlashCard({ front, back, flipped }: Props) {
  return (
    <div className="flip-scene">
      <div className="flip-inner" data-flipped={flipped}>
        <div aria-hidden={flipped} className="contents">
          <Face label="Question" text={front} side="front" />
        </div>
        <div aria-hidden={!flipped} className="contents">
          <Face label="Answer" text={back} side="back" />
        </div>
      </div>
      {/* Announce the answer to screen readers when the card turns over. */}
      <p aria-live="polite" className="sr-only">
        {flipped ? `Answer: ${back}` : ""}
      </p>
    </div>
  );
}
