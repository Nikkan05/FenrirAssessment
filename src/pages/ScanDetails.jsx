import { useState } from "react";
import Sidebar from "../Components/dashboard/Sidebar";
import Header from "../Components/dashboard/Header";

const steps = [
  "Spidering",
  "Mapping",
  "Testing",
  "Validating",
  "Reporting",
];

const findings = [
  {
    level: "Critical",
    color: "bg-red-500",
    title: "SQL Injection in Authentication Endpoint",
    path: "/api/users/profile",
  },
  {
    level: "High",
    color: "bg-orange-500",
    title: "Unauthorized Access to User Metadata",
    path: "/api/auth/login",
  },
  {
    level: "Medium",
    color: "bg-yellow-500",
    title: "Broken Authentication Rate Limiting",
    path: "/api/search",
  },
];

const ScanDetails = ({ darkMode, setDarkMode }) => {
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

          {/* Progress Card */}
          <div className="bg-white dark:bg-[#161b22] rounded-xl border border-gray-200 dark:border-gray-800 p-6">

            <div className="flex items-center gap-12">

              <div className="w-32 h-32 rounded-full 
              border-[10px] border-teal-500/20
              flex items-center justify-center text-3xl font-bold text-teal-500 dark:text-teal-400">
                0%
              </div>

              <div className="flex gap-12">
                {steps.map((step, index) => (
                  <div key={step} className="text-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center
                      ${
                        index === 0
                          ? "bg-teal-500 text-white shadow-lg"
                          : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <p className="text-sm mt-2">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-6 mt-8 text-sm text-gray-600 dark:text-gray-400">
              <div>
                <p>Scan Type</p>
                <p className="text-gray-900 dark:text-white font-semibold">Grey Box</p>
              </div>
              <div>
                <p>Targets</p>
                <p className="text-gray-900 dark:text-white font-semibold">google.com</p>
              </div>
              <div>
                <p>Started At</p>
                <p className="text-gray-900 dark:text-white font-semibold">Nov 22, 09:00AM</p>
              </div>
              <div>
                <p>Credentials</p>
                <p className="text-gray-900 dark:text-white font-semibold">2 Active</p>
              </div>
              <div>
                <p>Files</p>
                <p className="text-gray-900 dark:text-white font-semibold">Control.pdf</p>
              </div>
              <div>
                <p>Checklists</p>
                <p className="text-teal-500 dark:text-teal-400 font-semibold">40 / 350</p>
              </div>
            </div>
          </div>

          {/* Console + Findings */}
          <div className="grid grid-cols-3 gap-6">

            {/* Console */}
            <div className="col-span-2 bg-white dark:bg-[#161b22] rounded-xl border border-gray-200 dark:border-gray-800 p-6">
              <div className="flex justify-between items-center mb-4">
                <p className="font-semibold text-lg">Live Scan Console</p>
                <span className="px-3 py-1 text-xs bg-gray-200 dark:bg-gray-700 rounded-full">
                  Running...
                </span>
              </div>

              <div className="h-96 bg-gray-100 dark:bg-black rounded-lg p-4 font-mono text-sm space-y-2 overflow-y-auto">
                <p>[09:00:00] Initializing scan...</p>
                <p>[09:01:00] Target reachable.</p>
                <p>[09:02:00] Performing spidering...</p>
                <p>[09:03:00] Mapping endpoints...</p>
                <p>[09:04:00] Testing vulnerabilities...</p>
              </div>
            </div>

            {/* Findings */}
            <div className="bg-white dark:bg-[#161b22] rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-4">
              <p className="font-semibold text-lg mb-4">Finding Log</p>

              {findings.map((item, i) => (
                <div
                  key={i}
                  className="bg-gray-50 dark:bg-[#0d1117] p-4 rounded-lg border border-gray-200 dark:border-gray-800"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span
                      className={`text-xs px-2 py-1 rounded text-white ${item.color}`}
                    >
                      {item.level}
                    </span>
                    <span className="text-xs text-gray-500">
                      10:45:23
                    </span>
                  </div>

                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-xs text-teal-500 dark:text-teal-400 mt-1">
                    {item.path}
                  </p>

                  <p className="text-xs text-gray-500 mt-2">
                    Exploitation allows unauthorized access...
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 
          rounded-xl px-6 py-3 text-sm flex justify-between text-gray-600 dark:text-gray-400">
            <span>Sub-Agents: 0</span>
            <span>Parallel Executions: 2</span>
            <span>Operations: 1</span>
            <span className="text-red-500">Critical: 0</span>
            <span className="text-orange-500">High: 0</span>
            <span className="text-yellow-500">Medium: 0</span>
            <span className="text-green-500">Low: 0</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ScanDetails;