import type { DeepKeys, FormState } from '@tanstack/react-form';
import type { LegalAny, xFormApi } from '../models/types';
import { useCallback } from 'react';

type Props<TData> = {
  form: xFormApi<TData>;
  path: DeepKeys<TData>;
};

export function useSubForm<TSubFormSchema, TData>({ form, path }: Props<TData>): xFormApi<TSubFormSchema> {
  const Field = useCallback(
    ({ name, children }: LegalAny) => {
      return <form.Field name={`${path}.${name}`}>{children}</form.Field>;
    },
    [form, path],
  );

  const Subscribe = useCallback(
    ({ selector, children }: LegalAny) => {
      const updatedSelector = (
        state: FormState<TData, LegalAny, LegalAny, LegalAny, LegalAny, LegalAny, LegalAny, LegalAny, LegalAny, LegalAny, LegalAny>,
      ) => selector({ ...state, values: (state.values as LegalAny)[path] } as TSubFormSchema);

      return <form.Subscribe selector={updatedSelector}>{children}</form.Subscribe>;
    },
    [form, path],
  );

  return { Field, Subscribe } as unknown as xFormApi<TSubFormSchema>;
}
