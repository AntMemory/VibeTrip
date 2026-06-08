export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function clamp(value: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value));
}

export function normalizeTag(value: string) {
  return value.trim().toLowerCase().replace(/[\s_]+/g, "-");
}

export function compactNotSure(values: string[] = []) {
  const normalized = values.map(normalizeTag).filter(Boolean);
  if (normalized.includes("not-sure")) {
    return ["not-sure"];
  }
  return Array.from(new Set(normalized));
}

export function selectedValues(values: string[] = []) {
  return compactNotSure(values).filter((value) => value !== "not-sure");
}

export function overlapCount(selected: string[] = [], tags: string[] = []) {
  const tagSet = new Set(tags.map(normalizeTag));
  return selectedValues(selected).filter((value) => tagSet.has(normalizeTag(value))).length;
}

export function formatCurrency(amount: number, currency = "EUR") {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(amount);
}

export function toTitleCase(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return count === 1 ? singular : plural;
}
