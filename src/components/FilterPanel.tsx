import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FilterPanelProps {
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
  maxPrice: number;
}

export const FilterPanel = ({
  priceRange,
  onPriceRangeChange,
  maxPrice,
}: FilterPanelProps) => {
  return (
    <Card className="sticky top-20 border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Price Range</Label>
            <div className="flex items-center justify-between mt-2 mb-4">
              <span className="text-sm text-muted-foreground">
                ${priceRange[0]}
              </span>
              <span className="text-sm text-muted-foreground">
                ${priceRange[1]}
              </span>
            </div>
            <Slider
              value={priceRange}
              onValueChange={onPriceRangeChange}
              max={maxPrice}
              step={10}
              className="w-full"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
