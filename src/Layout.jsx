// src/components/Layout.jsx
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";

import LeftPalette from "./LeftPalette";
import DropZone from "./DropZone";

export default function Layout() {
  const sensors = useSensors(useSensor(PointerSensor));

  return (
    <DndContext sensors={sensors}>
      <div style={{ display: "flex", gap: "20px", padding: 20 }}>
        <LeftPalette />
        <DropZone />
      </div>
    </DndContext>
  );
}
