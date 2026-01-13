import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="flex items-center w-full mx-8 bg-neutral-50 rounded-md shadow-xl overflow-hidden focus-within:outline-2 focus-within:outline-blue-400">
      <input
        type="text"
        placeholder="Busque produtos..."
        className="w-full h-full p-2 outline-none"
      />
      <div className="h-6 w-px bg-neutral-300" />
      <button className="p-2">
        <Search className="w-5 h-5 text-neutral-600" />
      </button>
    </div>
  );
}
