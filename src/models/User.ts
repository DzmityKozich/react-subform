import * as z from 'zod';
import { addressSchema } from './Address';

export const userSchema = z.object({
  email: z.email(),
  firstName: z.string().min(2).max(100),
  lastName: z.string().min(2).max(100),
  age: z.number().int().min(1),
  address: addressSchema,
});

export type User = z.infer<typeof userSchema>;
