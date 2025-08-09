
import React from 'react';
import { Link } from 'react-router-dom';
import { FIRST_AID_COURSE } from '../constants';
import { useAuth } from '../hooks/useAuth';

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export const HomePage: React.FC = () => {
    const { isAuthenticated } = useAuth();
    const ctaLink = isAuthenticated ? "/dashboard" : "/auth";

  return (
    <div className="bg-white text-brand-gray-800">
      {/* Hero Section */}
      <section className="bg-brand-dark text-white">
        <div className="container mx-auto px-6 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">Cursos Livres</h1>
          <p className="mt-4 text-lg md:text-2xl text-brand-gray-300">{FIRST_AID_COURSE.slogan}</p>
          <Link
            to={ctaLink}
            className="mt-8 inline-block bg-brand-red text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-red-700 transition duration-300 shadow-lg"
          >
            Acessar Aulas Agora
          </Link>
        </div>
      </section>

      {/* Course Highlight Section */}
      <section className="py-16 md:py-24 bg-brand-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">Curso em Destaque</h2>
            <div className="mt-2 h-1 w-20 bg-brand-red mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8 md:flex md:items-center">
            <div className="md:w-1/3 mb-6 md:mb-0 md:mr-8 flex justify-center">
                <img src="https://picsum.photos/seed/firstaid/300/300" alt="Primeiros Socorros" className="rounded-full shadow-lg w-48 h-48 object-cover"/>
            </div>
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold text-brand-red">{FIRST_AID_COURSE.title}</h3>
              <p className="mt-4 text-brand-gray-700">{FIRST_AID_COURSE.description}</p>
              <Link
                to={ctaLink}
                className="mt-6 inline-block text-brand-red font-semibold hover:underline"
              >
                Ver Módulos &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">Por que escolher nosso curso?</h2>
                <p className="mt-3 text-lg text-brand-gray-700">Preparamos você para agir com segurança e confiança.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {FIRST_AID_COURSE.benefits.map((benefit, index) => (
                    <div key={index} className="bg-brand-gray-100 p-6 rounded-lg shadow-md text-center">
                        <div className="flex justify-center mb-4">
                            <CheckIcon/>
                        </div>
                        <h4 className="text-xl font-semibold text-brand-dark">{benefit}</h4>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};
