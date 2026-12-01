'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Field, Form, Formik, type FormikHelpers } from 'formik';
import { ROUTES } from '@/lib/site';
import { signupSchema, type SignupValues } from '@/lib/validation/auth';
import AuthHeading from './AuthHeading';
import FormField from './FormField';
import SubmitButton from './SubmitButton';

const INITIAL_VALUES: SignupValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: false,
};

export default function SignupForm() {
  const router = useRouter();

  async function handleSubmit(values: SignupValues, helpers: FormikHelpers<SignupValues>) {
    try {
      // TODO: replace with the real sign-up call (API route, server action or auth provider).
      await new Promise((resolve) => setTimeout(resolve, 600));
      router.push(ROUTES.dashboard);
    } catch {
      helpers.setStatus('We could not create your account. Please try again.');
      helpers.setSubmitting(false);
    }
  }

  return (
    <>
      <AuthHeading
        title="Create your account"
        description="Start building forms for free. No credit card required."
      />
      <Formik
        initialValues={INITIAL_VALUES}
        validationSchema={signupSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, status, errors, touched }) => (
          <Form noValidate className="flex flex-col gap-4" aria-label="Sign up">
            <FormField name="name" label="Full name" autoComplete="name" placeholder="Ava Reed" />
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
              autoComplete="new-password"
              placeholder="At least 8 characters"
            />
            <FormField
              name="confirmPassword"
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              placeholder="Repeat your password"
            />

            <div className="flex flex-col gap-1.5">
              <label className="flex items-start gap-3 text-sm">
                <Field
                  type="checkbox"
                  name="terms"
                  aria-invalid={touched.terms && Boolean(errors.terms)}
                  className="mt-0.5 size-5 shrink-0 accent-primary"
                />
                <span>I agree to the terms of service and privacy policy.</span>
              </label>
              {touched.terms && errors.terms && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.terms}
                </p>
              )}
            </div>

            {status && (
              <p role="alert" className="text-xs text-destructive">
                {status}
              </p>
            )}
            <SubmitButton loading={isSubmitting}>Create account</SubmitButton>
          </Form>
        )}
      </Formik>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link
          href={ROUTES.login}
          className="font-medium text-foreground underline underline-offset-4"
        >
          Log in
        </Link>
      </p>
    </>
  );
}
