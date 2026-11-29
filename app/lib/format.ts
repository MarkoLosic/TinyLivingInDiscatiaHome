const dateFormat = new Intl.DateTimeFormat("sr-Latn-BA", { day: "numeric", month: "long", year: "numeric" });

export function formatDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T12:00:00`));
}

export function formatMeters(m: number) {
  return `${m.toFixed(1).replace(".", ",")} m`;
}

export function readingTime(minutes: number) {
  return `${minutes} min čitanja`;
}

// Serbian count forms: 1 zapis, 2–4 zapisa, 5+ zapisa (11–14 always take the "many" form).
export function plural(n: number, one: string, few: string, many: string) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}
