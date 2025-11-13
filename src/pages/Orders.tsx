import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import { Package, Truck, CheckCircle, Clock, Eye, ShoppingBag } from "lucide-react";

// Mock order data - in a real app, this would come from an API
const mockOrders = [
  {
    id: "ORD-2025-001",
    date: "2025-11-14",
    status: "delivered",
    total: 249.99,
    items: [
      { name: "Premium Wireless Headphones", quantity: 1, price: 249.99 },
    ],
  },
  {
    id: "ORD-2025-002",
    date: "2025-11-10",
    status: "shipped",
    total: 189.00,
    items: [
      { name: "Classic Leather Watch", quantity: 1, price: 189.00 },
    ],
  },
  {
    id: "ORD-2025-003",
    date: "2025-11-08",
    status: "processing",
    total: 129.00,
    items: [
      { name: "Sport Sneakers", quantity: 1, price: 129.00 },
    ],
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "delivered":
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case "shipped":
      return <Truck className="w-4 h-4 text-blue-600" />;
    case "processing":
      return <Clock className="w-4 h-4 text-yellow-600" />;
    default:
      return <Package className="w-4 h-4 text-gray-600" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "delivered":
      return "bg-green-100 text-green-800 hover:bg-green-200";
    case "shipped":
      return "bg-blue-100 text-blue-800 hover:bg-blue-200";
    case "processing":
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-200";
  }
};

const Orders = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar searchValue="" onSearchChange={() => {}} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">My Orders</h1>
            <p className="text-muted-foreground">
              Track and manage your order history
            </p>
          </div>

          {/* Orders List */}
          <div className="space-y-6">
            {mockOrders.length === 0 ? (
              <Card className="border-0 shadow-md">
                <CardContent className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No orders yet</h3>
                  <p className="text-muted-foreground mb-6">
                    You haven't placed any orders yet. Start shopping to see your orders here.
                  </p>
                  <Button asChild>
                    <Link to="/shop">Start Shopping</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              mockOrders.map((order) => (
                <Card key={order.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                        <CardDescription>
                          Placed on {new Date(order.date).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(order.status)}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(order.status)}
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Order Items */}
                      <div className="space-y-2">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex items-center justify-between py-2">
                            <div className="flex-1">
                              <p className="font-medium text-foreground">{item.name}</p>
                              <p className="text-sm text-muted-foreground">
                                Quantity: {item.quantity}
                              </p>
                            </div>
                            <p className="font-semibold text-foreground">
                              ${item.price.toFixed(2)}
                            </p>
                          </div>
                        ))}
                      </div>

                      <Separator />

                      {/* Order Total */}
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground">Total</span>
                        <span className="text-xl font-bold text-primary">
                          ${order.total.toFixed(2)}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3 pt-2">
                        {order.status === "delivered" && (
                          <Button variant="outline" size="sm">
                            Write Review
                          </Button>
                        )}
                        {order.status === "shipped" && (
                          <Button variant="outline" size="sm">
                            Track Package
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          Order Again
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Order Statistics */}
          {mockOrders.length > 0 && (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-md">
                <CardContent className="text-center p-6">
                  <Package className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{mockOrders.length}</div>
                  <div className="text-sm text-muted-foreground">Total Orders</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="text-center p-6">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">
                    {mockOrders.filter(o => o.status === "delivered").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Delivered</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="text-center p-6">
                  <Truck className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">
                    {mockOrders.filter(o => o.status === "shipped").length}
                  </div>
                  <div className="text-sm text-muted-foreground">In Transit</div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Orders;