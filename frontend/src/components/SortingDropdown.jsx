export default function SortingDropdown({ value, onChange }) {
  const options = [
    ["date_desc", "Date (Newest First)"],
    ["date_asc", "Date (Oldest First)"],
    ["quantity_desc", "Quantity (High → Low)"],
    ["quantity_asc", "Quantity (Low → High)"],
    ["customerName_asc", "Customer (A → Z)"],
    ["customerName_desc", "Customer (Z → A)"]
  ];

  return (
    <select
      className="border px-3 py-2 rounded-md bg-gray-100"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map(([v, label]) => (
        <option key={v} value={v}>{label}</option>
      ))}
    </select>
  );
}
