import { cn } from "@/lib/utils";

type Variant = "line" | "bars" | "dots";

export function DataMotif({
  variant = "line",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  if (variant === "bars") {
    return (
      <svg
        viewBox="0 0 240 120"
        aria-hidden="true"
        className={cn("text-cobalt", className)}
      >
        {[18, 44, 30, 60, 40, 72, 52].map((h, i) => (
          <rect
            key={i}
            x={i * 32}
            y={120 - h}
            width={16}
            height={h}
            rx={2}
            fill="currentColor"
            opacity={0.12 + i * 0.02}
          />
        ))}
      </svg>
    );
  }

  if (variant === "dots") {
    return (
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className={cn("text-cobalt", className)}
      >
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 6 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={20 + col * 32}
              cy={20 + row * 32}
              r={3}
              fill="currentColor"
              opacity={0.08 + ((row + col) % 4) * 0.06}
            />
          ))
        )}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 120"
      aria-hidden="true"
      className={cn("text-cobalt", className)}
      fill="none"
    >
      <path
        d="M0 90 C40 90 40 40 80 40 C120 40 120 70 160 70 C200 70 200 20 240 20 C270 20 280 55 320 55"
        stroke="currentColor"
        strokeWidth="2.5"
        opacity="0.5"
      />
      <circle cx="320" cy="55" r="4" fill="currentColor" />
    </svg>
  );
}
