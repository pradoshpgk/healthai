import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { 
  Pill, 
  Plus, 
  Bell, 
  DollarSign, 
  Clock, 
  AlertCircle,
  ShoppingCart,
  Trash2,
  Edit,
  Check
} from "lucide-react";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  reminder: boolean;
  nextDose: string;
  daysLeft: number;
  price: string;
  pharmacy: string;
  lowStock: boolean;
}

interface PharmacyPrice {
  pharmacy: string;
  price: string;
  inStock: boolean;
  distance: string;
}

const medicationSchema = z.object({
  name: z.string().min(1, "Medication name is required"),
  dosage: z.string().min(1, "Dosage is required"),
  frequency: z.string().min(1, "Frequency is required"),
  reminder: z.boolean().default(false),
  pharmacy: z.string().optional(),
});

type MedicationFormData = z.infer<typeof medicationSchema>;

export function MedicationManagement() {
  const [medications, setMedications] = useState<Medication[]>([
    //todo: remove mock functionality - replace with real user data
    {
      id: "1",
      name: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      reminder: true,
      nextDose: "2:00 PM",
      daysLeft: 15,
      price: "$12.99",
      pharmacy: "HealthPlus Pharmacy",
      lowStock: false
    },
    {
      id: "2",
      name: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      reminder: true,
      nextDose: "8:00 AM",
      daysLeft: 3,
      price: "$8.50",
      pharmacy: "Express Pharmacy",
      lowStock: true
    },
    {
      id: "3",
      name: "Vitamin D3",
      dosage: "1000 IU",
      frequency: "Once daily",
      reminder: false,
      nextDose: "9:00 AM",
      daysLeft: 30,
      price: "$15.99",
      pharmacy: "MediMart",
      lowStock: false
    }
  ]);

  const [selectedMedication, setSelectedMedication] = useState<string>("");
  const [priceComparison, setPriceComparison] = useState<PharmacyPrice[]>([]);
  const [isAddingMedication, setIsAddingMedication] = useState(false);

  const form = useForm<MedicationFormData>({
    resolver: zodResolver(medicationSchema),
    defaultValues: {
      name: "",
      dosage: "",
      frequency: "",
      reminder: false,
      pharmacy: "",
    },
  });

  const handleAddMedication = (data: MedicationFormData) => {
    const newMedication: Medication = {
      id: Date.now().toString(),
      name: data.name,
      dosage: data.dosage,
      frequency: data.frequency,
      reminder: data.reminder,
      nextDose: "8:00 AM",
      daysLeft: 30,
      price: "$0.00",
      pharmacy: data.pharmacy || "Not selected",
      lowStock: false
    };

    setMedications([...medications, newMedication]);
    setIsAddingMedication(false);
    form.reset();
    console.log("Added medication:", newMedication);
  };

  const handleRemoveMedication = (id: string) => {
    setMedications(medications.filter(med => med.id !== id));
    console.log("Removed medication:", id);
  };

  const handleToggleReminder = (id: string) => {
    setMedications(medications.map(med =>
      med.id === id ? { ...med, reminder: !med.reminder } : med
    ));
    console.log("Toggled reminder for medication:", id);
  };

  const handlePriceComparison = (medicationName: string) => {
    setSelectedMedication(medicationName);
    
    //todo: remove mock functionality - replace with real GoodRx API
    const mockPrices: PharmacyPrice[] = [
      { pharmacy: "HealthPlus Pharmacy", price: "$12.99", inStock: true, distance: "0.3 mi" },
      { pharmacy: "Express Pharmacy", price: "$14.50", inStock: true, distance: "0.5 mi" },
      { pharmacy: "MediMart", price: "$11.75", inStock: false, distance: "0.8 mi" },
      { pharmacy: "City Pharmacy", price: "$13.25", inStock: true, distance: "1.2 mi" },
      { pharmacy: "Downtown Drugs", price: "$10.99", inStock: true, distance: "1.5 mi" }
    ];
    
    setPriceComparison(mockPrices.sort((a, b) => 
      parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', ''))
    ));
    console.log("Price comparison for:", medicationName);
  };

  const handlePurchase = (pharmacy: string, medication: string) => {
    console.log(`Purchasing ${medication} from ${pharmacy}`);
    // todo: integrate with pharmacy APIs
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-4">Medication Management</h1>
          <p className="text-lg text-muted-foreground">
            Track your medications, set reminders, and compare prices
          </p>
        </div>
        
        <Dialog open={isAddingMedication} onOpenChange={setIsAddingMedication}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-medication">
              <Plus className="h-4 w-4 mr-2" />
              Add Medication
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Medication</DialogTitle>
              <DialogDescription>
                Enter the details of your new medication
              </DialogDescription>
            </DialogHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleAddMedication)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Medication Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Metformin" {...field} data-testid="input-medication-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="dosage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dosage</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 500mg" {...field} data-testid="input-dosage" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="frequency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Frequency</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-frequency">
                            <SelectValue placeholder="How often?" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Once daily">Once daily</SelectItem>
                          <SelectItem value="Twice daily">Twice daily</SelectItem>
                          <SelectItem value="Three times daily">Three times daily</SelectItem>
                          <SelectItem value="Four times daily">Four times daily</SelectItem>
                          <SelectItem value="As needed">As needed</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="reminder"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Reminders</FormLabel>
                        <div className="text-sm text-muted-foreground">
                          Get notifications when it's time to take this medication
                        </div>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-reminder"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1" data-testid="button-save-medication">
                    Add Medication
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setIsAddingMedication(false)}
                    data-testid="button-cancel-medication"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="medications" className="space-y-6">
        <TabsList>
          <TabsTrigger value="medications" data-testid="tab-medications">My Medications</TabsTrigger>
          <TabsTrigger value="reminders" data-testid="tab-reminders">Reminders</TabsTrigger>
          <TabsTrigger value="prices" data-testid="tab-prices">Price Comparison</TabsTrigger>
        </TabsList>

        <TabsContent value="medications" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {medications.map((medication) => (
              <Card key={medication.id} className="relative">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Pill className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">{medication.name}</CardTitle>
                    </div>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="h-6 w-6">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="h-6 w-6"
                        onClick={() => handleRemoveMedication(medication.id)}
                        data-testid={`button-remove-${medication.id}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Dosage:</span> {medication.dosage}</div>
                    <div><span className="font-medium">Frequency:</span> {medication.frequency}</div>
                    <div><span className="font-medium">Next dose:</span> {medication.nextDose}</div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Days left:</span>
                      <Badge variant={medication.daysLeft <= 5 ? "destructive" : "secondary"}>
                        {medication.daysLeft} days
                      </Badge>
                    </div>
                  </div>

                  {medication.lowStock && (
                    <div className="flex items-center gap-2 p-2 bg-amber-50 dark:bg-amber-950 rounded-lg">
                      <AlertCircle className="h-4 w-4 text-amber-600" />
                      <span className="text-sm text-amber-700 dark:text-amber-300">
                        Low stock - reorder soon
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Reminders</span>
                    </div>
                    <Switch
                      checked={medication.reminder}
                      onCheckedChange={() => handleToggleReminder(medication.id)}
                      data-testid={`switch-reminder-${medication.id}`}
                    />
                  </div>

                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => handlePriceComparison(medication.name)}
                    data-testid={`button-compare-${medication.id}`}
                  >
                    <DollarSign className="h-4 w-4 mr-1" />
                    Compare Prices
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reminders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Active Reminders
              </CardTitle>
              <CardDescription>
                Medications with reminders enabled
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {medications.filter(med => med.reminder).map((medication) => (
                  <div key={medication.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Pill className="h-5 w-5 text-primary" />
                      <div>
                        <h4 className="font-medium">{medication.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {medication.dosage} • {medication.frequency}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{medication.nextDose}</p>
                      <p className="text-sm text-muted-foreground">Next dose</p>
                    </div>
                  </div>
                ))}
                
                {medications.filter(med => med.reminder).length === 0 && (
                  <div className="text-center py-8">
                    <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">No active reminders</h3>
                    <p className="text-muted-foreground">
                      Enable reminders for your medications to get notified
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prices" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Price Comparison
              </CardTitle>
              <CardDescription>
                Compare medication prices across different pharmacies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Select value={selectedMedication} onValueChange={setSelectedMedication}>
                  <SelectTrigger data-testid="select-medication-comparison">
                    <SelectValue placeholder="Select medication to compare prices" />
                  </SelectTrigger>
                  <SelectContent>
                    {medications.map((med) => (
                      <SelectItem key={med.id} value={med.name}>
                        {med.name} ({med.dosage})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedMedication && (
                  <Button 
                    onClick={() => handlePriceComparison(selectedMedication)}
                    data-testid="button-search-prices"
                  >
                    Search Prices
                  </Button>
                )}

                {priceComparison.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-semibold">
                      Prices for {selectedMedication}
                    </h4>
                    {priceComparison.map((price, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h5 className="font-medium">{price.pharmacy}</h5>
                          <p className="text-sm text-muted-foreground">
                            {price.distance} • {price.inStock ? "In Stock" : "Out of Stock"}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-lg">{price.price}</span>
                          <Button 
                            size="sm"
                            disabled={!price.inStock}
                            onClick={() => handlePurchase(price.pharmacy, selectedMedication)}
                            data-testid={`button-purchase-${index}`}
                          >
                            <ShoppingCart className="h-4 w-4 mr-1" />
                            Buy
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}