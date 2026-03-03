const TableRow = ({ scan }) => {
  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-white/5 transition">
      <td className="px-6 py-4 font-medium">{scan.name}</td>
      <td className="px-6 py-4 text-gray-500">{scan.type}</td>
      <td className="px-6 py-4">
        <span className="px-2 py-1 text-xs rounded bg-gray-100 dark:bg-white/10">
          {scan.status}
        </span>
      </td>

      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-500"
              style={{ width: `${scan.progress}%` }}
            />
          </div>
          <span className="text-xs">{scan.progress}%</span>
        </div>
      </td>

      <td className="px-6 py-4">
        <div className="flex justify-center gap-2">
          {scan.vuln?.map((v, index) => {
            let bgColor = "bg-gray-400";

            if (index === 0) bgColor = "bg-red-500"; // Critical
            if (index === 1) bgColor = "bg-orange-500"; // High
            if (index === 2) bgColor = "bg-yellow-500"; // Medium
            if (index === 3) bgColor = "bg-green-500"; // Low

            return (
              <span
                key={index}
                className={`w-6 h-6 flex items-center justify-center text-xs font-semibold text-white rounded ${bgColor}`}
              >
                {v}
              </span>
            );
          })}
        </div>
      </td>

      <td className="px-6 py-4 text-right text-xs text-gray-500">
        {scan.time}
      </td>
    </tr>
  );
};

export default TableRow;
