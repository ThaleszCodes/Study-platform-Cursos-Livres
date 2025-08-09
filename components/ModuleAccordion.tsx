
import React, { useState } from 'react';
import { Module } from '../types';

interface ModuleAccordionProps {
  module: Module;
}

const PageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block text-brand-red" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2H4zm3 5a1 1 0 011-1h6a1 1 0 110 2H8a1 1 0 01-1-1zm1 3a1 1 0 100 2h4a1 1 0 100-2H8zm-1 4a1 1 0 011-1h6a1 1 0 110 2H8a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
);

export const ModuleAccordion: React.FC<ModuleAccordionProps> = ({ module }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg mb-4 overflow-hidden shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 bg-brand-gray-100 hover:bg-brand-gray-200 focus:outline-none transition duration-300"
      >
        <span className="font-semibold text-lg text-brand-dark">{module.title}</span>
        <svg
          className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      {isOpen && (
        <div className="p-4 bg-white border-t border-gray-200">
            <div className="space-y-4">
                {module.pages.map(page => (
                    <div key={page.pageNumber} className="p-3 bg-brand-gray-100 rounded-md">
                        <h4 className="font-bold text-brand-gray-800"><PageIcon/>Página {page.pageNumber}</h4>
                        <p className="text-brand-gray-700 mt-1">{page.content}</p>
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};
