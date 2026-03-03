const logs = [
  "[09:00:00] I'll begin a systematic penetration test...",
  "[09:01:00] Good! target is online...",
  "[09:02:00] Excellent reconnaissance results...",
  "[09:03:00] Found login page...",
  "[09:04:00] POST method not allowed...",
  "[09:05:00] Redirects back...",
  "[09:06:00] IDOR vulnerability found..."
];

const LiveConsole = () => {
  return (
    <div className="bg-white dark:bg-[#161b22] rounded-lg border dark:border-gray-800 p-6">

      <div className="flex justify-between mb-4">
        <p className="font-semibold">Live Scan Console</p>
        <span className="text-xs bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
          Running...
        </span>
      </div>

      <div className="h-96 overflow-y-auto text-sm font-mono text-gray-300 space-y-3">
        {logs.map((log, i) => (
          <p key={i}>{log}</p>
        ))}
      </div>
    </div>
  );
};

export default LiveConsole;