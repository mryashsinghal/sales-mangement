import { useRef, useState, useEffect } from "react";

export default function DateRangeFilter({ filters = {}, update }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const panelRef = useRef(null);
  const [pos, setPos] = useState({ left: 0, top: 0 });

  const start = filters.startDate || "";
  const end = filters.endDate || "";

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

  return (
    <div className="relative inline-block">
      <button
        type="button"
        ref={btnRef}
        onClick={() => setOpen((s) => !s)}
        className="flex items-center px-4 py-2 bg-gray-100 rounded-md border text-sm shadow-sm"
      >
        <span>Date</span>
        <span className="text-xs">▾</span>
      </button>

      {open && (
        <div
          ref={panelRef}
          style={{ position: "fixed", left: pos.left, top: pos.top + 8, zIndex: 9999 }}
          className="bg-white p-3 rounded-lg shadow-lg min-w-[220px]"
        >
          <div className="flex gap-2 items-center">
            <input
              type="date"
              className="border px-2 py-1 rounded"
              value={start}
              onChange={(e) => typeof update === "function" && update({ startDate: e.target.value })}
            />
            <span className="text-gray-500">—</span>
            <input
              type="date"
              className="border px-2 py-1 rounded"
              value={end}
              onChange={(e) => typeof update === "function" && update({ endDate: e.target.value })}
            />
          </div>
        </div>
      )}
    </div>
  );
}