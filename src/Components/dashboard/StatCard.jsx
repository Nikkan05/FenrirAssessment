const StatCard = ({ label, count, change, color, down }) => {
  return (
    <div className="px-6 py-4 flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">{label}</p>
        <span className="text-xs bg-gray-100 dark:bg-white/10 px-2 py-1 rounded">
          📊
        </span>
      </div>

      <div className="mt-3">
        <h3 className="text-2xl font-bold">{count}</h3>
        <p
          className={`text-xs mt-1 font-semibold ${
            down ? "text-green-500" : "text-pink-500"
          }`}
        >
          {down ? "↓" : "↑"} {change} than yesterday
        </p>
      </div>
    </div>
  );
};

export default StatCard;