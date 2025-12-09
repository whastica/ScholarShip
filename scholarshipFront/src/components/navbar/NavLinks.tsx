import React from "react";

export default function NavLinks() {
  const links = [
    { label: "Inicio", href: "/" },
    { label: "Becas", href: "/scholarships" },
    { label: "Universidades", href: "/universities" },
    { label: "Ranking", href: "/ranking" },
  ];

  return (
    <nav aria-label="Main navigation" className="hidden md:flex gap-8">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="text-text-light dark:text-text hover:text-primary-light dark:hover:text-primary-light transition-all duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
