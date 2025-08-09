
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const LogoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-red" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
  </svg>
);

export const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-brand-dark shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <LogoIcon />
          <h1 className="text-xl md:text-2xl font-bold text-white">Cursos Livres</h1>
        </Link>
        <div className="hidden md:flex items-center space-x-4">
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <span className="text-brand-gray-200">Olá, {user?.email}</span>
              <button
                onClick={handleLogout}
                className="bg-brand-red text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition duration-300"
              >
                Sair
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/auth"
                className="text-brand-gray-200 hover:text-white transition duration-300"
              >
                Login
              </Link>
              <Link
                to="/auth"
                className="bg-brand-red text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition duration-300"
              >
                Cadastrar-se
              </Link>
            </>
          )}
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-brand-dark">
          <div className="px-6 pt-2 pb-4 space-y-2 flex flex-col items-center">
            {isAuthenticated ? (
               <>
                <span className="text-brand-gray-200 block text-center py-2">Olá, {user?.email}</span>
                <button
                    onClick={handleLogout}
                    className="w-full bg-brand-red text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition duration-300"
                >
                    Sair
                </button>
               </>
            ) : (
              <>
                <Link to="/auth" className="block text-brand-gray-200 hover:text-white transition duration-300 w-full text-center py-2" onClick={() => setIsMenuOpen(false)}>Login</Link>
                <Link to="/auth" className="block bg-brand-red text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition duration-300 w-full text-center" onClick={() => setIsMenuOpen(false)}>Cadastrar-se</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
