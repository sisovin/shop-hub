import { ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";
import { Product } from "./ProductCard";

interface ProductListItemProps {
  product: Product;
}

export const ProductListItem = ({ product }: ProductListItemProps) => {
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success("Added to cart!", {
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Card className="overflow-hidden border-border transition-all duration-300 hover:shadow-lg">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row gap-4 p-4">
          <div className="relative w-full sm:w-48 h-48 flex-shrink-0 overflow-hidden bg-secondary rounded-md">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
            />
            {!product.inStock && (
              <Badge
                variant="secondary"
                className="absolute top-3 right-3 bg-destructive text-destructive-foreground"
              >
                Out of Stock
              </Badge>
            )}
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm hover:bg-background"
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div>
              <Badge variant="secondary" className="text-xs mb-2">
                {product.category}
              </Badge>
              <h3 className="font-semibold text-lg text-foreground mb-2">
                {product.name}
              </h3>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-sm ${
                        i < product.rating ? "text-accent" : "text-muted"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.rating}.0)
                </span>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                Premium quality product with excellent features and modern design
                for everyday use.
              </p>
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-2xl font-bold text-primary">
                ${product.price}
              </span>
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
