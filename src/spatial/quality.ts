type NavigatorHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

export function initialQuality(device: NavigatorHints) {
  if (device.connection?.saveData || (device.deviceMemory ?? 4) < 2) return "still";
  return device.hardwareConcurrency >= 8 && (device.deviceMemory ?? 4) >= 4 ? "high" : "standard";
}

const budgets = {
  high: { ratio: 1.8, pixels: 1150000 },
  standard: { ratio: 1.25, pixels: 650000 },
  lite: { ratio: .85, pixels: 360000 },
};

export function resolution(start: "high" | "standard") {
  let level: keyof typeof budgets = start;
  let last = 0;
  let pressure = 0;
  return function sample(width: number, height: number, dpr: number, now: number) {
    const elapsed = now - last;
    last = now;
    // Only sustained pressure during active motion counts. Ignore idle gaps.
    if (elapsed >= 150) pressure = 0;
    else pressure = Math.max(0, pressure + (elapsed > 38 ? 1 : -1));
    if (pressure >= 6) {
      level = level === "high" ? "standard" : "lite";
      pressure = 0;
    }
    const budget = budgets[level];
    return { level, ratio: Math.min(dpr, budget.ratio, Math.sqrt(budget.pixels/(width*height))) };
  };
}
