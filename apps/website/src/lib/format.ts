export function formatWait(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) {
    return `${m}m`;
  }
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

/** Tailwind text colour for a wait: green < 2h, amber < 4h, red otherwise. */
export function waitTone(minutes: number) {
  if (minutes < 120) {
    return "text-emerald-400";
  }
  if (minutes < 240) {
    return "text-amber-400";
  }
  return "text-rose-400";
}

export function timeAgo(date: Date | string) {
  const s = Math.max(0, Math.round((Date.now() - new Date(date).getTime()) / 1000));
  if (s < 60) {
    return "just now";
  }
  const m = Math.round(s / 60);
  if (m < 60) {
    return `${m} min ago`;
  }
  const h = Math.round(m / 60);
  if (h < 24) {
    return `${h} h ago`;
  }
  return `${Math.round(h / 24)} d ago`;
}
