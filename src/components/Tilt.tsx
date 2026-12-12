import type { ReactNode } from "react";

/**
 * Wraps content in a 3D tilt card. The pointer tracking lives in TiltManager
 * (mounted once in the root layout); this only marks the element.
 * `max` is the largest lean in degrees.
 */
export default function Tilt({
  children,
  className = "",
  max = 5,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  return (
    <div data-tilt={max} className={`tilt ${className}`}>
      {children}
    </div>
  );
}
