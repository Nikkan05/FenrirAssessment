const TableHeader = () => {
  return (
    <div className="p-4 flex justify-between items-center border-b dark:border-gray-800">
      <input
        type="text"
        placeholder="Search scans..."
        className="bg-gray-100 dark:bg-[#0d1117] px-3 py-2 rounded-md text-sm outline-none"
      />

      <div className="flex gap-2">
        <button className="px-3 py-2 text-sm border rounded-md">
          Filter
        </button>
        <button className="px-3 py-2 text-sm border rounded-md">
          Columns
        </button>
        <button className="px-3 py-2 text-sm bg-teal-500 text-white rounded-md">
          + New Scan
        </button>
      </div>
    </div>
  );
};

export default TableHeader;