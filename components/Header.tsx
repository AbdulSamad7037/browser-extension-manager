"use client";

const filters = ["All", "Active", "Inactive"];

export default function Header({
  selected,
  setSelected,
}: {
  selected: string;
  setSelected: (value: string) => void;
}) {  return (
    <div className="lg:flex lg:items-center lg:justify-between py-6 px-6">
      <h1 className="text-center text-xl lg:text-left text-2xl font-bold text-gray-900">
        Extensions List
      </h1>

      <div className="flex justify-center lg:justify-end gap-3 pt-4 lg:pt-0">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelected(filter)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              selected === filter
                ? "bg-red-500 text-white"
                : "bg-white text-gray-900 border border-gray-300 hover:bg-gray-100"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}