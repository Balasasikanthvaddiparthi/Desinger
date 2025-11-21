// src/components/LeftPalette.jsx
import { useDraggable } from "@dnd-kit/core";
import { paletteItems } from "./paletteItems";

export default function LeftPalette() {
  return (
    <div className="w-1/3 bg-white shadow-md rounded-lg p-4 border">
      <h3 className="text-lg font-semibold mb-4">Palette</h3>

      {paletteItems.map((item) => (
        <PaletteItem key={item.type} item={item} />
      ))}
    </div>
  );
}

function PaletteItem({ item }) {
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
