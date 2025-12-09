import React from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Sparkles,
  TrendingUp,
  Shield,
  Users,
  Target,
  ArrowRight,
} from "lucide-react";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import clsx from "clsx";

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Target,
      title: "Perfil Profesional",
      description:
        "Crea un portafolio completo con tus logros, notas y certificaciones.",
      color: "primary",
    },
    {
      icon: TrendingUp,
      title: "Seguimiento de Becas",
      description:
        "Visualiza todas las oportunidades de becas disponibles en tiempo real.",
      color: "secondary",
    },
    {
      icon: Shield,
      title: "Datos Seguros",
      description:
        "Tu información está protegida con encriptación de nivel empresarial.",
      color: "success",
    },
    {
      icon: Users,
      title: "Conexión Directa",
      description:
        "Conecta con universidades que buscan estudiantes como tú.",
      color: "warning",
    },
  ];

  const stats = [
    { number: "500+", label: "Becas Disponibles" },
    { number: "10K+", label: "Estudiantes Registrados" },
    { number: "95%", label: "Tasa de Éxito" },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* HERO */}
      <section className="relative px-4 lg:px-8 pt-24 pb-28 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50 -z-10" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Column */}
          <div className="space-y-10 animate-fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Tu camino hacia
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                las mejores becas
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              Conecta con universidades de prestigio, muestra tus logros y accede
              a oportunidades de becas personalizadas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                size="lg"
                className="group"
                onClick={() => navigate("/login")}
              >
                Comenzar Ahora
                <ArrowRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate("/scholarships")}
              >
                Explorar Becas
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-gray-200">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-3xl font-bold text-primary-600">
                    {stat.number}
                  </p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Illustration */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-primary-200 rounded-3xl blur-3xl opacity-20" />
            <Card className="relative bg-gradient-to-br from-primary-100 to-secondary-100 p-16 rounded-3xl shadow-soft">
              <GraduationCap size={140} className="text-primary-600 opacity-80 mx-auto" />
            </Card>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">
              ¿Por qué elegir Scholarship Hub?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Una plataforma creada para estudiantes ambiciosos que buscan las mejores oportunidades educativas.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => {
              const Icon = f.icon;

              const colorMap = {
                primary: "text-primary-600 bg-primary-100",
                secondary: "text-secondary-600 bg-secondary-100",
                success: "text-success-600 bg-success-100",
                warning: "text-warning-600 bg-warning-100",
              };

              return (
                <Card
                  key={i}
                  hover
                  animated
                  className="p-6 text-center group"
                >
                  <div
                    className={clsx(
                      "w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-5",
                      colorMap[f.color as keyof typeof colorMap]
                    )}
                  >
                    <Icon size={26} />
                  </div>

                  <h3 className="text-lg font-semibold mb-3">{f.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {f.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-primary-600 to-secondary-600 shadow-xl overflow-hidden">
            <div className="px-10 py-16 text-center text-white">
              <Sparkles size={34} className="mx-auto mb-4" />

              <h3 className="text-3xl font-bold mb-4">¿Listo para tu próximo nivel?</h3>

              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
                Únete a miles de estudiantes que ya están logrando sus metas educativas con becas reales.
              </p>

              <Button
                size="lg"
                variant="ghost"
                onClick={() => navigate("/login")}
                className="bg-white text-gray-900 hover:bg-gray-100"
              >
                Crear Cuenta Gratis
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-100 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap size={24} className="text-primary-400" />
                <span className="font-bold text-lg">Scholarship Hub</span>
              </div>
              <p className="text-gray-400 text-sm">
                Tu portal hacia las mejores becas educativas.
              </p>
            </div>

            <FooterSection
              title="Producto"
              items={["Becas", "Universidades", "Recursos"]}
            />
            <FooterSection
              title="Empresa"
              items={["Acerca de", "Blog", "Contacto"]}
            />
            <FooterSection
              title="Legal"
              items={["Privacidad", "Términos", "Cookies"]}
            />
          </div>

          <div className="text-center border-t border-gray-800 pt-8 text-sm text-gray-400">
            © 2024 Scholarship Hub. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

/** Footer Column Component */
const FooterSection = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h4 className="font-semibold mb-4">{title}</h4>
    <ul className="space-y-2 text-sm text-gray-400">
      {items.map((item, i) => (
        <li key={i}>
          <a href="#" className="hover:text-white transition-colors">
            {item}
          </a>
        </li>
      ))}
    </ul>
  </div>
);