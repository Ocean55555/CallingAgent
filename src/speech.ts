// Preprocesses text before sending to Kokoro so it sounds more natural.
// Kokoro responds to punctuation — commas create micro-pauses,
// ellipses create longer pauses, short sentences create natural rhythm.

export function formatForSpeech(text: string): string {
  return text
    // Strip markdown artifacts
    .replace(/\*+/g, "")
    .replace(/#+\s*/g, "")
    .replace(/`+/g, "")

    // Natural pause after opening affirmations
    .replace(/^(Sure|Absolutely|Of course|Great|Perfect|Certainly|Got it|Yes)([\s,!])/i, "$1,$2")

    // Pause before contrasting conjunctions
    .replace(/\s+(but|however|though|although)\s+/gi, ", $1 ")

    // Pause before additive connectors
    .replace(/\s+(and also|as well|on top of that)\s+/gi, ", $1 ")

    // Slow down before key info by adding a comma after intro phrases
    .replace(/(our hours are|we('re| are) open|located at|the address is)/gi, "$1,")

    // Expand common contractions for clearer pronunciation
    .replace(/we're/gi, "we are")
    .replace(/we've/gi, "we have")
    .replace(/don't/gi, "do not")
    .replace(/can't/gi, "cannot")
    .replace(/won't/gi, "will not")
    .replace(/it's/gi, "it is")
    .replace(/that's/gi, "that is")
    .replace(/there's/gi, "there is")
    .replace(/they're/gi, "they are")

    // Add a breath pause before listing items with "and"
    .replace(/,\s*and\s+([A-Z])/g, ", and $1")

    // Ensure sentence ends with punctuation so Kokoro knows to close the phrase
    .replace(/([^.!?,])$/, "$1.")

    // Clean up double spaces and double punctuation
    .replace(/,{2,}/g, ",")
    .replace(/\s{2,}/g, " ")
    .trim();
}
