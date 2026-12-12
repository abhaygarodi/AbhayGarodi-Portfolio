import type { CSSProperties } from "react";

/**
 * Splits text into letters or words that flip up in 3D when their section is
 * revealed (see .split-char in globals.css). Screen readers get the plain text.
 *
 * - by="char": every letter is its own 3D piece (use for short, big headlines)
 * - by="word": every word is a 3D piece
 * - start: offset for the stagger, to continue a sequence across lines
 * - lastClassName: extra class for the final letter (e.g. a gold full stop)
 */
export default function Split3D({
  text,
  by = "word",
  start = 0,
  className = "",
  lastClassName = "",
}: {
  text: string;
  by?: "char" | "word";
  start?: number;
  className?: string;
  lastClassName?: string;
}) {
  const words = text.split(" ");
  const total = start + (by === "char" ? text.replace(/ /g, "").length : words.length);
  let i = start;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={className}>
        {words.map((word, w) => (
          <span key={w}>
            <span className="split-word">
              {by === "char" ? (
                Array.from(word).map((ch, c) => {
                  const n = i++;
                  return (
                    <span
                      key={c}
                      className={`split-char ${n === total - 1 ? lastClassName : ""}`}
                      style={{ "--i": n } as CSSProperties}
                    >
                      {ch}
                    </span>
                  );
                })
              ) : (
                <span className="split-char" style={{ "--i": i++ } as CSSProperties}>
                  {word}
                </span>
              )}
            </span>
            {w < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </>
  );
}
