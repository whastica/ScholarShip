import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Inicio", href: "/" },
    { label: "Becas", href: "/scholarships" },
    { label: "Universidades", href: "/universities" },
    { label: "Ranking", href: "/ranking" },
  ];

  return (
    <div className="md:hidden">
      <button onClick={() => setOpen(!open)}>
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <div className="absolute left-0 top-16 w-full bg-white dark:bg-gray-900 shadow-lg p-6 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-lg text-gray-700 dark:text-gray-300"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}