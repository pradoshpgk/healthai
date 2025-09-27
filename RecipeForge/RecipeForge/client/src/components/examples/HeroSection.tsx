import { HeroSection } from '../HeroSection';

export default function HeroSectionExample() {
  const handleNavigate = (path: string) => {
    console.log('Navigate to:', path);
  };

  return (
    <div className="p-6">
      <HeroSection onNavigate={handleNavigate} />
    </div>
  );
}