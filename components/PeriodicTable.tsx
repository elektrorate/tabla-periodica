
import React from 'react';
import ElementTile from './ElementTile';
import type { ElementData, ElementCategory } from '../types';

interface PeriodicTableProps {
  elements: ElementData[];
  onSelectElement: (element: ElementData) => void;
  selectedSymbol?: string | null;
  activeFilter?: ElementCategory | null;
}

const PeriodicTable: React.FC<PeriodicTableProps> = ({ elements, onSelectElement, selectedSymbol, activeFilter }) => {
  return (
    <div className="w-full flex flex-col">
      {/* Scroll container */}
      <div className="w-full overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent overscroll-x-contain">
        <div 
          className="grid gap-1 sm:gap-1.5 md:gap-2 p-2 sm:p-4 bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-gray-200/60 items-center mx-auto"
          style={{
            gridTemplateColumns: 'repeat(18, minmax(0, 1fr))',
            gridTemplateRows: 'repeat(7, minmax(0, 1fr))',
            // Minimum width ensures the table never gets too small to read, forcing scroll on mobile
            minWidth: '700px', 
            maxWidth: '1300px',
          }}
        >
          {elements.map((element) => (
            <ElementTile
              key={element.symbol}
              element={element}
              onSelect={onSelectElement}
              isSelected={selectedSymbol === element.symbol}
              activeFilter={activeFilter}
            />
          ))}
        </div>
      </div>
      
      {/* Mobile scroll hint */}
      <div className="md:hidden text-center -mt-2 mb-2 text-xs text-gray-400 flex items-center justify-center gap-1 opacity-80">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
        <span>Desliza para ver la tabla completa</span>
      </div>
    </div>
  );
};

export default PeriodicTable;
