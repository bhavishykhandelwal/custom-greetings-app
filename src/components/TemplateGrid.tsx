import { useState } from "react";
import { templates } from "../lib/templates";
import TemplateCard from "./TemplateCard";

export default function TemplateGrid() {
  const [category, setCategory] = useState("all");

  const categories = ["all", "birthday", "festival", "anniversary"];

  const filtered =
    category === "all"
      ? templates
      : templates.filter((t) => t.category === category);

  return (
    <div className="space-y-6">

      {/* Categories */}
      <div className="flex gap-3 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm ${
              category === cat
                ? "bg-black text-white"
                : "bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <TemplateCard
            key={item.id}
            image={item.image}
            isPremium={item.isPremium}
          />
        ))}
      </div>
    </div>
  );
}