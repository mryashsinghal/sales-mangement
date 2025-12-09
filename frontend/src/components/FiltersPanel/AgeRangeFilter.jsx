import { useRef, useState, useEffect } from "react";

export default function AgeRangeFilter({ filters = {}, update }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const panelRef = useRef(null);
  const [pos, setPos] = useState({ left: 0, top: 0 });

  const [min, max] = Array.isArray(filters.ageRange) ? filters.ageRange : [null, null];

  useEffect(() => {
    if (open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setPos({ left: rect.left, top: rect.bottom });
    }
  }, [open]);

  useEffect(() => {
    function onDocClick(e) {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const updateMin = (v) => {
    if (typeof update === "function") update({ ageRange: [v ? Number(v) : null, max] });
  };
  const updateMax = (v) => {
    if (typeof update === "function") update({ ageRange: [min, v ? Number(v) : null] });
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        ref={btnRef}
        className="flex items-center  px-4 py-2 bg-gray-100 rounded-md border text-sm shadow-sm"
        onClick={() => setOpen((s) => !s)}
      >
        <span>Age Range</span>
        <span className="text-xs">▾</span>
      </button>

      {open && (
        <div
          ref={panelRef}
          style={{ position: "fixed", left: pos.left, top: pos.top + 8, zIndex: 9999 }}
          className="bg-white p-3 rounded-lg shadow-lg min-w-[200px]"
        >
          <div className="flex gap-2 items-center">
            <input
              type="number"
              className="border px-2 py-1 rounded w-20"
              placeholder="Min"
              value={min ?? ""}
              onChange={(e) => updateMin(e.target.value)}
            />
            <span className="text-gray-500">—</span>
            <input
              type="number"
              className="border px-2 py-1 rounded w-20"
              placeholder="Max"
              value={max ?? ""}
              onChange={(e) => updateMax(e.target.value)}
            />
          </div>
        </div>
      )}
    </div>
  );
}