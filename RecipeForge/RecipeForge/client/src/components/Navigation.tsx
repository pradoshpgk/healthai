import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { 
  Stethoscope, 
  Home, 
  FileText, 
  MessageCircle, 
  MapPin, 
  Pill,
  LogOut,
  Menu
} from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface NavigationProps {
  onLogout: () => void;
  userRole?: "patient" | "doctor";
}

export function Navigation({ onLogout, userRole = "patient" }: NavigationProps) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigationItems = [
    { href: "/", icon: Home, label: "Dashboard" },
    { href: "/analysis", icon: FileText, label: "Analysis" },
    { href: "/consultations", icon: MessageCircle, label: "Consultations" },
    { href: "/nearby", icon: MapPin, label: "Nearby" },
    { href: "/medications", icon: Pill, label: "Medications" },
  ];

  const NavItems = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navigationItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button
            variant={location === item.href ? "default" : "ghost"}
            className={mobile ? "w-full justify-start" : ""}
            data-testid={`nav-${item.label.toLowerCase()}`}
            onClick={() => mobile && setMobileOpen(false)}
          >
            <item.icon className="h-4 w-4" />
            {mobile && <span className="ml-2">{item.label}</span>}
            {!mobile && <span className="sr-only">{item.label}</span>}
          </Button>
        </Link>
      ))}
    </>
  );

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Stethoscope className="h-6 w-6 text-primary" />
            </div>
            <span className="font-bold text-xl">HealthAI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <NavItems />
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            
            <Button
              variant="ghost"
              onClick={onLogout}
              data-testid="button-logout"
              className="hidden md:flex"
            >
              <LogOut className="h-4 w-4" />
              <span className="sr-only">Logout</span>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex flex-col h-full">
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Stethoscope className="h-6 w-6 text-primary" />
                    </div>
                    <span className="font-bold text-xl">HealthAI</span>
                  </div>
                  
                  <div className="flex flex-col space-y-2 flex-1">
                    <NavItems mobile />
                    
                    <div className="mt-auto pt-4 border-t">
                      <Button
                        variant="ghost"
                        onClick={() => {
                          onLogout();
                          setMobileOpen(false);
                        }}
                        className="w-full justify-start"
                        data-testid="button-logout-mobile"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                      </Button>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}