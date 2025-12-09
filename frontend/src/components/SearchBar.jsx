import { CiSearch } from "react-icons/ci";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <CiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
      <input
        className="border px-3 py-2 pl-10 w-full rounded-md"
        type="text"
        placeholder="Name, Phone no."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search by name or phone"
      />
    </div>
  );
}