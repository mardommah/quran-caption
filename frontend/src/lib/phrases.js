// Waqf (stop) marks used in Quran text
const WAQF_MARKS = /([ۖۗۘۙۚۛۜ])/;

export function splitIntoPhrases(text) {
  if (!text) return [];

  // Split on waqf marks, keeping the mark as a separator
  const parts = text.split(WAQF_MARKS);

  const phrases = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i].trim();
    if (!part) continue;

    // If this part is a waqf mark, attach it to the previous phrase
    if (WAQF_MARKS.test(part) && phrases.length > 0) {
      phrases[phrases.length - 1] += ' ' + part;
    } else {
      phrases.push(part);
    }
  }

  // If no splits happened, return the whole text as one phrase
  return phrases.length > 0 ? phrases : [text.trim()];
}
