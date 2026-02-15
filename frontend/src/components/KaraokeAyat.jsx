export function KaraokeAyat({ ayat, phrases, currentPhraseIndex }) {
  return (
    <div className="p-8 rounded-2xl border-2 border-emerald-500 bg-white shadow-lg">
      <div className="flex justify-between items-center mb-5">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full text-base font-bold bg-emerald-500 text-white">
          {ayat.id}
        </span>
        <span className="text-sm text-gray-400">
          {currentPhraseIndex + 1} / {phrases.length}
        </span>
      </div>

      <p dir="rtl" lang="ar" className="text-3xl leading-[2.5] font-serif">
        {phrases.map((phrase, i) => (
          <span
            key={i}
            className={`inline rounded-sm px-1 transition-colors duration-300 ${
              i === currentPhraseIndex
                ? 'bg-emerald-200 text-gray-900'
                : i < currentPhraseIndex
                  ? 'text-gray-900'
                  : 'text-gray-300'
            }`}
          >
            {phrase}{' '}
          </span>
        ))}
      </p>

      {ayat.translation && (
        <p className="mt-5 text-base leading-relaxed text-gray-600 border-t border-gray-100 pt-4">
          {ayat.translation}
        </p>
      )}
    </div>
  );
}
