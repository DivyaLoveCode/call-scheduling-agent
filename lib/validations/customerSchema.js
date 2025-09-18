import { z } from 'zod';

export const customerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  contact: z
    .string()
    .min(10, 'Contact must be at least 10 digits')
    .regex(/^[0-9+\-() ]+$/, 'Invalid contact number'),
  email: z.string().email('Invalid email address'),
});
