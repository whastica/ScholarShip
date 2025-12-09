import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, Users, ShieldCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import type { LoginCredentials } from '../interfaces';
import clsx from 'clsx';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'student' | 'university'>('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const credentials: LoginCredentials = { email, password, userType };
      await login(credentials);

      navigate(
        userType === 'student'
          ? '/dashboard'
          : '/university/dashboard'
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error al iniciar sesión'
      );
    } finally {
      setLoading(false);
    }
  };

  const selectorClasses = (active: boolean, color: 'primary' | 'secondary') =>
    clsx(
      'p-3 rounded-xl border-2 flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer select-none',
      active
        ? `border-${color}-500 bg-${color}-50 text-${color}-700 font-semibold shadow-sm`
        : 'border-gray-200 text-gray-600 hover:border-gray-300'
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        
        {/* HEADER */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="flex justify-center mb-5">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-lg opacity-40"></div>
              <div className="relative p-4 bg-gradient-primary rounded-2xl shadow-card">
                <GraduationCap size={40} className="text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-1 gradient-text">
            Scholarship Hub
          </h1>
          <p className="text-gray-600 text-base">
            Tu portal hacia la excelencia académica
          </p>
        </div>

        {/* CARD */}
        <div className="bg-white rounded-2xl shadow-card border border-gray-200 p-8 mb-6 animate-slide-up">

          {/* SELECTOR */}
          <div className="mb-8">
            <p className="text-sm font-semibold text-gray-700 mb-3">
              ¿Qué tipo de cuenta eres?
            </p>

            <div className="grid grid-cols-2 gap-3">

              <div
                role="button"
                tabIndex={0}
                aria-pressed={userType === 'student'}
                className={selectorClasses(userType === 'student', 'primary')}
                onClick={() => setUserType('student')}
              >
                <GraduationCap size={18} />
                <span>Estudiante</span>
              </div>

              <div
                role="button"
                tabIndex={0}
                aria-pressed={userType === 'university'}
                className={selectorClasses(userType === 'university', 'secondary')}
                onClick={() => setUserType('university')}
              >
                <Users size={18} />
                <span>Universidad</span>
              </div>

            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-6 p-4 bg-danger-50 border-l-4 border-danger-500 rounded-lg flex items-start gap-3">
              <svg className="w-5 h-5 text-danger-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                />
              </svg>
              <span className="text-danger-700 text-sm font-medium">{error}</span>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Correo electrónico"
              type="email"
              value={email}
              placeholder="tu@email.com"
              icon={<Mail size={18} />}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              disabled={loading}
            />

            <Input
              label="Contraseña"
              type="password"
              value={password}
              placeholder="••••••••"
              icon={<Lock size={18} />}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              disabled={loading}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              className="mt-6"
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </Button>
          </form>
        </div>

        {/* FOOTER */}
        <div className="text-center space-y-3 animate-fade-in">
          <p className="text-sm text-gray-600">
            ¿Primera vez aquí?{' '}
            <button
              onClick={() => navigate('/scholarships')}
              className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
            >
              Explorar becas
            </button>
          </p>

          <p className="text-xs text-gray-500 flex items-center gap-1 justify-center">
            <ShieldCheck size={14} />
            Plataforma segura con encriptación
          </p>
        </div>
      </div>
    </div>
  );
};