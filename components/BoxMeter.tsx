import { MAX_BOX } from "@/lib/leitner";

// The five Leitner compartments, filled up to the card's current box.
export function BoxMeter({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-pencil">
      <span role="img" aria-label={`Box ${box} of ${MAX_BOX}`} className="inline-flex gap-1">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span
            key={i}
            className={`h-3 w-2 rounded-[2px] ${
              i < box ? "bg-accent" : "border border-ink/25 bg-transparent"
            }`}
          />
        ))}
      </span>
      <span aria-hidden="true">Box {box}</span>
    </span>
  );
}
