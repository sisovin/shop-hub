import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CategoryList } from "@/components/CategoryList";
import { FilterPanel } from "@/components/FilterPanel";
import { ProductGrid, ViewMode } from "@/components/ProductGrid";
import { CartModal } from "@/components/CartModal";
import { SortDropdown, SortOption } from "@/components/SortDropdown";
import { ViewToggle } from "@/components/ViewToggle";
import { MobileFilterDrawer } from "@/components/MobileFilterDrawer";
import { Button } from "@/components/ui/button";
import { products, categories } from "@/data/products";
import { X } from "lucide-react";

const Shop = () => {
  const [searchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [showInStock, setShowInStock] = useState(false);
  const [minRating, setMinRating] = useState(0);

  // Set category from URL params
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && categories.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  const maxPrice = Math.max(...products.map((p) => p.price));

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchValue.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesStock = !showInStock || product.inStock;
      const matchesRating = product.rating >= minRating;

      return matchesSearch && matchesCategory && matchesPrice && matchesStock && matchesRating;
    });

    // Sort products
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return filtered;
  }, [searchValue, selectedCategory, priceRange, sortBy, showInStock, minRating]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (priceRange[0] !== 0 || priceRange[1] !== maxPrice) count++;
    if (showInStock) count++;
    if (minRating > 0) count++;
    return count;
  }, [priceRange, maxPrice, showInStock, minRating]);

  const clearFilters = () => {
    setPriceRange([0, maxPrice]);
    setShowInStock(false);
    setMinRating(0);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar searchValue={searchValue} onSearchChange={setSearchValue} />
      <CategoryList
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Filter Sidebar - Desktop */}
          <aside className="hidden lg:block sticky top-20 h-fit">
            <FilterPanel
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              maxPrice={maxPrice}
              showInStock={showInStock}
              onShowInStockChange={setShowInStock}
              minRating={minRating}
              onMinRatingChange={setMinRating}
            />
          </aside>

          {/* Products Grid */}
          <main>
            {/* Header with controls */}
            <div className="mb-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">
                    {selectedCategory === "All" ? "All Products" : selectedCategory}
                  </h1>
                  <p className="text-muted-foreground mt-1">
                    {filteredAndSortedProducts.length} products found
                  </p>
                </div>

                {/* Desktop View Toggle */}
                <div className="hidden md:block">
                  <ViewToggle value={viewMode} onValueChange={setViewMode} />
                </div>
              </div>

              {/* Controls Bar */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Mobile Filter */}
                <div className="lg:hidden">
                  <MobileFilterDrawer
                    priceRange={priceRange}
                    onPriceRangeChange={setPriceRange}
                    maxPrice={maxPrice}
                    showInStock={showInStock}
                    onShowInStockChange={setShowInStock}
                    minRating={minRating}
                    onMinRatingChange={setMinRating}
                    activeFiltersCount={activeFiltersCount}
                  />
                </div>

                {/* Sort Dropdown */}
                <SortDropdown value={sortBy} onValueChange={setSortBy} />

                {/* Mobile View Toggle */}
                <div className="md:hidden">
                  <ViewToggle value={viewMode} onValueChange={setViewMode} />
                </div>

                {/* Clear Filters */}
                {activeFiltersCount > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearFilters}
                    className="ml-auto"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Clear Filters
                  </Button>
                )}
              </div>
            </div>

            {/* Products */}
            <ProductGrid products={filteredAndSortedProducts} viewMode={viewMode} />
          </main>
        </div>
      </div>

      <CartModal />
      <Footer />
    </div>
  );
};

export default Shop;