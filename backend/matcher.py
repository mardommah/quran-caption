import re
import json
from difflib import SequenceMatcher
from pathlib import Path

HARAKAT_PATTERN = re.compile(r'[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]')
ALEF_VARIANTS = re.compile(r'[إأآٱ]')
TAA_MARBUTA = re.compile(r'ة')
TATWEEL = re.compile(r'ـ')
EXTRA_SPACES = re.compile(r'\s+')


def normalize_arabic(text: str) -> str:
    text = HARAKAT_PATTERN.sub('', text)
    text = ALEF_VARIANTS.sub('ا', text)
    text = TAA_MARBUTA.sub('ه', text)
    text = TATWEEL.sub('', text)
    text = EXTRA_SPACES.sub(' ', text).strip()
    return text


def load_ayat() -> list[dict]:
    path = Path(__file__).parent / "data" / "ayat.json"
    with open(path, encoding="utf-8") as f:
        ayat = json.load(f)
    for a in ayat:
        a["normalized"] = normalize_arabic(a["text"])
    return ayat


def sliding_windows(text: str, window_len: int) -> list[str]:
    if window_len <= 0 or window_len > len(text):
        return [text]
    words = text.split()
    window_words = max(1, len(words) * window_len // len(text))
    windows = []
    for i in range(len(words) - window_words + 1):
        windows.append(' '.join(words[i:i + window_words]))
    return windows


def find_match(asr_text: str, ayat_list: list[dict], threshold: float = 0.4) -> dict | None:
    normalized_asr = normalize_arabic(asr_text)
    if not normalized_asr:
        return None

    best = {"ayat_id": None, "confidence": 0.0}

    for ayat in ayat_list:
        norm = ayat["normalized"]
        ratio = SequenceMatcher(None, normalized_asr, norm).ratio()

        if len(normalized_asr) < len(norm):
            for window in sliding_windows(norm, len(normalized_asr)):
                sub_ratio = SequenceMatcher(None, normalized_asr, window).ratio()
                ratio = max(ratio, sub_ratio)

        if ratio > best["confidence"]:
            best = {"ayat_id": ayat["id"], "confidence": round(ratio, 3)}

    return best if best["confidence"] >= threshold else None
