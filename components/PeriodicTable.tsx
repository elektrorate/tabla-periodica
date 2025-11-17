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
    <div 
      className="grid gap-1 p-2 bg-white/60 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200"
      style={{
        gridTemplateColumns: 'repeat(18, minmax(0, 1fr))',
        gridTemplateRows: 'repeat(7, minmax(0, 1fr))',
        // Use a smaller size on mobile and larger on desktop
        width: 'clamp(320px, 90vw, 880px)',
        aspectRatio: '18 / 8', // Maintain aspect ratio for the grid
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
  );
};

export default PeriodicTable;