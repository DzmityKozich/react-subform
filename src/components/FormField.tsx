import React from 'react';

type Props = React.ComponentPropsWithoutRef<'input'> & {
  label: string;
  errors?: Array<{ message: string | undefined } | undefined>;
};

export const FormField: React.FC<Props> = ({ label, errors, ...props }) => {
  return (
    <div className="form-control">
      <label>{label}</label>
      <input {...props} />
      {errors && errors.length > 0 && (
        <ul className="error-list">
          {errors.map((error, index) => (
            <React.Fragment key={index}>{error && error.message && <li>{error.message}</li>}</React.Fragment>
          ))}
        </ul>
      )}
    </div>
  );
};
