// src/components/OverlayItem.jsx
export default function OverlayItem({ item }) {
  return (
    <div className="p-3 bg-white border shadow-2xl rounded-lg opacity-90">
      {item.label}
    </div>
  );
}
