import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Truck, Star } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Quality First",
      description: "We carefully select each product to ensure the highest quality standards.",
    },
    {
      icon: Shield,
      title: "Secure Shopping",
      description: "Your personal information and payment details are always protected.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Quick and reliable shipping to get your orders to you as soon as possible.",
    },
    {
      icon: Star,
      title: "Customer Satisfaction",
      description: "We're committed to providing exceptional service and support.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar searchValue="" onSearchChange={() => {}} />

      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-6">About ShopHub</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Welcome to ShopHub, your premier destination for fashion and lifestyle products.
            We curate the finest selection of clothing, accessories, and home goods to help you
            express your unique style and live your best life.
          </p>
        </div>

        {/* Mission Section */}
        <Card className="mb-16 border-0 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-foreground mb-4">Our Mission</CardTitle>
            <CardDescription className="text-lg max-w-2xl mx-auto">
              To provide our customers with high-quality, stylish products that enhance their daily lives,
              while maintaining sustainable practices and supporting local communities.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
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

        {/* Stats Section */}
        <div className="bg-secondary/50 rounded-lg p-8 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Brands</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Support</div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-foreground mb-4">Get in Touch</CardTitle>
            <CardDescription className="text-lg">
              Have questions? We'd love to hear from you.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Email: hello@shophub.com
              </p>
              <p className="text-muted-foreground">
                Phone: (555) 123-4567
              </p>
              <p className="text-muted-foreground">
                Address: 123 Fashion Street, Style City, SC 12345
              </p>
            </div>
            <div className="mt-8">
              <Badge variant="secondary" className="px-4 py-2 text-sm">
                Follow us on social media for the latest updates!
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default About;