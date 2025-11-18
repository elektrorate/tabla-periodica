
import React from 'react';
import { CATEGORY_COLORS } from '../constants';
import type { ElementData, ElementCategory } from '../types';

interface ElementTileProps {
  element: ElementData;
  onSelect: (element: ElementData) => void;
  isSelected: boolean;
  activeFilter?: ElementCategory | null;
}

const ElementTile: React.FC<ElementTileProps> = ({ element, onSelect, isSelected, activeFilter }) => {
  const colors = CATEGORY_COLORS[element.category];
  const isFilteredOut = activeFilter && element.category !== activeFilter && !isSelected;

  return (
    <div
      className={`
        relative flex flex-col justify-between items-center cursor-pointer 
        rounded-sm sm:rounded-md transition-all duration-200 ease-out transform border shadow-sm aspect-square overflow-hidden
        ${colors.bg} 
        ${colors.shadow}
        ${isFilteredOut 
            ? 'opacity-20 grayscale pointer-events-none scale-95' 
            : 'hover:scale-110 hover:z-30 hover:shadow-lg hover:border-gray-600'
        }
        ${isSelected ? 'border-gray-900 scale-110 z-20 ring-2 ring-gray-900 ring-offset-1 shadow-xl' : 'border-transparent ' + colors.border}
      `}
      style={{
        gridColumnStart: element.xpos,
        gridRowStart: element.ypos,
      }}
      onClick={() => onSelect(element)}
      role="button"
      aria-pressed={isSelected}
      aria-label={`Ver detalles de ${element.name}`}
    >
      <div className="absolute top-0.5 left-1 md:top-1 md:left-1.5 opacity-70 text-[0.5rem] md:text-xs font-medium font-mono leading-none">
        {element.atomicNumber}
      </div>
      
      <div className={`flex-grow flex items-center justify-center font-bold ${colors.text} text-sm sm:text-base md:text-xl lg:text-2xl pt-1`}>
        {element.symbol}
      </div>
      
      <div className={`text-center w-full pb-0.5 md:pb-1 px-0.5 ${colors.text}`}>
        <div className="opacity-90 text-[0.4rem] sm:text-[0.5rem] md:text-xs font-medium truncate w-full leading-tight">
          {element.name}
        </div>
      </div>
    </div>
  );
};

export default ElementTile;