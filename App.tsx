import React, { useState } from 'react';
import PeriodicTable from './components/PeriodicTable';
import ElementDetails from './components/ElementDetails';
import { ELEMENTS_DATA, CATEGORY_COLORS, CATEGORY_DESCRIPTIONS } from './constants';
import type { ElementData, ElementCategory } from './types';

const App: React.FC = () => {
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);
  const [activeFilter, setActiveFilter] = useState<ElementCategory | null>(null);

  const handleSelectElement = (element: ElementData) => {
    setSelectedElement(element);
  };

  const handleCloseDetails = () => {
    setSelectedElement(null);
  };

  const handleFilterChange = (category: ElementCategory) => {
    setActiveFilter(prevFilter => (prevFilter === category ? null : category));
    // When a filter is applied, close the details panel if the selected element doesn't match
    if (selectedElement && selectedElement.category !== category && activeFilter !== category) {
        setSelectedElement(null);
    }
  };


  return (
    <div className="min-h-screen w-full bg-gray-100 text-gray-900 p-3 sm:p-4 md:p-6 lg:p-8 overflow-x-hidden">
      <header className="text-center mb-6 md:mb-10 px-2">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 leading-normal pb-1">
          Tabla Periódica
          <span className="block text-lg sm:text-xl md:text-3xl text-gray-700 font-medium mt-2">Cerámica y Alfarería</span>
        </h1>
        <p className="mt-2 sm:mt-3 text-sm md:text-base text-gray-600">Haz clic en un elemento para ver sus propiedades</p>
        <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed hidden sm:block">
          Esta herramienta interactiva destaca los elementos químicos fundamentales en la formulación de pastas, esmaltes y engobes cerámicos.
        </p>
        <p className="mt-2 text-xs text-gray-500 max-w-xs mx-auto leading-relaxed sm:hidden">
          Elementos fundamentales para pastas y esmaltes cerámicos.
        </p>
      </header>
      
      <main className="relative flex flex-col lg:flex-row gap-6 lg:gap-8 items-start justify-center max-w-[1600px] mx-auto">
        <div className="w-full flex-1 min-w-0">
          <PeriodicTable 
            elements={ELEMENTS_DATA} 
            onSelectElement={handleSelectElement} 
            selectedSymbol={selectedElement?.symbol}
            activeFilter={activeFilter}
          />
          
          <div className="mt-6 md:mt-8">
            <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wider text-center lg:text-left">Filtrar por categoría:</p>
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              <button
                className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-200 ease-in-out text-xs sm:text-sm font-medium touch-manipulation
                  ${activeFilter === null 
                    ? 'bg-gray-800 text-white shadow-md ring-2 ring-gray-800 ring-offset-1' 
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 shadow-sm'}
                `}
                onClick={() => setActiveFilter(null)}
                aria-pressed={activeFilter === null}
              >
                Ver Todos
              </button>
              {Object.keys(CATEGORY_COLORS).map((category) => (
                <button 
                  key={category} 
                  className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-200 ease-in-out text-xs sm:text-sm font-medium touch-manipulation
                    ${activeFilter === category 
                      ? 'bg-white ring-2 ring-teal-500 ring-offset-1 shadow-md' 
                      : 'bg-white hover:bg-gray-50 border border-gray-200 shadow-sm opacity-90 hover:opacity-100'}
                  `}
                  onClick={() => handleFilterChange(category as ElementCategory)}
                  aria-pressed={activeFilter === category}
                >
                  <span className={`w-3 h-3 rounded-full ${CATEGORY_COLORS[category as ElementCategory].bg} border border-gray-300`}></span>
                  <span className="text-gray-800">{category}</span>
                </button>
              ))}
            </div>

            {/* Category Description Box */}
            <div 
              role="region" 
              aria-live="polite" 
              className={`mt-6 p-5 rounded-xl border transition-all duration-500 ease-in-out
                ${activeFilter 
                  ? 'bg-gray-50 border-gray-200 shadow-sm opacity-100' 
                  : 'bg-transparent border-transparent opacity-60'}
                ${activeFilter ? `border-l-4 ${CATEGORY_COLORS[activeFilter].border.replace('border-', '!border-l-')}` : ''}
              `}
            >
               {activeFilter ? (
                <div className="animate-fadeIn">
                  <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${CATEGORY_COLORS[activeFilter].bg}`}></span>
                    {activeFilter}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-700">
                    {CATEGORY_DESCRIPTIONS[activeFilter]}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic text-center lg:text-left">
                  Selecciona una categoría para ver su descripción detallada en el contexto cerámico.
                </p>
              )}
            </div>
          </div>
        </div>
        
        <ElementDetails element={selectedElement} onClose={handleCloseDetails} />
      </main>
    </div>
  );
};

export default App;
