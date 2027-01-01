import { Controller, useForm } from 'react-hook-form';
import { Button, Input, Select } from '@monok-ui/sculpted-solid/react';

interface Values {
  email: string;
  team: string;
}

const teams = [
  { value: 'design', label: 'Design' },
  { value: 'sales', label: 'Sales' },
];

export default function FormHook() {
  const { control, formState, handleSubmit, register } = useForm<Values>({
    defaultValues: { email: '', team: '' },
  });

  return (
    <form style={{ display: 'grid', gap: 16 }} noValidate onSubmit={handleSubmit(() => {})}>
      <Input
        label="Email"
        type="email"
        error={formState.errors.email?.message}
        {...register('email', { required: 'Enter an email address' })}
      />
      <Controller
        name="team"
        control={control}
        rules={{ required: 'Choose a team' }}
        render={({ field, fieldState }) => (
          <Select
            ref={field.ref}
            label="Team"
            items={teams}
            value={field.value}
            onValueChange={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />
      <Button type="submit">Join</Button>
      <span role="status">{formState.isSubmitSuccessful ? 'Joined' : null}</span>
    </form>
  );
}
