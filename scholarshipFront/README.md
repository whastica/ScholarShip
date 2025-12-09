# React + TypeScript + Vite

# 🎓 Scholarship Marketplace - MVP

## 📋 Descripción del Proyecto

**Scholarship Marketplace** es una plataforma web completa que conecta estudiantes con universidades que ofrecen becas. Este MVP (Minimum Viable Product) incluye todas las funcionalidades esenciales para que estudiantes puedan buscar becas, gestionar su perfil académico y conectar con instituciones educativas.

### ✨ Características Principales

- 🔐 **Autenticación dual**: Sistema de login para estudiantes y universidades
- 👨‍🎓 **Perfil de estudiante completo**: Gestión de información personal, GPA, logros, proyectos y certificaciones
- 🎯 **Búsqueda y filtrado de becas**: Explorar becas con filtros avanzados
- 📊 **Dashboard personalizado**: Vistas separadas para estudiantes y universidades
- 🏆 **Recomendaciones inteligentes**: Sistema de becas recomendadas basado en el perfil
- 📱 **Responsive Design**: Totalmente adaptado a móviles, tablets y desktop
- 🎨 **UI/UX Moderna**: Diseño limpio con TailwindCSS y animaciones suaves

---

## 🏗️ Arquitectura del Proyecto

```
scholarship-marketplace/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── common/         # Componentes base (Button, Card, Input, etc.)
│   │   ├── scholarship/    # Componentes específicos de becas
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── pages/              # Páginas de la aplicación
│   │   ├── LandingPage.tsx
│   │   ├── Login.tsx
│   │   ├── StudentDashboard.tsx
│   │   ├── StudentProfile.tsx
│   │   ├── ScholarshipList.tsx
│   │   ├── ScholarshipDetail.tsx
│   │   └── UniversityDashboard.tsx
│   ├── layouts/            # Layouts de la aplicación
│   │   ├── MainLayout.tsx
│   │   └── DashboardLayout.tsx
│   ├── hooks/              # Custom Hooks
│   │   ├── useAuth.tsx
│   │   ├── useFetchScholarships.ts
│   │   └── useStudentProfile.ts
│   ├── services/           # Servicios (capa de datos mocked)
│   │   ├── authService.ts
│   │   ├── studentService.ts
│   │   ├── scholarshipService.ts
│   │   └── universityService.ts
│   ├── controllers/        # Controladores (lógica de negocio)
│   │   ├── authController.ts
│   │   ├── studentController.ts
│   │   └── scholarshipController.ts
│   ├── context/           # Context API
│   │   └── AuthContext.tsx
│   ├── interfaces/        # TypeScript interfaces
│   │   └── index.ts
│   ├── routes/           # Sistema de rutas
│   │   ├── PrivateRoute.tsx
│   │   └── AppRoutes.tsx
│   ├── utils/            # Utilidades
│   │   ├── constants.ts
│   │   └── helpers.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🚀 Instalación y Configuración

### Prerequisitos

- **Node.js** >= 16.x
- **npm** >= 8.x o **yarn** >= 1.22.x

### Paso 1: Clonar el repositorio (o crear el proyecto)

```bash
# Si tienes el código en un repositorio
git clone <repository-url>
cd scholarship-marketplace

# O crear una nueva carpeta
mkdir scholarship-marketplace
cd scholarship-marketplace
```

### Paso 2: Crear el proyecto con Vite

```bash
npm create vite@latest . -- --template react-ts
```

### Paso 3: Instalar dependencias

```bash
npm install

