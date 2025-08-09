
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { FIRST_AID_COURSE } from '../constants';
import { ModuleAccordion } from '../components/ModuleAccordion';

type ViewMode = 'digital' | 'physical';

export const DashboardPage: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('digital');

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, loading, navigate]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><p>Carregando...</p></div>;
  }
  
  // TODO: Em uma aplicação real, os dados do curso seriam buscados de uma API
  // com base no usuário logado. Ex: const { data: course } = useCourseData(user.id);
  const course = FIRST_AID_COURSE;

  return (
    <div className="bg-brand-gray-100 min-h-screen">
        <div className="container mx-auto px-4 md:px-6 py-12">
            <header className="mb-10">
                <h1 className="text-4xl font-bold text-brand-dark">{course.title}</h1>
                <p className="text-xl text-brand-gray-700 mt-2">{course.slogan}</p>
            </header>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-center md:justify-start border-b border-gray-200 mb-6">
                    <button onClick={() => setViewMode('digital')} className={`px-4 py-2 text-lg font-semibold transition-colors duration-300 ${viewMode === 'digital' ? 'text-brand-red border-b-2 border-brand-red' : 'text-brand-gray-700'}`}>
                        Via Digital
                    </button>
                    <button onClick={() => setViewMode('physical')} className={`px-4 py-2 text-lg font-semibold transition-colors duration-300 ${viewMode === 'physical' ? 'text-brand-red border-b-2 border-brand-red' : 'text-brand-gray-700'}`}>
                        Via Física
                    </button>
                </div>
                
                {viewMode === 'digital' ? (
                    <div>
                        <h2 className="text-2xl font-semibold text-brand-dark mb-4">Módulos do Curso</h2>
                        {course.modules.map(module => (
                            <ModuleAccordion key={module.id} module={module} />
                        ))}
                    </div>
                ) : (
                    <div className="p-4">
                        <h2 className="text-2xl font-semibold text-brand-dark mb-4">Material de Estudo Físico</h2>
                        <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-700 p-4 rounded-md" role="alert">
                            <p className="font-bold">Solicite sua apostila!</p>
                            <p>Para receber a apostila impressa em sua casa, entre em contato conosco através do email <a href="mailto:contato@cursoslivres.com" className="underline">contato@cursoslivres.com</a>.</p>
                        </div>
                        <div className="mt-6">
                            <h3 className="text-xl font-semibold text-brand-dark mb-2">Prefere o PDF?</h3>
                            <p className="text-brand-gray-700 mb-4">Baixe o conteúdo completo do curso em formato PDF para estudar offline quando quiser.</p>
                            <button className="bg-brand-red text-white font-bold py-3 px-6 rounded-lg hover:bg-red-700 transition duration-300 shadow-md">
                                Baixar PDF Completo
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};
