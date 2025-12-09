import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Mail, MapPin, Phone, Github, Linkedin, Twitter, Facebook } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const linkClass =
    "text-text-light hover:text-primary-light transition-all duration-200 ease-in-out hover:underline";

  return (
    <footer className="bg-surface-alt">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-5 gap-12">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-linear-to-tr from-primary-light to-primary-dark rounded-2xl">
              <GraduationCap size={24} className="text-surface" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-secondary-500">Scholarship Hub</h3>
              <p className="text-text-light text-sm">Tu portal educativo</p>
            </div>
          </div>
          <p className="text-text-light text-sm leading-relaxed mb-6">
            Conectamos estudiantes talentosos con las mejores oportunidades de becas alrededor del mundo.
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-text-light hover:text-primary-light transition-all duration-200">
              <Mail size={16} />
              <span>info@scholarshiphub.com</span>
            </div>
            <div className="flex items-center gap-3 text-text-light hover:text-primary-light transition-all duration-200">
              <Phone size={16} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 text-text-light hover:text-primary-light transition-all duration-200">
              <MapPin size={16} />
              <span>Boston, MA, USA</span>
            </div>
          </div>
        </div>

        {/* Secciones */}
        <div>
          <h4 className="text-secondary-500 font-semibold mb-4">Producto</h4>
          <ul className="space-y-3">
            <li>
              <Link to="/scholarships" className={linkClass}>
                Becas Disponibles
              </Link>
            </li>
            <li>
              <Link to="/login" className={linkClass}>
                Para Estudiantes
              </Link>
            </li>
            <li>
              <Link to="/login" className={linkClass}>
                Para Universidades
              </Link>
            </li>
            <li>
              <Link to="/" className={linkClass}>
                Recursos
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-secondary-500 font-semibold mb-4">Empresa</h4>
          <ul className="space-y-3">
            {["Acerca de Nosotros","Blog","Carrera","Prensa"].map((item) => (
              <li key={item}>
                <a href="#" className={linkClass}>{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-secondary-500 font-semibold mb-4">Legal</h4>
          <ul className="space-y-3">
            {["Privacidad","Términos de Servicio","Cookies","Contacto"].map((item) => (
              <li key={item}>
                <a href="#" className={linkClass}>{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-border pt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto px-6">
          <p className="text-sm text-text-light">&copy; {currentYear} Scholarship Hub. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            {[Twitter, Linkedin, Facebook, Github].map((Icon, idx) => (
              <a key={idx} href="#" className="p-2 text-text-light hover:text-primary-light hover:bg-primary-dark/10 rounded-lg transition-all duration-200 transform hover:scale-110">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
