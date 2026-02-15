const STATUS_CONFIG = {
  idle: { label: 'Ready', color: 'bg-gray-400' },
  connected: { label: 'Listening', color: 'bg-emerald-500' },
  disconnected: { label: 'Disconnected', color: 'bg-yellow-500' },
  error: { label: 'Error', color: 'bg-red-500' },
};

export function StatusBar({ status, transcript }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.idle;

  return (
    <div className="flex items-center gap-3 text-sm text-gray-600">
      <span className={`w-2.5 h-2.5 rounded-full ${config.color}`} />
      <span>{config.label}</span>
      {transcript && (
        <span dir="rtl" lang="ar" className="text-gray-400 truncate max-w-xs">
          {transcript}
        </span>
      )}
    </div>
  );
}
