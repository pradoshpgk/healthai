import { HeroSection } from "@/components/HeroSection";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  const handleNavigate = (path: string) => {
    setLocation(path);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <HeroSection onNavigate={handleNavigate} />
    </div>
  );
}