export function AyatBlock({ ayat, isActive, confidence }) {
  return (
    <div
      className={`p-6 rounded-xl border-2 transition-all duration-500 ${
        isActive
          ? "border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-200"
          : "border-gray-200 bg-white"
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <span
          className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold ${
            isActive ? "bg-emerald-500 text-white" : "bg-gray-100 text-gray-500"
          }`}
        >
          {ayat.id}
        </span>
        {isActive && (
          <span className="text-sm text-emerald-600 font-medium">
            {Math.round(confidence * 100)}%
          </span>
        )}
      </div>
      <p
        dir="rtl"
        lang="ar"
        className={`text-2xl leading-loose font-serif ${
          isActive ? "text-gray-900" : "text-gray-600"
        }`}
      >
        {ayat.text}
      </p>
      {ayat.translation && (
        <p
          className={`mt-3 text-sm leading-relaxed ${
            isActive ? "text-gray-700" : "text-gray-400"
          }`}
        >
          {ayat.translation}
        </p>
      )}
    </div>
  );
}
