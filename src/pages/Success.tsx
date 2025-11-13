import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { CheckCircle, Package, Truck, Home, ShoppingBag } from "lucide-react";

const Success = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar searchValue="" onSearchChange={() => {}} />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Order Successful!</h1>
            <p className="text-xl text-muted-foreground">
              Thank you for your purchase. Your order has been placed successfully.
            </p>
          </div>

          {/* Order Details Card */}
          <Card className="border-0 shadow-lg mb-8">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Order Details</h3>
                  <div className="bg-secondary/50 rounded-lg p-4 text-left">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground">Order Number:</span>
                      <span className="font-medium">#ORD-2025-001</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">{new Date().toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total:</span>
                      <span className="font-bold text-primary">$249.99</span>
                    </div>
                  </div>
                </div>

                {/* Order Status */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Package className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-medium text-foreground">Order Placed</h4>
                    <p className="text-sm text-muted-foreground">Processing your order</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <Truck className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h4 className="font-medium text-foreground">Preparing</h4>
                    <p className="text-sm text-muted-foreground">Getting ready to ship</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <h4 className="font-medium text-muted-foreground">Delivered</h4>
                    <p className="text-sm text-muted-foreground">Expected in 3-5 days</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What's Next */}
          <Card className="border-0 shadow-lg mb-8">
            <CardContent className="p-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">What's Next?</h3>
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Order Confirmation</h4>
                    <p className="text-sm text-muted-foreground">
                      You'll receive an email confirmation with your order details.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Processing</h4>
                    <p className="text-sm text-muted-foreground">
                      We're preparing your items for shipment.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Shipping</h4>
                    <p className="text-sm text-muted-foreground">
                      Your order will be shipped within 1-2 business days.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">4</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Delivery</h4>
                    <p className="text-sm text-muted-foreground">
                      Track your package and get real-time updates.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="px-8">
              <Link to="/orders">
                <Package className="w-5 h-5 mr-2" />
                Track Order
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8">
              <Link to="/shop">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Continue Shopping
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8">
              <Link to="/">
                <Home className="w-5 h-5 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Questions about your order? Contact our support team.
            </p>
            <div className="flex justify-center gap-4 text-sm">
              <Link to="#" className="text-primary hover:underline">
                Order Support
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link to="#" className="text-primary hover:underline">
                Shipping Info
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link to="#" className="text-primary hover:underline">
                Returns
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Success;