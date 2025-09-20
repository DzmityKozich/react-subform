import { useUserForm } from '../hooks/useUserForm';
import { AddressForm } from './AddressForm';
import { FormField } from './FormField';

export const UserForm: React.FC = () => {
  const userForm = useUserForm({
    onSubmit: (data) => {
      console.log(data);
    },
  });

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        userForm.handleSubmit();
      }}
    >
      <h1>User Form</h1>
      <userForm.Field name="firstName">
        {(field) => (
          <div className="form-control">
            <FormField
              label="First Name"
              type="text"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              errors={field.state.meta.errors}
            />
          </div>
        )}
      </userForm.Field>

      <userForm.Field name="lastName">
        {(field) => (
          <div className="form-control">
            <FormField
              label="Last Name"
              type="text"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              errors={field.state.meta.errors}
            />
          </div>
        )}
      </userForm.Field>

      <userForm.Field name="email">
        {(field) => (
          <div className="form-control">
            <FormField
              label="Email"
              type="email"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              errors={field.state.meta.errors}
            />
          </div>
        )}
      </userForm.Field>

      <userForm.Field name="age">
        {(field) => (
          <div className="form-control">
            <FormField
              label="Age"
              type="number"
              value={field.state.value}
              onChange={(e) => field.handleChange(+e.target.value)}
              errors={field.state.meta.errors}
            />
          </div>
        )}
      </userForm.Field>

      <fieldset className="fieldset">
        <legend>Address</legend>

        <AddressForm form={userForm} path="address" />
      </fieldset>

      <button type="submit">Submit</button>
    </form>
  );
};
