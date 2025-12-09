import { Outlet } from "react-router-dom";
import Navbar  from "../components/navbar/Navbar";
import { Footer } from "../components/Footer";

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[--background] text-[--foreground] transition-colors duration-300">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};