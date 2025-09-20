import { z } from 'zod';
import { addressSchema } from './Address';

export const ShippingSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phone: z.string().min(5, 'Phone must be at least 5 characters'),
  email: z.email(),
  deliveryInstructions: z.string().max(500, 'Delivery instructions must be at most 500 characters'),
  address: addressSchema,
});

export type Shipping = z.infer<typeof ShippingSchema>;
