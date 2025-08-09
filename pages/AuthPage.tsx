
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthForm } from '../components/AuthForm';
import { useAuth } from '../hooks/useAuth';

type FormType = 'login' | 'signup';

export const AuthPage: React.FC = () => {
  const [formType, setFormType] = useState<FormType>('login');
  const { login, signup, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleAuth = async (email: string, pass: string) => {
    if (formType === 'login') {
      await login(email, pass);
    } else {
      await signup(email, pass);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <div className="mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setFormType('login')}
              className={`w-1/2 py-3 text-center font-semibold transition-colors duration-300 ${formType === 'login' ? 'text-brand-red border-b-2 border-brand-red' : 'text-brand-gray-400'}`}
            >
              Login
            </button>
            <button
              onClick={() => setFormType('signup')}
              className={`w-1/2 py-3 text-center font-semibold transition-colors duration-300 ${formType === 'signup' ? 'text-brand-red border-b-2 border-brand-red' : 'text-brand-gray-400'}`}
            >
              Cadastrar-se
            </button>
          </div>
        </div>
        <AuthForm
          formType={formType}
          onSubmit={handleAuth}
          loading={loading}
        />
      </div>
    </div>
  );
};
