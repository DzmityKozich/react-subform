import { useShippingForm } from '../hooks';
import { AddressForm } from './AddressForm';
import { FormField } from './FormField';

export const ShippingForm: React.FC = () => {
  const shippingForm = useShippingForm({
    onSubmit: (data) => {
      console.log(data);
    },
  });

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        shippingForm.handleSubmit();
      }}
    >
      <h1>Shipping Form</h1>

      <shippingForm.Field name="fullName">
        {(field) => (
          <FormField
            label="Full Name"
            type="text"
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            errors={field.state.meta.errors}
          />
        )}
      </shippingForm.Field>

      <shippingForm.Field name="email">
        {(field) => (
          <FormField
            label="Email"
            type="email"
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            errors={field.state.meta.errors}
          />
        )}
      </shippingForm.Field>

      <shippingForm.Field name="phone">
        {(field) => (
          <FormField
            label="Phone"
            type="tel"
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            errors={field.state.meta.errors}
          />
        )}
      </shippingForm.Field>

      <fieldset className="fieldset">
        <legend>Address</legend>

        <AddressForm form={shippingForm} path="address" />
      </fieldset>

      <button type="submit">Submit</button>
    </form>
  );
};
