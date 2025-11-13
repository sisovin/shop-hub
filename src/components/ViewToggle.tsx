import { LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";

export type ViewMode = "grid" | "list";

interface ViewToggleProps {
  value: ViewMode;
  onValueChange: (value: ViewMode) => void;
}

export const ViewToggle = ({ value, onValueChange }: ViewToggleProps) => {
  return (
    <div className="flex items-center gap-1 border border-border rounded-md p-1">
      <Button
        variant={value === "grid" ? "secondary" : "ghost"}
        size="icon"
        className="h-8 w-8"
        onClick={() => onValueChange("grid")}
      >
        <LayoutGrid className="h-4 w-4" />
      </Button>
      <Button
        variant={value === "list" ? "secondary" : "ghost"}
        size="icon"
        className="h-8 w-8"
        onClick={() => onValueChange("list")}
      >
        <List className="h-4 w-4" />
      </Button>
    </div>
  );
};
