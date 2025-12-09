import { useRef, useState, useEffect } from "react";

export default function TagsFilter({ filters = {}, update }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const panelRef = useRef(null);
  const [pos, setPos] = useState({ left: 0, top: 0 });

  const tagList = ["Sale", "New", "Popular", "Trending"];
  const selected = Array.isArray(filters.tags) ? filters.tags : [];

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

  const toggle = (value) => {
    const list = selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value];
    if (typeof update === "function") update({ tags: list });
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        ref={btnRef}
        onClick={() => setOpen((s) => !s)}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-md border text-sm shadow-sm"
      >
        <span>Tags</span>
        <span className="text-xs">▾</span>
      </button>

      {open && (
        <div
          ref={panelRef}
          style={{ position: "fixed", left: pos.left, top: pos.top + 8, zIndex: 9999 }}
          className="bg-white p-3 rounded-lg shadow-lg min-w-[180px]"
        >
          <div className="flex gap-2 flex-wrap">
            {tagList.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => toggle(t)}
                className={`px-2 py-1 border rounded ${selected.includes(t) ? "bg-black text-white" : ""}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}