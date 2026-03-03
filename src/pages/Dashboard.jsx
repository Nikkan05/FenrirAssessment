import React, { useState } from "react";
import Sidebar from "../Components/dashboard/Sidebar";
import Header from "../Components/dashboard/Header";
import StatsSection from "../Components/dashboard/StatsSection";
import ScanTable from "../Components/dashboard/ScanTable";
import { scansData } from "../data/dashboardData";

const Dashboard = ({ darkMode, setDarkMode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex bg-gray-50 dark:bg-[#0d1117] text-gray-800 dark:text-gray-200">

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header setSidebarOpen={setSidebarOpen} />

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <StatsSection />
          <ScanTable scans={scansData} />
        </div>
      </div>

    </div>
  );
};

export default Dashboard;