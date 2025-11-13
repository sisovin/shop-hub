import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { products, categories } from "@/data/products";
import { Link } from "react-router-dom";

const Collections = () => {
  // Group products by category
  const collections = categories.slice(1).map(category => ({
    name: category,
    description: `Discover our ${category.toLowerCase()} collection`,
    products: products.filter(p => p.category === category).slice(0, 3), // Show 3 products per collection
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar searchValue="" onSearchChange={() => {}} />

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Collections</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collections, each designed to bring you the best in style and quality.
          </p>
        </div>

        <div className="space-y-16">
          {collections.map((collection, index) => (
            <section key={collection.name} className="space-y-8">
              <Card className="border-0 shadow-lg">
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-3xl font-bold text-foreground">
                    {collection.name}
                  </CardTitle>
                  <CardDescription className="text-lg">
                    {collection.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {collection.products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  <div className="text-center">
                    <Button asChild size="lg" className="px-8">
                      <Link to="/shop">
                        View All {collection.name}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Collections;