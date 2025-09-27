import { Navigation } from '../Navigation';

export default function NavigationExample() {
  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <div>
      <Navigation onLogout={handleLogout} userRole="patient" />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Navigation Example</h2>
        <p className="text-muted-foreground">
          This is how the navigation looks when integrated into the app
        </p>
      </div>
    </div>
  );
}