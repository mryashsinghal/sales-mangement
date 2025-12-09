import { useRef, useState, useEffect } from "react";

export default function RegionFilter({ filters = {}, update }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const panelRef = useRef(null);
  const [pos, setPos] = useState({ left: 0, top: 0, width: 0 });

  const regions = ["North", "West", "South", "East"];
  const selected = Array.isArray(filters.region) ? filters.region : [];

  useEffect(() => {
    if (open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setPos({ left: rect.left, top: rect.bottom, width: rect.width });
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

  const toggle = (item) => {
    const list = selected.includes(item)
      ? selected.filter((i) => i !== item)
      : [...selected, item];
    if (typeof update === "function") update({ region: list });
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        ref={btnRef}
        onClick={() => setOpen((s) => !s)}
        className="flex items-center px-4 py-2 bg-gray-100 rounded-md border text-sm shadow-sm"
      >
        <span>Region</span>
        <span className="text-xs">▾</span>
      </button>

      {open && (
        <div
          ref={panelRef}
          style={{ position: "fixed", left: pos.left, top: pos.top + 8, zIndex: 9999 }}
          className="bg-white p-3 rounded-lg shadow-lg min-w-[220px]"
        >
          <div className="flex gap-2 flex-wrap">
            {regions.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => toggle(r)}
                className={`px-2 py-1 border rounded ${selected.includes(r) ? "bg-black text-white" : ""}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}