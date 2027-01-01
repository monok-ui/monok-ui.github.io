import { Controller, useForm } from 'react-hook-form';
import { Text, View } from 'react-native';
import { Button, Input, Select, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

interface Values {
  email: string;
  team: string;
}

const teams = [
  { value: 'design', label: 'Design' },
  { value: 'sales', label: 'Sales' },
];

export default function Example() {
  const { tokens } = useMonokNative();
  const { control, formState, handleSubmit } = useForm<Values>({
    defaultValues: { email: '', team: '' },
  });

  return (
    <View style={{ gap: 16 }}>
      <Controller
        name="email"
        control={control}
        rules={{ required: 'Enter an email address' }}
        render={({ field, fieldState }) => (
          <Input
            label="Email"
            value={field.value}
            onValueChange={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            inputProps={{ ref: field.ref, keyboardType: 'email-address', autoCapitalize: 'none' }}
          />
        )}
      />
      <Controller
        name="team"
        control={control}
        rules={{ required: 'Choose a team' }}
        render={({ field, fieldState }) => (
          <Select
            label="Team"
            items={teams}
            value={field.value}
            onValueChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <Button onPress={handleSubmit(() => {})}>Join</Button>
      <Text aria-live="polite" style={{ color: tokens.colors.fgPrimary }}>
        {formState.isSubmitSuccessful ? 'Joined' : null}
      </Text>
    </View>
  );
}
