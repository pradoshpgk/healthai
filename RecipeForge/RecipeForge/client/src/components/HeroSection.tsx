import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Brain, 
  Shield, 
  Clock, 
  Pill,
  FileText,
  MessageCircle,
  MapPin,
  ShoppingCart,
  ArrowRight
} from "lucide-react";
import heroImage from "@assets/generated_images/Healthcare_professionals_hero_image_378c5450.png";

interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const advantages = [
    {
      icon: Brain,
      title: "Easy-to-understand medical reports",
      description: "Complex medical information simplified into plain language"
    },
    {
      icon: Shield,
      title: "Prescription validation",
      description: "AI-powered safety checks for all your medications"
    },
    {
      icon: Clock,
      title: "24/7 doctor consultation",
      description: "Access to healthcare professionals anytime, anywhere"
    },
    {
      icon: Pill,
      title: "Medicine purchase & reminders",
      description: "Smart medication management and price comparison"
    }
  ];

  const features = [
    {
      icon: MessageCircle,
      title: "Connect with Doctors 24/7",
      description: "Instant access to qualified healthcare professionals",
      action: () => onNavigate("/consultations"),
      color: "bg-blue-500"
    },
    {
      icon: MapPin,
      title: "Nearby Hospitals/Pharmacies",
      description: "Find healthcare facilities in your area",
      action: () => onNavigate("/nearby"),
      color: "bg-green-500"
    },
    {
      icon: ShoppingCart,
      title: "Medication Purchase Links",
      description: "Compare prices and buy medications safely",
      action: () => onNavigate("/medications"),
      color: "bg-purple-500"
    },
    {
      icon: FileText,
      title: "Prescription Analysis",
      description: "Upload and analyze your prescriptions with AI",
      action: () => onNavigate("/analysis"),
      color: "bg-orange-500"
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-lg">
        <div 
          className="relative h-96 bg-cover bg-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})`
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-6">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                AI-Driven Healthcare Assistant
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90">
                Simplifying healthcare with intelligent analysis and 24/7 support
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-white/90 text-gray-900 hover:bg-white border border-white/20 backdrop-blur-sm"
                  onClick={() => onNavigate("/analysis")}
                  data-testid="button-start-analysis"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  Start Analysis
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="bg-black/20 text-white border-white/30 hover:bg-black/30 backdrop-blur-sm"
                  onClick={() => onNavigate("/consultations")}
                  data-testid="button-consult-doctor"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Consult Doctor
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">About Our AI Healthcare Assistant</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our revolutionary platform combines artificial intelligence with medical expertise 
            to provide you with clear, actionable healthcare insights. From prescription analysis 
            to doctor consultations, we're here to make healthcare more accessible and understandable.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {advantages.map((advantage, index) => (
            <Card key={index} className="text-center hover-elevate">
              <CardContent className="p-6">
                <div className="mb-4 flex justify-center">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <advantage.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold mb-2">{advantage.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {advantage.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Key Features Section */}
      <section>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Key Features</h2>
          <p className="text-lg text-muted-foreground">
            Discover all the ways our platform can help you manage your health
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate cursor-pointer transition-all">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${feature.color.replace('bg-', 'bg-')} bg-opacity-10`}>
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground mb-4">
                      {feature.description}
                    </p>
                    <Button 
                      variant="ghost" 
                      onClick={feature.action}
                      data-testid={`button-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}