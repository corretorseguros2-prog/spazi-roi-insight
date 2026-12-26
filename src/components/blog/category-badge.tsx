import { CATEGORIES, type CategorySlug } from "@/data/blog";

export function CategoryBadge({ category, size = "sm" }: { category: CategorySlug; size?: "sm" | "md" }) {
  const c = CATEGORIES[category];
  return (
    <span
      className="cat-chip"
      style={{ backgroundColor: c.color, fontSize: size === "md" ? "0.78rem" : undefined }}
    >
      {c.short}
    </span>
  );
}