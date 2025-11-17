import React from 'react';
import { CATEGORY_COLORS } from '../constants';
import type { ElementData } from '../types';

interface ElementDetailsProps {
  element: ElementData | null;
  onClose: () => void;
}

const ElementDetails: React.FC<ElementDetailsProps> = ({ element, onClose }) => {
  const colors = element ? CATEGORY_COLORS[element.category] : null;

  return (
    <div
      className={`
        fixed top-0 right-0 h-full lg:h-auto lg:sticky lg:top-8
        transition-transform duration-500 ease-in-out
        w-full max-w-md lg:w-96
        transform ${element ? 'translate-x-0' : 'translate-x-full'}
        bg-white rounded-l-lg lg:rounded-lg shadow-2xl z-20 border border-gray-200
      `}
    >
      {element && colors && (
        <div className="flex flex-col h-full">
          <div className={`p-4 rounded-t-lg ${colors.bg}`}>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">{element.atomicNumber}</span>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-900 transition-colors"
                aria-label="Cerrar detalles"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="text-center">
              <h2 className={`text-6xl font-bold ${colors.text}`}>{element.symbol}</h2>
              <h3 className="text-3xl font-light">{element.name}</h3>
              <p className="text-sm opacity-80">{element.category}</p>
            </div>
          </div>

          <div className="p-6 space-y-4 text-gray-700 overflow-y-auto flex-grow">
            {element.imageUrl && (
              <div className="mb-4">
                <img 
                  src={element.imageUrl} 
                  alt={`Imagen de ${element.name}`}
                  className="w-full h-auto object-cover rounded-lg shadow-md border border-gray-200"
                />
              </div>
            )}
            <div>
              <h4 className="font-semibold text-teal-600">Masa Atómica</h4>
              <p>{element.atomicMass} u</p>
            </div>
            <div>
              <h4 className="font-semibold text-teal-600">Posición en la Tabla</h4>
              <p>Grupo: {element.xpos}, Período: {element.ypos}</p>
            </div>
            <div>
              <h4 className="font-semibold text-teal-600">Descripción</h4>
              {(() => {
                if (!element) return null;
                const keyPhrase = 'Como materia prima en la cerámica:';
                const parts = element.description.split(keyPhrase);

                if (parts.length <= 1) {
                  return <p className="text-base leading-relaxed whitespace-pre-wrap">{element.description}</p>;
                }

                return (
                  <div className="text-base leading-relaxed whitespace-pre-wrap">
                    {parts[0]}
                    {parts.slice(1).map((part, index) => (
                      <React.Fragment key={index}>
                        <strong className="block mt-4 mb-1 font-bold text-teal-700">{keyPhrase}</strong>
                        {part.trimStart()}
                      </React.Fragment>
                    ))}
                  </div>
                );
              })()}
            </div>
             <div>
              <h4 className="font-semibold text-teal-600">Modelo de Bohr Interactivo</h4>
              <div className="mt-2 border border-gray-200 rounded-lg overflow-hidden bg-white">
                <iframe
                  key={element.atomicNumber}
                  src={`https://periodictable.com/Elements/${String(element.atomicNumber).padStart(3, '0')}/BohrModel.html`}
                  title={`Modelo de Bohr para ${element.name}`}
                  width="100%"
                  height="320"
                  style={{ border: 'none' }}
                />
              </div>
              <p className="mt-1 text-xs text-center text-gray-500 italic">
                Haz clic y arrastra para rotar el modelo.
              </p>
              <p className="mt-2 text-xs text-center text-gray-500">
                Modelo de Bohr en 3D de{' '}
                <a
                  href="https://periodictable.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-600 hover:underline"
                >
                  Signal Garden
                </a>
              </p>
            </div>
          </div>
          
          <div className={`mt-auto p-4 text-xs text-center text-gray-500 border-t border-gray-200`}>
            Datos informativos
          </div>
        </div>
      )}
    </div>
  );
};

export default ElementDetails;