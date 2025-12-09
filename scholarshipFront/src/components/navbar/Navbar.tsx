import React from "react";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  return (
    <header className="w-full bg-surface/90 dark:bg-surface-alt/90 backdrop-blur-xl border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="font-bold text-xl bg-gradient-to-r from-primary-light to-primary-dark bg-clip-text text-transparent">
          Scholarship<span className="text-secondary-500">Hub</span>
        </div>

        {/* Links */}
        <NavLinks />

        {/* Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
