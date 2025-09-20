import { useForm } from '@tanstack/react-form';
import { type User, userSchema } from '../models';

type Props = {
  onSubmit: (data: User) => void;
};

const defaultValues: User = {
  address: {
    city: '',
    postalCode: '',
    street: '',
  },
  age: 0,
  email: '',
  firstName: '',
  lastName: '',
};

export const useUserForm = ({ onSubmit }: Props) => {
  const form = useForm({
    defaultValues,
    onSubmit: ({ value }) => {
      onSubmit(value);
    },
    validators: {
      onSubmit: userSchema,
    },
  });

  return form;
};
