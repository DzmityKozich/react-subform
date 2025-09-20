import type { DeepKeys } from '@tanstack/react-form';
import type { xFormApi } from '../models/types';
import { FormField } from './FormField';
import { useSubForm } from '../hooks';
import type { Address } from '../models';

type Props<TData> = {
  form: xFormApi<TData>;
  path: DeepKeys<TData>;
};

export function AddressForm<TData>({ form, path }: Props<TData>) {
  const subForm = useSubForm<Address, TData>({ form, path });

  return (
    <>
      <subForm.Subscribe selector={(state) => state.values}>
        {(values) => <pre style={{ textAlign: 'justify' }}>{JSON.stringify(values, null, 2)}</pre>}
      </subForm.Subscribe>
      <subForm.Field name="city">
        {(field) => (
          <div className="form-control">
            <FormField
              label="City"
              type="text"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              errors={field.state.meta.errors}
            />
          </div>
        )}
      </subForm.Field>
      <subForm.Field name="street">
        {(field) => (
          <div className="form-control">
            <FormField
              label="Street"
              type="text"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              errors={field.state.meta.errors}
            />
          </div>
        )}
      </subForm.Field>

      <subForm.Field name="postalCode">
        {(field) => (
          <div className="form-control">
            <FormField
              label="Postal Code"
              type="text"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              errors={field.state.meta.errors}
            />
          </div>
        )}
      </subForm.Field>
    </>
  );
}
