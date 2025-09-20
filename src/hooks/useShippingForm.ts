import { useForm } from '@tanstack/react-form';
import { ShippingSchema, type Shipping } from '../models';

type Props = {
  onSubmit: (value: Shipping) => void;
};

const defaultValues: Shipping = {
  fullName: '',
  phone: '',
  email: '',
  deliveryInstructions: '',
  address: {
    street: '',
    city: '',
    postalCode: '',
    // country: '',
  },
};

export const useShippingForm = ({ onSubmit }: Props) => {
  const form = useForm({
    defaultValues,
    onSubmit: ({ value }) => {
      onSubmit(value);
    },
    validators: {
      onSubmit: ShippingSchema,
    },
  });

  return form;
};