# Instalar dependencias adicionales
npm install react-router-dom
npm install lucide-react
npm install -D tailwindcss postcss autoprefixer
npm install -D @types/node
```

### Paso 4: Inicializar TailwindCSS

```bash
npx tailwindcss init -p
```

### Paso 5: Copiar todos los archivos

Copia todos los archivos generados en esta conversación a sus respectivas ubicaciones en la estructura del proyecto.

### Paso 6: Ejecutar el proyecto

```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173`

---

## 🎯 Uso de la Aplicación

### Credenciales de Demo

**Para Estudiantes:**
- Email: cualquier email válido
- Password: cualquier contraseña
- Tipo de usuario: Student

**Para Universidades:**
- Email: cualquier email válido
- Password: cualquier contraseña
- Tipo de usuario: University

> **Nota**: Este es un MVP con datos mockeados. El sistema acepta cualquier credencial para propósitos de demostración.

### Flujo de Usuario - Estudiante

1. **Landing Page**: Página principal con información del sistema
2. **Login**: Iniciar sesión como estudiante
3. **Dashboard**: Vista general con estadísticas y becas recomendadas
4. **Profile**: Gestionar perfil completo
   - Información personal
   - Achievements (logros)
   - Projects (proyectos)
   - Certifications (certificaciones)
5. **Scholarships**: Explorar y filtrar becas disponibles
6. **Scholarship Detail**: Ver detalles completos de una beca

### Flujo de Usuario - Universidad

1. **Login**: Iniciar sesión como universidad
2. **University Dashboard**: Vista de gestión con:
   - Estadísticas de becas y aplicaciones
   - Aplicaciones recientes
   - Estudiantes destacados
   - Acciones rápidas

---

## 🛠️ Tecnologías Utilizadas

### Core
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server

### Routing & State
- **React Router DOM v6** - Sistema de rutas
- **Context API** - Gestión de estado global

### Styling
- **TailwindCSS** - Framework CSS utility-first
- **Lucide React** - Íconos modernos

### Arquitectura
- **Custom Hooks** - Lógica reutilizable
- **Controllers** - Separación de lógica de negocio
- **Services** - Capa de datos (mocked)
- **Interfaces** - Tipado fuerte con TypeScript

---

## 📁 Componentes Principales

### Componentes Comunes (`/components/common`)

- **Button**: Botón reutilizable con variantes (primary, secondary, outline, danger)
- **Card**: Contenedor con sombra y padding configurable
- **Input**: Input de formulario con label y manejo de errores
- **Avatar**: Avatar de usuario con fallback
- **Modal**: Modal reutilizable con overlay

### Componentes Específicos

- **ScholarshipCard**: Tarjeta de beca con información clave
- **Navbar**: Barra de navegación responsive
- **Footer**: Footer con información de contacto

---

## 🔐 Sistema de Autenticación

### AuthContext

Provee funcionalidad de autenticación a toda la aplicación:

```typescript
const { user, userType, isAuthenticated, loading, login, logout } = useAuth();
```

### PrivateRoute

Protege rutas que requieren autenticación:

```typescript
<PrivateRoute allowedUserTypes={['student']}>
  <StudentDashboard />
</PrivateRoute>
```

---

## 📊 Gestión de Datos (Mocked)

### Servicios

Todos los servicios simulan llamadas a API con delays artificiales:

- `authService`: Login, logout, verificación de sesión
- `studentService`: CRUD de perfil de estudiante
- `scholarshipService`: Obtención y filtrado de becas
- `universityService`: Datos de universidades

### Controladores

Intermediarios entre componentes y servicios:

- `authController`: Maneja autenticación
- `studentController`: Maneja operaciones de estudiante
- `scholarshipController`: Maneja operaciones de becas

---

## 🎨 Personalización

### Colores (Tailwind Config)

Los colores primarios pueden modificarse en `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... más tonos
    900: '#0c4a6e',
  },
}
```

### Animaciones

Animaciones disponibles:
- `animate-fade-in`: Fade in suave
- `animate-slide-up`: Slide desde abajo

---

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview de build
npm run preview

# Lint
npm run lint
```

---

## 🔮 Próximas Mejoras (Para Producción)

- [ ] Integración con backend real
- [ ] Sistema de subida de archivos (documentos, fotos)
- [ ] Sistema de aplicaciones a becas
- [ ] Chat entre estudiantes y universidades
- [ ] Notificaciones en tiempo real
- [ ] Sistema de pagos
- [ ] Analytics y reportes
- [ ] Tests unitarios e integración
- [ ] Internacionalización (i18n)
- [ ] SEO optimization

---

## 🐛 Troubleshooting

### Error: "Module not found"

```bash
npm install
npm run dev
```

### Error de TypeScript en imports

Verifica que `tsconfig.json` tenga la configuración de paths:

```json
"paths": {
  "@/*": ["./src/*"]
}
```

### Estilos de Tailwind no se aplican

```bash
npm run build
npm run dev
```

---

## 📄 Licencia

Este proyecto es un MVP educativo. Libre para uso académico y de aprendizaje.

---

## 👨‍💻 Autor

Desarrollado como proyecto MVP de Scholarship Marketplace.

---

## 🙏 Agradecimientos

- React Team
- Vite Team
- TailwindCSS Team
- Lucide Icons

---

**¡Disfruta construyendo tu plataforma de becas! 🎓✨**