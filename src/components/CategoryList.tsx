import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CategoryListProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export const CategoryList = ({
  categories,
  selectedCategory,
  onCategoryChange,
}: CategoryListProps) => {
  return (
    <div className="border-b border-border bg-background">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Button
            variant={selectedCategory === "All" ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange("All")}
            className={
              selectedCategory === "All"
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary"
            }
          >
            All Products
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryChange(category)}
              className={
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-secondary"
              }
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};
