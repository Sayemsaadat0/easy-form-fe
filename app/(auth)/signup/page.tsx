import type { Metadata } from 'next';
import SignupForm from '../_components/SignupForm';

export const metadata: Metadata = {
  title: 'Sign up | Easy Form',
  description: 'Create a free Easy Form account.',
};

export default function SignupPage() {
  return <SignupForm />;
}
