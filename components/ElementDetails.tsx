
import React, { useEffect } from 'react';
import { CATEGORY_COLORS } from '../constants';
import type { ElementData } from '../types';

interface ElementDetailsProps {
  element: ElementData | null;
  onClose: () => void;
}

const ElementDetails: React.FC<ElementDetailsProps> = ({ element, onClose }) => {
  const colors = element ? CATEGORY_COLORS[element.category] : null;

  // Close details on Escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <>
      {/* Mobile/Tablet Backdrop Overlay */}
      <div 
        className={`
          fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden
          ${element ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`
          fixed top-0 right-0 h-full z-50 lg:z-0
          w-[85vw] sm:w-96 lg:w-80 xl:w-96
          bg-white lg:bg-transparent
          lg:static lg:h-auto lg:block
          shadow-2xl lg:shadow-none
          transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1)
          ${element ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        {/* On desktop, we show a placeholder or hide the content if no element is selected, 
            but we keep the layout space if we want, or handle it via parent layout. 
            Here, we just render content if element exists. */}
        
        {element && colors ? (
          <div className="flex flex-col h-full lg:h-auto lg:min-h-[600px] bg-white rounded-none lg:rounded-2xl shadow-none lg:shadow-xl border-l lg:border border-gray-200 overflow-hidden">
            <div className={`p-5 rounded-t-none lg:rounded-t-2xl ${colors.bg} relative`}>
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 rounded-full bg-white/20 hover:bg-white/40 text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                aria-label="Cerrar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="flex justify-between items-start">
                <span className="text-lg font-mono opacity-60 font-bold">{element.atomicNumber}</span>
              </div>
              
              <div className="text-center mt-2 mb-4">
                <h2 className={`text-6xl font-black tracking-tighter ${colors.text} drop-shadow-sm`}>{element.symbol}</h2>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{element.name}</h3>
                <div className="inline-block px-3 py-1 mt-2 rounded-full bg-white/30 text-xs font-semibold text-gray-900 backdrop-blur-sm">
                  {element.category}
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6 text-gray-700 overflow-y-auto flex-grow custom-scrollbar">
              {element.imageUrl && (
                <div className="w-full aspect-video rounded-lg overflow-hidden bg-gray-100 shadow-inner border border-gray-200">
                  <img 
                    src={element.imageUrl} 
                    alt={element.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Masa Atómica</h4>
                  <p className="font-mono text-lg font-medium text-gray-900">{element.atomicMass}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Posición</h4>
                  <p className="text-sm font-medium text-gray-900">G: {element.xpos} / P: {element.ypos}</p>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 font-bold text-teal-700 border-b border-teal-100 pb-2 mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Uso en Cerámica
                </h4>
                {(() => {
                  const keyPhrase = 'Como materia prima en la cerámica:';
                  const parts = element.description.split(keyPhrase);
                  const intro = parts[0];
                  const ceramicContext = parts.length > 1 ? parts[1] : '';

                  return (
                    <div className="space-y-4 text-sm leading-relaxed">
                       <p className="text-gray-600 italic">{intro}</p>
                       {ceramicContext && (
                         <div className="bg-teal-50 p-4 rounded-lg border border-teal-100 text-teal-900">
                           <strong className="block text-teal-700 font-bold mb-1">Aplicación:</strong>
                           {ceramicContext}
                         </div>
                       )}
                    </div>
                  );
                })()}
              </div>

               <div className="pt-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3 text-center">Estructura Atómica</h4>
                <div className="relative w-full h-48 rounded-xl overflow-hidden bg-gradient-to-b from-gray-50 to-white border border-gray-200 shadow-inner">
                  <iframe
                    key={element.atomicNumber}
                    src={`https://periodictable.com/Elements/${String(element.atomicNumber).padStart(3, '0')}/BohrModel.html`}
                    title={`Modelo de Bohr para ${element.name}`}
                    className="w-full h-full scale-125 origin-center pointer-events-auto"
                    style={{ border: 'none' }}
                    scrolling="no"
                  />
                  <div className="absolute bottom-1 w-full text-center text-[10px] text-gray-400 pointer-events-none">Interactúa para rotar</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Desktop placeholder state
          <div className="hidden lg:flex flex-col items-center justify-center h-[600px] bg-white/50 rounded-2xl border-2 border-dashed border-gray-300 text-gray-400 p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <p className="text-lg font-medium">Selecciona un elemento</p>
            <p className="text-sm max-w-[200px] mt-1">Explora sus propiedades y usos en el taller cerámico.</p>
          </div>
        )}
      </aside>
    </>
  );
};

export default ElementDetails;