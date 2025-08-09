
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-brand-gray-400 py-6 mt-auto">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} Cursos Livres. Todos os direitos reservados.</p>
        <p className="text-sm">Criado para salvar vidas.</p>
      </div>
    </footer>
  );
};
