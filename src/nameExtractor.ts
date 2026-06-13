const NAME_PATTERNS = [
  /(?:my name(?:'s| is)|this is|i(?:'m| am)|call me|it(?:'s| is))\s+([A-Za-z]+)/i,
  /(?:name(?:'s| is))\s+([A-Za-z]+)/i,
];

export function extractName(text: string): string | null {
  for (const pattern of NAME_PATTERNS) {
    const match = text.match(pattern);
    if (match?.[1]) {
      const name = match[1];
      // Filter out common false positives
      const ignore = ["the", "a", "an", "just", "going", "here", "ready", "sure", "ok", "good"];
      if (!ignore.includes(name.toLowerCase())) {
        return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
      }
    }
  }
  return null;
}
