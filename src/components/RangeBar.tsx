type Props = {
  value: number;
  low?: number;
  high?: number;
  status: "in_range" | "high" | "low" | "unknown";
};

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

/** Visualize a value against a printed reference interval. */
export function RangeBar({ value, low, high, status }: Props) {
  let min: number;
  let max: number;
  let bandLeft = 0;
  let bandWidth = 100;

  if (low !== undefined && high !== undefined) {
    const span = Math.max(high - low, Math.abs(value) * 0.05, 0.1);
    const pad = span * 0.35;
    min = low - pad;
    max = high + pad;
    bandLeft = ((low - min) / (max - min)) * 100;
    bandWidth = ((high - low) / (max - min)) * 100;
  } else if (high !== undefined) {
    min = 0;
    max = Math.max(high * 1.35, value * 1.15, high + 1);
    bandLeft = 0;
    bandWidth = (high / max) * 100;
  } else if (low !== undefined) {
    min = Math.min(0, value * 0.85, low * 0.7);
    max = Math.max(value * 1.2, low * 1.4);
    bandLeft = ((low - min) / (max - min)) * 100;
    bandWidth = 100 - bandLeft;
  } else {
    return null;
  }

  const marker = clamp(((value - min) / (max - min)) * 100, 2, 98);
  const tone =
    status === "high" ? "is-high" : status === "low" ? "is-low" : status === "in_range" ? "is-ok" : "";

  return (
    <div className={`range-bar ${tone}`} aria-hidden>
      <div className="range-bar__track">
        <div className="range-bar__band" style={{ left: `${bandLeft}%`, width: `${bandWidth}%` }} />
        <div className="range-bar__marker" style={{ left: `${marker}%` }} />
      </div>
      <div className="range-bar__labels">
        <span>{low !== undefined ? low : "—"}</span>
        <span>{high !== undefined ? high : "—"}</span>
      </div>
    </div>
  );
}
