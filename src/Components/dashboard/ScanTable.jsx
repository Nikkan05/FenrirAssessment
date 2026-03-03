import TableHeader from "./TableHeader";
import TableRow from "./TableRow";

const ScanTable = ({ scans }) => {
  return (
    <div className="bg-white dark:bg-[#161b22] 
      rounded-lg border dark:border-gray-800">

      <TableHeader />

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 dark:bg-white/5 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-4">Scan Name</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Progress</th>
              <th className="px-6 py-4 text-center">Vulnerability</th>
              <th className="px-6 py-4 text-right">Last Scan</th>
            </tr>
          </thead>

          <tbody className="divide-y dark:divide-gray-800">
            {scans.map((scan, index) => (
              <TableRow key={index} scan={scan} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ScanTable;