import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

interface FilterPanelProps {
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
  maxPrice: number;
  showInStock: boolean;
  onShowInStockChange: (value: boolean) => void;
  minRating: number;
  onMinRatingChange: (value: number) => void;
}

export const FilterPanel = ({
  priceRange,
  onPriceRangeChange,
  maxPrice,
  showInStock,
  onShowInStockChange,
  minRating,
  onMinRatingChange,
}: FilterPanelProps) => {
  return (
    <Card className="border-border shadow-sm">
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

          <Separator />

          <div className="space-y-3">
            <Label className="text-sm font-medium">Availability</Label>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="in-stock"
                checked={showInStock}
                onCheckedChange={onShowInStockChange}
              />
              <label
                htmlFor="in-stock"
                className="text-sm text-muted-foreground cursor-pointer"
              >
                In Stock Only
              </label>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <Label className="text-sm font-medium">Minimum Rating</Label>
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center space-x-2">
                  <Checkbox
                    id={`rating-${rating}`}
                    checked={minRating === rating}
                    onCheckedChange={(checked) =>
                      onMinRatingChange(checked ? rating : 0)
                    }
                  />
                  <label
                    htmlFor={`rating-${rating}`}
                    className="flex items-center cursor-pointer"
                  >
                    <div className="flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`text-sm ${
                            i < rating ? "text-accent" : "text-muted"
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground ml-2">
                      & Up
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
