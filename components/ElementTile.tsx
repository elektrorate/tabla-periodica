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
        relative p-1 flex flex-col justify-between items-center cursor-pointer 
        rounded-md transition-all duration-300 ease-in-out transform border-2 
        ${colors.bg} 
        ${colors.shadow}
        ${isFilteredOut 
            ? 'opacity-30 pointer-events-none' 
            : 'hover:scale-105 hover:z-10 hover:border-gray-800'
        }
        ${isSelected ? 'border-gray-800 scale-110 z-20' : colors.border}
      `}
      style={{
        gridColumnStart: element.xpos,
        gridRowStart: element.ypos,
        boxShadow: isSelected ? '0 0 20px rgba(0,0,0,0.25)' : '',
      }}
      onClick={() => onSelect(element)}
    >
      <div className="absolute top-0.5 left-1 text-xs opacity-80" style={{fontSize: '0.6rem'}}>{element.atomicNumber}</div>
      <div className={`flex-grow flex items-center justify-center font-bold ${colors.text}`} style={{fontSize: 'clamp(0.8rem, 2.5vw, 1.5rem)'}}>
        {element.symbol}
      </div>
      <div className={`text-center w-full ${colors.text}`} style={{lineHeight: 1.1}}>
        <div className="text-xs opacity-90 truncate" style={{fontSize: '0.6rem'}}>{element.name}</div>
        <div className="text-xs opacity-70 truncate" style={{fontSize: '0.5rem'}}>{element.atomicMass.toFixed(3)}</div>
      </div>
    </div>
  );
};

export default ElementTile;