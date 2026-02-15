export function PlayerControls({
  ayatList,
  currentAyatIndex,
  isPlaying,
  mode,
  speed,
  onGoToAyat,
  onTogglePlayPause,
  onSetMode,
  onSetSpeed,
  onPrevPhrase,
  onNextPhrase,
}) {
  return (
    <div className="flex flex-col gap-4">
      {/* Ayat selector */}
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-gray-600 shrink-0">Mulai dari:</label>
        <select
          value={currentAyatIndex}
          onChange={(e) => onGoToAyat(Number(e.target.value))}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          {ayatList.map((ayat, i) => (
            <option key={ayat.id} value={i}>
              Ayat {ayat.id}
            </option>
          ))}
        </select>
      </div>

      {/* Controls row */}
      <div className="flex items-center justify-between gap-2">
        {/* Mode toggle */}
        <div className="flex rounded-lg border border-gray-300 overflow-hidden text-sm">
          <button
            onClick={() => onSetMode('auto')}
            className={`px-3 py-1.5 transition-colors ${
              mode === 'auto' ? 'bg-emerald-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Otomatis
          </button>
          <button
            onClick={() => onSetMode('manual')}
            className={`px-3 py-1.5 transition-colors ${
              mode === 'manual' ? 'bg-emerald-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Manual
          </button>
        </div>

        {/* Playback controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={onPrevPhrase}
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
            title="Sebelumnya"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>

          {mode === 'auto' ? (
            <button
              onClick={onTogglePlayPause}
              className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition-colors ${
                isPlaying ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-500 hover:bg-emerald-600'
              }`}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          ) : (
            <button
              onClick={onNextPhrase}
              className="w-12 h-12 rounded-full flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
              title="Lanjut"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          )}

          <button
            onClick={onNextPhrase}
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
            title="Selanjutnya"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
        </div>

        {/* Speed selector (auto mode only) */}
        {mode === 'auto' ? (
          <div className="flex rounded-lg border border-gray-300 overflow-hidden text-sm">
            {['slow', 'normal', 'fast'].map((s) => (
              <button
                key={s}
                onClick={() => onSetSpeed(s)}
                className={`px-2.5 py-1.5 transition-colors ${
                  speed === s ? 'bg-emerald-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {s === 'slow' ? '0.5x' : s === 'normal' ? '1x' : '2x'}
              </button>
            ))}
          </div>
        ) : (
          <div className="w-[108px]" /> // spacer to keep layout balanced
        )}
      </div>
    </div>
  );
}
