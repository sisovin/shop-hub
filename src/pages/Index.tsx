import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { CategoryList } from "@/components/CategoryList";
import { FilterPanel } from "@/components/FilterPanel";
import { ProductGrid } from "@/components/ProductGrid";
import { CartModal } from "@/components/CartModal";
import { products, categories } from "@/data/products";

const Index = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);

  const maxPrice = Math.max(...products.map((p) => p.price));

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchValue.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchValue, selectedCategory, priceRange]);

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
          {/* Filter Sidebar */}
          <aside className="hidden lg:block">
            <FilterPanel
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              maxPrice={maxPrice}
            />
          </aside>

          {/* Products Grid */}
          <main>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                {selectedCategory === "All" ? "All Products" : selectedCategory}
              </h2>
              <p className="text-muted-foreground mt-1">
                {filteredProducts.length} products found
              </p>
            </div>
            <ProductGrid products={filteredProducts} />
          </main>
        </div>
      </div>

      <CartModal />
    </div>
  );
};

export default Index;
