const levelColors = {
  Critical: "bg-red-500",
  High: "bg-orange-500",
  Medium: "bg-yellow-500",
  Low: "bg-green-500"
};

const FindingCard = ({ level, title, path }) => {
  return (
    <div className="bg-gray-50 dark:bg-[#0d1117] p-4 rounded-lg border dark:border-gray-800">

      <div className="flex justify-between items-center mb-2">
        <span className={`text-xs px-2 py-1 text-white rounded ${levelColors[level]}`}>
          {level}
        </span>
        <span className="text-xs text-gray-400">10:45:23</span>
      </div>

      <p className="font-semibold text-sm">{title}</p>
      <p className="text-xs text-teal-500 mt-1">{path}</p>

      <p className="text-xs text-gray-400 mt-2">
        Exploitation allows unauthorized access...
      </p>

    </div>
  );
};

export default FindingCard;