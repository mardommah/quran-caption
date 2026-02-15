import { useState, useMemo } from "react";
import { useRecorder } from "./hooks/useRecorder";
import { usePlayer } from "./hooks/usePlayer";
import { prepareAyat } from "./lib/matcher";
import { AyatDisplay } from "./components/AyatDisplay";
import { RecordButton } from "./components/RecordButton";
import { StatusBar } from "./components/StatusBar";
import { KaraokeAyat } from "./components/KaraokeAyat";
import { PlayerControls } from "./components/PlayerControls";
import ayatData from "./data/ayat.json";

export default function App() {
  const ayatList = useMemo(() => prepareAyat(ayatData), []);
  const [appMode, setAppMode] = useState("player");

  const { isRecording, currentMatch, status, startRecording, stopRecording } =
    useRecorder(ayatList);

  const player = usePlayer(ayatList);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Quran Caption</h1>
            <p className="text-sm text-gray-500">Al-Baqarah 175-185</p>
          </div>
          <div className="flex items-center gap-4">
            {/* Mode toggle */}
            <div className="flex rounded-lg border border-gray-300 overflow-hidden text-sm">
              <button
                onClick={() => setAppMode("player")}
                className={`px-3 py-1.5 transition-colors ${
                  appMode === "player"
                    ? "bg-emerald-500 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Player
              </button>
              <button
                onClick={() => setAppMode("recorder")}
                className={`px-3 py-1.5 transition-colors ${
                  appMode === "recorder"
                    ? "bg-emerald-500 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Recorder
              </button>
            </div>

            {appMode === "recorder" && (
              <>
                <StatusBar
                  status={status}
                  transcript={currentMatch?.transcript}
                />
                <RecordButton
                  isRecording={isRecording}
                  onStart={startRecording}
                  onStop={stopRecording}
                />
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        {appMode === "player" ? (
          <div className="space-y-6">
            <PlayerControls
              ayatList={ayatList}
              currentAyatIndex={player.currentAyatIndex}
              isPlaying={player.isPlaying}
              mode={player.mode}
              speed={player.speed}
              onGoToAyat={player.goToAyat}
              onTogglePlayPause={player.togglePlayPause}
              onSetMode={player.setMode}
              onSetSpeed={player.setSpeed}
              onPrevPhrase={player.prevPhrase}
              onNextPhrase={player.nextPhrase}
            />
            <KaraokeAyat
              ayat={player.currentAyat}
              phrases={player.phrases}
              currentPhraseIndex={player.currentPhraseIndex}
            />
          </div>
        ) : (
          <AyatDisplay
            ayatList={ayatList}
            matchedId={currentMatch?.ayat_id}
            confidence={currentMatch?.confidence || 0}
          />
        )}
      </main>
    </div>
  );
}
