const Header = ({ setSidebarOpen }) => {
  return (
    <header className="p-4 flex justify-between items-center border-b dark:border-gray-800 bg-white dark:bg-[#0d1117]">
      
      {/* Left Section */}
      <div className="flex items-center gap-4 text-sm text-gray-500">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden text-xl"
        >
          ☰
        </button>

        <span>Scan</span>
        <span>/</span>
        <span>Private Assets</span>
        <span>/</span>
        <span className="text-teal-600 font-medium">New Scan</span>
      </div>

      {/* Right Section */}
      <div className="flex gap-3">
        <button className="px-4 py-2 text-sm border rounded-md hover:bg-gray-100 dark:hover:bg-white/10">
          Export Report
        </button>

        <button className="px-4 py-2 text-sm bg-red-100 text-red-600 border border-red-200 rounded-md">
          Stop Scan
        </button>
      </div>
    </header>
  );
};

export default Header;