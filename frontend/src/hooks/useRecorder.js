import { useState, useRef, useCallback, useEffect } from "react";
import { findMatch } from "../lib/matcher";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

export function useRecorder(ayatList) {
  const [isRecording, setIsRecording] = useState(false);
  const [currentMatch, setCurrentMatch] = useState(null);
  const [status, setStatus] = useState("idle");

  const recognitionRef = useRef(null);

  const cleanup = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const startRecording = useCallback(() => {
    if (!SpeechRecognition) {
      setStatus("error");
      console.error("Web Speech API not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "ar-SA";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => setStatus("connected");
    recognition.onend = () => {
      // Auto-restart if still recording
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch {}
      }
    };
    recognition.onerror = (e) => {
      if (e.error === "no-speech") return;
      if (e.error === "aborted") return;
      console.error("Speech recognition error:", e.error);
      setStatus("error");
    };

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      if (transcript && ayatList.length > 0) {
        const match = findMatch(transcript, ayatList);
        setCurrentMatch({
          ayat_id: match?.ayat_id || null,
          confidence: match?.confidence || 0,
          transcript,
        });
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
  }, [ayatList]);

  const stopRecording = useCallback(() => {
    cleanup();
    setIsRecording(false);
    setStatus("idle");
    setCurrentMatch(null);
  }, [cleanup]);

  return { isRecording, currentMatch, status, startRecording, stopRecording };
}
