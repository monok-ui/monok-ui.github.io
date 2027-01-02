import { Controller, useForm } from 'react-hook-form';
import { Button, Input, Select } from '@monok-ui/cozy-island/react';

interface Values {
  email: string;
  team: string;
}

const teams = [
  { key: 'design', label: 'Design' },
  { key: 'sales', label: 'Sales' },
];

export default function FormHook() {
  const { control, formState, handleSubmit, register } = useForm<Values>({
    defaultValues: { email: '', team: '' },
  });

  return (
    <form style={{ display: 'grid', gap: 16 }} noValidate onSubmit={handleSubmit(() => {})}>
      <Input
        aria-label="Email"
        type="email"
        placeholder="Email"
        status={formState.errors.email ? 'error' : undefined}
        {...register('email', { required: 'Enter an email address' })}
      />
      <Controller
        name="team"
        control={control}
        rules={{ required: 'Choose a team' }}
        render={({ field, fieldState }) => (
          <div style={{ display: 'grid', gap: 6 }}>
            <Select
              aria-label="Team"
              options={teams}
              value={field.value}
              onChange={field.onChange}
            />
            {fieldState.error && <span role="alert">{fieldState.error.message}</span>}
          </div>
        )}
      />
      <Button type="primary" htmlType="submit">Join</Button>
      <span role="status">{formState.isSubmitSuccessful ? 'Joined' : null}</span>
    </form>
  );
}
