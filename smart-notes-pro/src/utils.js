export function generateSummary(text, max = 120) {
  const t = text.trim();
  if (t.length <= max) return t;
  return t.slice(0, max).trim() + "...";
}

export function generateTags(text) {
  // prefer hashtags
  const tags = [...new Set((text.match(/#(\w+)/g) || []).map((s) => s.replace(/^#/, "")))];
  if (tags.length) return tags;
  // fallback: 2 most meaningful words
  const stop = new Set(["the", "a", "and", "is", "it", "to", "of", "in"]);
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !stop.has(w));
  return [...new Set(words)].slice(0, 2);
}

export function generateMood(text) {
  const t = text.toLowerCase();
  if (/happy|joy|excited|love|awesome/.test(t)) return "😊";
  if (/sad|down|depressed|unhappy/.test(t)) return "😔";
  if (/angry|annoyed|frustrat/.test(t)) return "😠";
  return "😐";
}

export function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}