import { useDraggable } from '@dnd-kit/core';
import React from 'react'

function PaletteItem({item}) {
  const { attributes, listeners, setNodeRef } = useDraggable({
      id: item.type,
      data: { fromPalette: true, ...item },
    });
  
    return (
      <div
        ref={setNodeRef}
        {...attributes}
        {...listeners}
        className="p-3 mb-2 bg-gray-100 hover:bg-gray-200 border rounded cursor-grab active:cursor-grabbing transition-all"
      >
        {item.label}
      </div>
    );
}

export default PaletteItem