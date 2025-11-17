
import React, { useState } from 'react';
import PeriodicTable from './components/PeriodicTable';
import ElementDetails from './components/ElementDetails';
import { ELEMENTS_DATA, CATEGORY_COLORS } from './constants';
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
    <div className="min-h-screen w-full bg-gray-100 text-gray-900 p-4 md:p-8 overflow-hidden">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
          Tabla Periódica de los Elementos más usados en Cerámica
        </h1>
        <p className="mt-2 text-gray-600">Haz clic en un elemento para ver sus detalles o filtra por categoría</p>
        <p className="mt-4 text-sm text-gray-500 max-w-3xl mx-auto">
          En esta aplicación te mostramos solo una selección de elementos de la tabla periódica: aquellos que se usan con más frecuencia en la industria cerámica, en talleres artesanales y en el trabajo de ceramistas. No es una tabla periódica completa, sino una versión enfocada en los elementos relevantes para formular pastas, esmaltes y engobes.
        </p>
      </header>
      
      <main className="relative flex flex-col lg:flex-row gap-8 items-start justify-center">
        <div className="w-full lg:w-auto">
          <PeriodicTable 
            elements={ELEMENTS_DATA} 
            onSelectElement={handleSelectElement} 
            selectedSymbol={selectedElement?.symbol}
            activeFilter={activeFilter}
          />
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 justify-center">
            <button
              className={`flex items-center gap-2 p-1.5 rounded-md transition-all duration-200 ease-in-out focus:outline-none ring-2 ring-transparent
                ${activeFilter === null ? 'bg-gray-300 ring-teal-500' : 'bg-white hover:bg-gray-200 shadow-sm border border-gray-200'}
              `}
              onClick={() => setActiveFilter(null)}
              aria-pressed={activeFilter === null}
            >
              <span className="text-sm text-gray-800">Ver Todos</span>
            </button>
            {Object.keys(CATEGORY_COLORS).map((category) => (
              <button 
                key={category} 
                className={`flex items-center gap-2 p-1.5 rounded-md transition-all duration-200 ease-in-out focus:outline-none ring-2 ring-transparent
                  ${activeFilter === category ? 'bg-gray-300 ring-teal-500' : 'bg-white hover:bg-gray-200 shadow-sm border border-gray-200'}
                `}
                onClick={() => handleFilterChange(category as ElementCategory)}
                aria-pressed={activeFilter === category}
              >
                <div className={`w-4 h-4 rounded-sm ${CATEGORY_COLORS[category as ElementCategory].bg}`}></div>
                <span className="text-sm text-gray-800">{category}</span>
              </button>
            ))}
          </div>
        </div>
        
        <ElementDetails element={selectedElement} onClose={handleCloseDetails} />
      </main>
    </div>
  );
};

export default App;
