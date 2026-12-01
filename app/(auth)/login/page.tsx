import type { Metadata } from 'next';
import LoginForm from '../_components/LoginForm';

export const metadata: Metadata = {
  title: 'Log in | Easy Form',
  description: 'Log in to build and manage your forms.',
};

export default function LoginPage() {
  return <LoginForm />;
}
