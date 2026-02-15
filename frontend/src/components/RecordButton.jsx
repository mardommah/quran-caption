export function RecordButton({ isRecording, onStart, onStop }) {
  return (
    <button
      onClick={isRecording ? onStop : onStart}
      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
        isRecording
          ? 'bg-red-500 hover:bg-red-600 animate-pulse'
          : 'bg-emerald-500 hover:bg-emerald-600'
      } text-white shadow-lg`}
    >
      {isRecording ? (
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <rect x="6" y="6" width="12" height="12" rx="2" />
        </svg>
      ) : (
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
          <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
        </svg>
      )}
    </button>
  );
}
