import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FilterPanel } from "./FilterPanel";
import { Badge } from "@/components/ui/badge";

interface MobileFilterDrawerProps {
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
  maxPrice: number;
  showInStock: boolean;
  onShowInStockChange: (value: boolean) => void;
  minRating: number;
  onMinRatingChange: (value: number) => void;
  activeFiltersCount: number;
}

export const MobileFilterDrawer = ({
  priceRange,
  onPriceRangeChange,
  maxPrice,
  showInStock,
  onShowInStockChange,
  minRating,
  onMinRatingChange,
  activeFiltersCount,
}: MobileFilterDrawerProps) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="relative">
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {activeFiltersCount > 0 && (
            <Badge
              variant="default"
              className="ml-2 h-5 w-5 flex items-center justify-center p-0 bg-primary"
            >
              {activeFiltersCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <div className="mt-6">
          <FilterPanel
            priceRange={priceRange}
            onPriceRangeChange={onPriceRangeChange}
            maxPrice={maxPrice}
            showInStock={showInStock}
            onShowInStockChange={onShowInStockChange}
            minRating={minRating}
            onMinRatingChange={onMinRatingChange}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};
