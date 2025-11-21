// src/components/DropZone.jsx
import { useDroppable, useDndMonitor } from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { v4 as uuid } from "uuid";
import { useState } from "react";
import BuilderItem from "./BuilderItem";

export default function DropZone() {
  const [items, setItems] = useState([]);

  const { setNodeRef } = useDroppable({ id: "dropzone" });

  // Handle drop + sorting
  useDndMonitor({
    onDragEnd(event) {
      const { active, over } = event;
      if (!over) return;

      // Palette → DropZone
      if (active.data.current?.fromPalette) {
        setItems((prev) => [
          ...prev,
          {
            id: uuid(),
            type: active.data.current.type,
            label: active.data.current.label,
          },
        ]);
        return;
      }

      // Sorting
      if (active.id !== over.id) {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        setItems((prev) => arrayMove(prev, oldIndex, newIndex));
      }
    },
  });

  return (
    <div
      ref={setNodeRef}
      className="w-2/3 bg-white min-h-[400px] p-6 rounded-lg border-2 border-dashed border-gray-300 shadow-sm"
    >
      <h3 className="text-lg font-semibold">PDF Template Area</h3>

      <SortableContext items={items.map((i) => i.id)} strategy={rectSortingStrategy}>
        {items.map((item) => (
          <BuilderItem key={item.id} item={item} 
           onDelete={() => {
    setItems(prev => prev.filter(i => i.id !== item.id));
  }}
          />
        ))}
      </SortableContext>

      {/* JSON output */}
      <h4 className="mt-6 font-semibold">Generated JSON:</h4>
      <pre className="bg-gray-800 text-green-300 p-4 mt-2 rounded-lg text-sm overflow-auto max-h-64">
        {JSON.stringify(items, null, 2)}
      </pre>
    </div>
  );
}
