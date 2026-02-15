const HARAKAT = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g;
const ALEF_VARIANTS = /[إأآٱ]/g;
const TAA_MARBUTA = /ة/g;
const TATWEEL = /ـ/g;
const EXTRA_SPACES = /\s+/g;

export function normalizeArabic(text) {
  return text
    .replace(HARAKAT, '')
    .replace(ALEF_VARIANTS, 'ا')
    .replace(TAA_MARBUTA, 'ه')
    .replace(TATWEEL, '')
    .replace(EXTRA_SPACES, ' ')
    .trim();
}

function similarity(a, b) {
  if (!a || !b) return 0;
  const longer = a.length >= b.length ? a : b;
  const shorter = a.length < b.length ? a : b;
  if (longer.length === 0) return 1.0;

  const costs = [];
  for (let i = 0; i <= longer.length; i++) {
    let lastVal = i;
    for (let j = 0; j <= shorter.length; j++) {
      if (i === 0) {
        costs[j] = j;
      } else if (j > 0) {
        let newVal = costs[j - 1];
        if (longer[i - 1] !== shorter[j - 1]) {
          newVal = Math.min(newVal, lastVal, costs[j]) + 1;
        }
        costs[j - 1] = lastVal;
        lastVal = newVal;
      }
    }
    if (i > 0) costs[shorter.length] = lastVal;
  }
  return 1.0 - costs[shorter.length] / longer.length;
}

function slidingWindows(text, targetLen) {
  const words = text.split(' ');
  if (targetLen <= 0 || targetLen >= text.length) return [text];

  const windowWords = Math.max(1, Math.round(words.length * targetLen / text.length));
  const windows = [];
  for (let i = 0; i <= words.length - windowWords; i++) {
    windows.push(words.slice(i, i + windowWords).join(' '));
  }
  return windows;
}

export function findMatch(transcript, ayatList, threshold = 0.35) {
  const normalized = normalizeArabic(transcript);
  if (!normalized) return null;

  let best = { ayat_id: null, confidence: 0 };

  for (const ayat of ayatList) {
    const norm = ayat.normalized;
    let ratio = similarity(normalized, norm);

    if (normalized.length < norm.length) {
      for (const window of slidingWindows(norm, normalized.length)) {
        const subRatio = similarity(normalized, window);
        ratio = Math.max(ratio, subRatio);
      }
    }

    if (ratio > best.confidence) {
      best = { ayat_id: ayat.id, confidence: Math.round(ratio * 1000) / 1000 };
    }
  }

  return best.confidence >= threshold ? best : null;
}

export function prepareAyat(ayatList) {
  return ayatList.map(a => ({ ...a, normalized: normalizeArabic(a.text) }));
}
