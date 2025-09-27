import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthForm } from "@/components/AuthForm";
import { Navigation } from "@/components/Navigation";
import Home from "@/pages/Home";
import Analysis from "@/pages/Analysis";
import Validation from "@/pages/Validation";
import Consultations from "@/pages/Consultations";
import Nearby from "@/pages/Nearby";
import Medications from "@/pages/Medications";
import NotFound from "@/pages/not-found";

interface User {
  id: string;
  email: string;
  fullName: string;
  role: "patient" | "doctor";
}

function Router({ user, onLogout }: { user: User; onLogout: () => void }) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation onLogout={onLogout} userRole={user.role} />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/analysis" component={Analysis} />
        <Route path="/validation" component={Validation} />
        <Route path="/consultations" component={Consultations} />
        <Route path="/nearby" component={Nearby} />
        <Route path="/medications" component={Medications} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleAuth = (data: any) => {
    // todo: replace with real authentication
    const mockUser: User = {
      id: "1",
      email: data.email,
      fullName: data.fullName || "John Doe",
      role: data.role || "patient",
    };
    setUser(mockUser);
    console.log("User authenticated:", mockUser);
  };

  const handleLogout = () => {
    setUser(null);
    console.log("User logged out");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          {user ? (
            <Router user={user} onLogout={handleLogout} />
          ) : (
            <AuthForm onSubmit={handleAuth} />
          )}
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;