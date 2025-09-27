import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { 
  MessageCircle, 
  Video, 
  Phone, 
  Clock, 
  Star,
  Calendar as CalendarIcon,
  User,
  Stethoscope,
  CheckCircle
} from "lucide-react";
import { format } from "date-fns";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  price: string;
  availability: string[];
  avatar?: string;
}

interface ConsultationType {
  id: string;
  type: "video" | "chat" | "phone";
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  duration: string;
}

export function ConsultationBooking() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedType, setSelectedType] = useState<ConsultationType | null>(null);
  const [reason, setReason] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  //todo: remove mock functionality - replace with real doctor data
  const doctors: Doctor[] = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      specialty: "Internal Medicine",
      rating: 4.8,
      experience: "12 years",
      price: "$75",
      availability: ["09:00", "10:30", "14:00", "15:30"],
      avatar: undefined
    },
    {
      id: "2",
      name: "Dr. Michael Chen",
      specialty: "Cardiology",
      rating: 4.9,
      experience: "15 years",
      price: "$95",
      availability: ["08:00", "11:00", "13:30", "16:00"],
      avatar: undefined
    },
    {
      id: "3",
      name: "Dr. Emily Rodriguez",
      specialty: "Family Medicine",
      rating: 4.7,
      experience: "8 years",
      price: "$65",
      availability: ["09:30", "12:00", "14:30", "17:00"],
      avatar: undefined
    }
  ];

  const consultationTypes: ConsultationType[] = [
    {
      id: "video",
      type: "video",
      name: "Video Call",
      description: "Face-to-face consultation via video",
      icon: Video,
      duration: "30 min"
    },
    {
      id: "chat",
      type: "chat",
      name: "Text Chat",
      description: "Real-time messaging with doctor",
      icon: MessageCircle,
      duration: "20 min"
    },
    {
      id: "phone",
      type: "phone",
      name: "Phone Call",
      description: "Voice consultation over phone",
      icon: Phone,
      duration: "25 min"
    }
  ];

  const handleBooking = async () => {
    if (!selectedDoctor || !selectedType || !selectedDate) return;
    
    setIsBooking(true);
    
    // Simulate booking process
    setTimeout(() => {
      setBookingSuccess(true);
      setIsBooking(false);
      console.log("Consultation booked:", {
        doctor: selectedDoctor,
        type: selectedType,
        date: selectedDate,
        reason
      });
    }, 2000);
  };

  if (bookingSuccess) {
    return (
      <div className="space-y-6">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-green-100 dark:bg-green-900 rounded-full">
              <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-4">Consultation Booked!</h1>
          <p className="text-lg text-muted-foreground">
            Your consultation has been successfully scheduled
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Booking Confirmation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={selectedDoctor?.avatar} />
                <AvatarFallback>
                  {selectedDoctor?.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-lg">{selectedDoctor?.name}</h3>
                <p className="text-muted-foreground">{selectedDoctor?.specialty}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <Label className="font-medium">Date & Time</Label>
                <p>{selectedDate && format(selectedDate, "PPP")} at 10:00 AM</p>
              </div>
              <div>
                <Label className="font-medium">Consultation Type</Label>
                <p className="flex items-center gap-1">
                  {selectedType && <selectedType.icon className="h-4 w-4" />}
                  {selectedType?.name}
                </p>
              </div>
              <div>
                <Label className="font-medium">Duration</Label>
                <p>{selectedType?.duration}</p>
              </div>
              <div>
                <Label className="font-medium">Cost</Label>
                <p>{selectedDoctor?.price}</p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground">
                You will receive a confirmation email with joining instructions 30 minutes before your appointment.
              </p>
            </div>

            <Button 
              onClick={() => setBookingSuccess(false)} 
              className="w-full"
              data-testid="button-book-another"
            >
              Book Another Consultation
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Doctor Consultation</h1>
        <p className="text-lg text-muted-foreground">
          Connect with qualified healthcare professionals 24/7
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Doctor Selection */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5" />
              Available Doctors
            </CardTitle>
            <CardDescription>
              Choose from our certified healthcare professionals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {doctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors hover-elevate ${
                    selectedDoctor?.id === doctor.id 
                      ? "border-primary bg-primary/5" 
                      : "border-border"
                  }`}
                  onClick={() => setSelectedDoctor(doctor)}
                  data-testid={`doctor-${doctor.id}`}
                >
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={doctor.avatar} />
                      <AvatarFallback>
                        {doctor.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{doctor.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {doctor.specialty}
                          </p>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span>{doctor.rating}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{doctor.experience}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-lg">{doctor.price}</div>
                          <Badge variant="secondary">Available</Badge>
                        </div>
                      </div>
                      
                      <div className="mt-3 flex flex-wrap gap-2">
                        {doctor.availability.map((time) => (
                          <Badge key={time} variant="outline" className="text-xs">
                            {time}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Booking Details */}
        <div className="space-y-6">
          {/* Consultation Type */}
          <Card>
            <CardHeader>
              <CardTitle>Consultation Type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {consultationTypes.map((type) => (
                <div
                  key={type.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors hover-elevate ${
                    selectedType?.id === type.id 
                      ? "border-primary bg-primary/5" 
                      : "border-border"
                  }`}
                  onClick={() => setSelectedType(type)}
                  data-testid={`consultation-${type.id}`}
                >
                  <div className="flex items-center gap-3">
                    <type.icon className="h-5 w-5" />
                    <div className="flex-1">
                      <h4 className="font-medium">{type.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {type.description}
                      </p>
                    </div>
                    <span className="text-xs bg-muted px-2 py-1 rounded">
                      {type.duration}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Date Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                Select Date
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date()}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          {/* Reason */}
          <Card>
            <CardHeader>
              <CardTitle>Reason for Consultation</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Briefly describe your symptoms or reason for consultation..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={4}
                data-testid="textarea-reason"
              />
            </CardContent>
          </Card>

          {/* Book Button */}
          <Button
            onClick={handleBooking}
            disabled={!selectedDoctor || !selectedType || !selectedDate || isBooking}
            className="w-full"
            size="lg"
            data-testid="button-book-consultation"
          >
            {isBooking ? (
              <>
                <Clock className="w-4 h-4 mr-2 animate-spin" />
                Booking...
              </>
            ) : (
              <>
                <MessageCircle className="w-4 h-4 mr-2" />
                Book Consultation
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}