import React from "react";
import { Outlet } from "react-router-dom";
import Navbar  from "../components/navbar/Navbar";

export const DashboardLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[--background] text-[--foreground] transition-colors duration-300">
      <Navbar />
      <main className="py-8 container mx-auto px-4">
        <Outlet />
      </main>
    </div>
  );
};
