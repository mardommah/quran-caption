import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { splitIntoPhrases } from '../lib/phrases';

const SPEED_OPTIONS = { slow: 4000, normal: 2500, fast: 1500 };

export function usePlayer(ayatList) {
  const [currentAyatIndex, setCurrentAyatIndex] = useState(0);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState('auto'); // 'auto' | 'manual'
  const [speed, setSpeed] = useState('normal');

  const intervalRef = useRef(null);

  const currentAyat = ayatList[currentAyatIndex] || ayatList[0];
  const phrases = useMemo(() => splitIntoPhrases(currentAyat?.text), [currentAyat]);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const nextPhrase = useCallback(() => {
    setCurrentPhraseIndex((prev) => {
      const nextIdx = prev + 1;
      if (nextIdx < phrases.length) return nextIdx;

      // Move to next ayat
      setCurrentAyatIndex((prevAyat) => {
        const nextAyat = prevAyat + 1;
        if (nextAyat < ayatList.length) {
          return nextAyat;
        }
        // End of all ayat — stop playing
        setIsPlaying(false);
        return prevAyat;
      });
      return 0;
    });
  }, [phrases.length, ayatList.length]);

  const prevPhrase = useCallback(() => {
    setCurrentPhraseIndex((prev) => {
      if (prev > 0) return prev - 1;

      // Move to previous ayat's last phrase
      setCurrentAyatIndex((prevAyat) => {
        if (prevAyat > 0) return prevAyat - 1;
        return 0;
      });
      // We'll set phrase to last phrase of prev ayat via effect
      return -1; // sentinel: will be corrected by effect
    });
  }, []);

  // Correct phrase index -1 sentinel (when going to prev ayat)
  useEffect(() => {
    if (currentPhraseIndex === -1) {
      setCurrentPhraseIndex(phrases.length - 1);
    }
  }, [currentPhraseIndex, phrases.length]);

  const goToAyat = useCallback((index) => {
    setCurrentAyatIndex(index);
    setCurrentPhraseIndex(0);
    setIsPlaying(false);
    clearTimer();
  }, [clearTimer]);

  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Auto-play interval
  useEffect(() => {
    clearTimer();
    if (isPlaying && mode === 'auto') {
      intervalRef.current = setInterval(nextPhrase, SPEED_OPTIONS[speed]);
    }
    return clearTimer;
  }, [isPlaying, mode, speed, nextPhrase, clearTimer]);

  return {
    currentAyat,
    currentAyatIndex,
    phrases,
    currentPhraseIndex,
    isPlaying,
    mode,
    speed,
    totalAyat: ayatList.length,
    nextPhrase,
    prevPhrase,
    goToAyat,
    togglePlayPause,
    setMode,
    setSpeed,
  };
}
