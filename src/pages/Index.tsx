import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { products, categories } from "@/data/products";
import { Link } from "react-router-dom";
import { ShoppingBag, Star, Truck, Shield, Facebook, Twitter, Instagram, Mail } from "lucide-react";

const Index = () => {
  // Get featured products (first 4)
  const featuredProducts = products.slice(0, 4);

  // Get new products (next 4)
  const newProducts = products.slice(4, 8);

  const features = [
    {
      icon: ShoppingBag,
      title: "Wide Selection",
      description: "Thousands of products across all categories",
    },
    {
      icon: Star,
      title: "Top Rated",
      description: "Only the best products from trusted brands",
    },
    {
      icon: Truck,
      title: "Fast Shipping",
      description: "Free delivery on orders over $50",
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "100% secure checkout process",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar searchValue="" onSearchChange={() => {}} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            Welcome to ShopHub
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover the latest trends in fashion, electronics, and lifestyle products.
            Shop with confidence and style.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="px-8">
              <Link to="/shop">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8">
              <Link to="/collections">View Collections</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-0 shadow-md">
                <CardContent className="pt-8 pb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured Products</h2>
            <p className="text-xl text-muted-foreground">
              Check out our most popular items
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" className="px-8">
              <Link to="/shop">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Shop by Category</h2>
            <p className="text-xl text-muted-foreground">
              Explore our curated collections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {categories.map((category) => {
              const categoryProducts = products.filter(p => p.category === category);
              const sampleProduct = categoryProducts[0];

              return (
                <Card key={category} className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-0 shadow-lg h-full">
                  <CardContent className="p-6 text-center h-full flex flex-col">
                    <div className="flex-1 flex flex-col items-center justify-center">
                      <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                        <ShoppingBag className="w-10 h-10 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{category}</h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        {categoryProducts.length} products available
                      </p>
                    </div>
                    <Button asChild size="sm" className="w-full mt-auto">
                      <Link to={`/shop?category=${encodeURIComponent(category)}`}>
                        Explore {category}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Button asChild size="lg" className="px-8">
              <Link to="/collections">View All Collections</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* New Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">New Arrivals</h2>
            <p className="text-xl text-muted-foreground">
              Discover the latest additions to our collection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" className="px-8">
              <Link to="/shop">View All New Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers and discover your next favorite item.
          </p>
          <Button asChild variant="secondary" size="lg" className="px-8">
            <Link to="/shop">Browse Our Shop</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
