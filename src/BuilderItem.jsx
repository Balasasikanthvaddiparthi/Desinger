// src/components/BuilderItem.jsx
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { X, GripVertical } from "lucide-react";

export default function BuilderItem({ item, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: item.id,
      data: item,
    });

  return (
    <div
      ref={setNodeRef}
      className={
        `relative p-3 mt-3 rounded shadow-sm border ` +
        (item.half
          ? "bg-yellow-100 border-yellow-400 opacity-60 h-[40px]"
          : "bg-blue-50 border-blue-200")
      }
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        className="absolute left-1 top-1 cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="w-4 h-4 text-gray-500" />
      </div>

      <span className="font-medium ml-6">{item.label}</span>

      {/* Delete button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="absolute top-1 right-1 p-1 rounded hover:bg-red-100"
      >
        <X className="w-4 h-4 text-red-600" />
      </button>
    </div>
  );
}
