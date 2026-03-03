import React from "react";
import { NavLink } from "react-router-dom";
import {
  DashboardIcon,
  ProjectsIcon,
  ScansIcon,
  ScheduleIcon,
  BellIcon,
  SettingsIcon,
  InfoIcon,
} from "./icons";

const Sidebar = ({ sidebarOpen, setSidebarOpen, darkMode, setDarkMode }) => {
  const navItems = [
    { name: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { name: "Projects", icon: <ProjectsIcon />, path: "/projects" },
    { name: "Scans", icon: <ScansIcon />, path: "/scan", badge: true },
    { name: "Schedule", icon: <ScheduleIcon />, path: "/schedule" },
    { name: "Notifications", icon: <BellIcon />, path: "/notifications", badge: true },
    { name: "Settings", icon: <SettingsIcon />, path: "/settings" },
    { name: "Support", icon: <InfoIcon />, path: "/support" },
  ];

  return (
    <aside
      className={`w-64 bg-white dark:bg-[#0a0f12] border-r dark:border-gray-800 
      flex flex-col transition-transform duration-300
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      fixed lg:static h-full z-40`}
    >
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-6 h-6 rounded-full bg-teal-500"></div>
        <h1 className="text-xl font-bold">aps</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm transition ${
                isActive
                  ? "bg-teal-100 text-teal-600 font-semibold"
                  : "hover:bg-gray-100 dark:hover:bg-white/5"
              }`
            }
          >
            <span className="relative">
              {item.icon}
              {item.badge && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full" />
              )}
            </span>
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Profile Section */}
      <div className="p-4 border-t dark:border-gray-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-yellow-400 flex items-center justify-center">
          👤
        </div>

        <div className="flex-1">
          <p className="text-xs text-gray-500">admin@edu.com</p>
          <p className="text-sm font-semibold">Security Lead</p>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-md bg-gray-100 dark:bg-white/10"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;