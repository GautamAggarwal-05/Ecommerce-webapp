"use client";
import { CiSearch } from "react-icons/ci";
export default function SearchBar({
  defaultValue = "",
  defaultCategory = [],
  allCategories = [],
}) {

  const selectedCategories = Array.isArray(defaultCategory)
    ? defaultCategory
    : [defaultCategory];

  return (
    <form method="GET" className="mb-8 space-y-6 flex flex-col items-start">
      <div className="relative w-72 mx-auto block">
        <CiSearch
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl pointer-events-none"
        />

        <input
          type="text"
          name="search"
          defaultValue={defaultValue}
          placeholder="Search by title or category..."
          className="
            w-full pl-10 pr-4 py-2
            border border-gray-300 rounded-md
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
        />
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {allCategories.map((cat) => (
          <label key={cat} className="cursor-pointer">
            <input
              type="checkbox"
              name="category"
              value={cat}
              defaultChecked={selectedCategories.includes(cat)}
              onChange={(e) => e.target.form.requestSubmit()}
              className="peer sr-only"
            />
            <span
              className="
                px-4 py-1.5 rounded-full text-sm font-medium
                border border-gray-300 text-gray-700
                transition-all
                peer-checked:bg-gray-900
                peer-checked:text-white
                peer-checked:border-gray-900
                hover:border-gray-400
              "
            >
              {cat}
            </span>
          </label>
        ))}
      </div>
    </form>
  );
}
