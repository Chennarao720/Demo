import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar"; // ensure Sidebar.jsx is in src/Components

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-yellow-900 text-white p-4">
        <Sidebar />
      </div>

      {/* Main Page Content */}
      <div className="flex-1 p-6 bg-gray-50">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
