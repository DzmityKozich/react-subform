import * as z from 'zod';

export const addressSchema = z.object({
  street: z.string().min(5).max(200),
  city: z.string().min(2).max(100),
  postalCode: z.string().min(4).max(20),
});

export type Address = z.infer<typeof addressSchema>;
