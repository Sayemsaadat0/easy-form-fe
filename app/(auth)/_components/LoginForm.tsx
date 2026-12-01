'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Form, Formik, type FormikHelpers } from 'formik';
import { ROUTES } from '@/lib/site';
import { loginSchema, type LoginValues } from '@/lib/validation/auth';
import AuthHeading from './AuthHeading';
import FormField from './FormField';
import SubmitButton from './SubmitButton';

const INITIAL_VALUES: LoginValues = { email: '', password: '' };

export default function LoginForm() {
  const router = useRouter();

  async function handleSubmit(values: LoginValues, helpers: FormikHelpers<LoginValues>) {
    try {
      // TODO: replace with the real sign-in call (API route, server action or auth provider).
      await new Promise((resolve) => setTimeout(resolve, 600));
      router.push(ROUTES.dashboard);
    } catch {
      helpers.setStatus('We could not sign you in. Check your details and try again.');
      helpers.setSubmitting(false);
    }
  }

  return (
    <>
      <AuthHeading title="Welcome back" description="Log in to build and manage your forms." />
      <Formik initialValues={INITIAL_VALUES} validationSchema={loginSchema} onSubmit={handleSubmit}>
        {({ isSubmitting, status }) => (
          <Form noValidate className="flex flex-col gap-4" aria-label="Log in">
            <FormField
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
            />
            <FormField
              name="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="Your password"
            />
            {status && (
              <p role="alert" className="text-xs text-destructive">
                {status}
              </p>
            )}
            <SubmitButton loading={isSubmitting}>Log in</SubmitButton>
          </Form>
        )}
      </Formik>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        New to Easy Form?{' '}
        <Link
          href={ROUTES.signup}
          className="font-medium text-foreground underline underline-offset-4"
        >
          Create an account
        </Link>
      </p>
    </>
  );
}
