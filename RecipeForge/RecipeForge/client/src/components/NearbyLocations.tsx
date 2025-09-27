import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Search, 
  Navigation, 
  Clock, 
  Phone,
  Star,
  Building2,
  Pill,
  Stethoscope,
  Heart
} from "lucide-react";

interface Location {
  id: string;
  name: string;
  type: "hospital" | "pharmacy" | "clinic";
  address: string;
  distance: string;
  rating: number;
  isOpen: boolean;
  hours: string;
  phone: string;
  services?: string[];
}

export function NearbyLocations() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | "hospital" | "pharmacy" | "clinic">("all");
  const [userLocation, setUserLocation] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  //todo: remove mock functionality - replace with real Google Places API
  const locations: Location[] = [
    {
      id: "1",
      name: "City General Hospital",
      type: "hospital",
      address: "123 Medical Center Dr, Downtown",
      distance: "0.8 mi",
      rating: 4.2,
      isOpen: true,
      hours: "24/7",
      phone: "(555) 123-4567",
      services: ["Emergency", "Surgery", "ICU", "Radiology"]
    },
    {
      id: "2",
      name: "HealthPlus Pharmacy",
      type: "pharmacy",
      address: "456 Main St, Central Plaza",
      distance: "0.3 mi",
      rating: 4.5,
      isOpen: true,
      hours: "8:00 AM - 10:00 PM",
      phone: "(555) 234-5678",
      services: ["Prescription", "OTC", "Consultation", "Vaccination"]
    },
    {
      id: "3",
      name: "MediCare Family Clinic",
      type: "clinic",
      address: "789 Health Ave, Medical District",
      distance: "1.2 mi",
      rating: 4.7,
      isOpen: false,
      hours: "9:00 AM - 6:00 PM",
      phone: "(555) 345-6789",
      services: ["Primary Care", "Pediatrics", "Preventive Care"]
    },
    {
      id: "4",
      name: "Express Pharmacy",
      type: "pharmacy",
      address: "321 Quick St, Shopping Center",
      distance: "0.5 mi",
      rating: 4.1,
      isOpen: true,
      hours: "9:00 AM - 9:00 PM",
      phone: "(555) 456-7890",
      services: ["Prescription", "Health Products", "Drive-through"]
    },
    {
      id: "5",
      name: "Regional Medical Center",
      type: "hospital",
      address: "654 Hospital Blvd, Medical Campus",
      distance: "2.1 mi",
      rating: 4.6,
      isOpen: true,
      hours: "24/7",
      phone: "(555) 567-8901",
      services: ["Emergency", "Specialist Care", "Diagnostics", "Surgery"]
    },
    {
      id: "6",
      name: "Community Health Clinic",
      type: "clinic",
      address: "987 Community Dr, Residential Area",
      distance: "1.5 mi",
      rating: 4.3,
      isOpen: true,
      hours: "8:00 AM - 5:00 PM",
      phone: "(555) 678-9012",
      services: ["Walk-in", "Urgent Care", "Lab Services"]
    }
  ];

  useEffect(() => {
    // Simulate getting user location
    setUserLocation("Downtown Area, City");
  }, []);

  const getLocationIcon = (type: string) => {
    switch (type) {
      case "hospital":
        return <Building2 className="h-5 w-5 text-red-500" />;
      case "pharmacy":
        return <Pill className="h-5 w-5 text-green-500" />;
      case "clinic":
        return <Stethoscope className="h-5 w-5 text-blue-500" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  const getFilteredLocations = () => {
    let filtered = locations;

    if (selectedType !== "all") {
      filtered = filtered.filter(location => location.type === selectedType);
    }

    if (searchQuery) {
      filtered = filtered.filter(location =>
        location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        location.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        location.services?.some(service =>
          service.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    return filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
  };

  const handleDirections = (location: Location) => {
    console.log("Getting directions to:", location.name);
    // todo: integrate with Google Maps or similar service
  };

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Nearby Healthcare Facilities</h1>
        <p className="text-lg text-muted-foreground">
          Find hospitals, pharmacies, and clinics in your area
        </p>
      </div>

      {/* Location Header */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Navigation className="h-4 w-4" />
            <span>Your location: {userLocation}</span>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search healthcare facilities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-locations"
            />
          </div>
        </div>
      </div>

      {/* Type Filters */}
      <Tabs value={selectedType} onValueChange={(value: any) => setSelectedType(value)}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all" data-testid="filter-all">All</TabsTrigger>
          <TabsTrigger value="hospital" data-testid="filter-hospital">Hospitals</TabsTrigger>
          <TabsTrigger value="pharmacy" data-testid="filter-pharmacy">Pharmacies</TabsTrigger>
          <TabsTrigger value="clinic" data-testid="filter-clinic">Clinics</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedType} className="mt-6">
          <div className="space-y-4">
            {getFilteredLocations().map((location) => (
              <Card key={location.id} className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="mt-1">
                        {getLocationIcon(location.type)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{location.name}</h3>
                            <p className="text-sm text-muted-foreground capitalize">
                              {location.type}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={location.isOpen ? "secondary" : "destructive"}>
                              {location.isOpen ? "Open" : "Closed"}
                            </Badge>
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span>{location.rating}</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span>{location.address}</span>
                            <Badge variant="outline">{location.distance}</Badge>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span>{location.hours}</span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{location.phone}</span>
                          </div>
                        </div>

                        {/* Services */}
                        {location.services && (
                          <div className="mt-3">
                            <div className="flex flex-wrap gap-2">
                              {location.services.map((service) => (
                                <Badge key={service} variant="outline" className="text-xs">
                                  {service}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2 mt-4">
                          <Button
                            size="sm"
                            onClick={() => handleDirections(location)}
                            data-testid={`button-directions-${location.id}`}
                          >
                            <Navigation className="h-4 w-4 mr-1" />
                            Directions
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleCall(location.phone)}
                            data-testid={`button-call-${location.id}`}
                          >
                            <Phone className="h-4 w-4 mr-1" />
                            Call
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {getFilteredLocations().length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">No locations found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filter criteria
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}