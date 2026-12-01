import * as Yup from 'yup';

const email = Yup.string()
  .trim()
  .max(254, 'Email is too long')
  .email('Enter a valid email address')
  .required('Email is required');

export const loginSchema = Yup.object({
  email,
  password: Yup.string().required('Password is required'),
});

export const signupSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name must be 60 characters or fewer')
    .required('Full name is required'),
  email,
  password: Yup.string()
    .min(8, 'Use at least 8 characters')
    .max(72, 'Use 72 characters or fewer')
    .matches(/[A-Za-z]/, 'Include at least one letter')
    .matches(/\d/, 'Include at least one number')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Confirm your password'),
  terms: Yup.boolean().oneOf([true], 'Accept the terms to continue').required(),
});

export type LoginValues = Yup.InferType<typeof loginSchema>;
export type SignupValues = Yup.InferType<typeof signupSchema>;
