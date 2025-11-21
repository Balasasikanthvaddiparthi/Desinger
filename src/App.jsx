// src/App.jsx
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import { useState } from "react";

import LeftPalette from "./LeftPalette";
import DropZone from "./DropZone";
import OverlayItem from "./OverlayItem";

export default function App() {
  const sensors = useSensors(useSensor(PointerSensor));
  const [activeItem, setActiveItem] = useState(null);

  return (
    <DndContext
      sensors={sensors}
      onDragStart={(e) => setActiveItem(e.active.data.current)}
      onDragEnd={() => setActiveItem(null)}
      onDragCancel={() => setActiveItem(null)}
    >
      <div className="flex gap-6 p-6 bg-gray-100 min-h-screen">
        <LeftPalette />
        <DropZone />
      </div>

      <DragOverlay>
        {activeItem ? <OverlayItem item={activeItem} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
