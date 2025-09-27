import { AuthForm } from '../AuthForm';

export default function AuthFormExample() {
  const handleSubmit = (data: any) => {
    console.log('Auth form submitted:', data);
  };

  return <AuthForm onSubmit={handleSubmit} />;
}