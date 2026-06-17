import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, TextField, Checkbox, FormControlLabel, Typography, IconButton, Stack } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { step2Schema, Step2Data } from '../schemas/schema';

export default function Step2({ onComplete, onBack, defaultValues }: any) {
  const { register, control, handleSubmit, formState: { errors } } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      categories: defaultValues?.categories?.length ? defaultValues.categories : [{ name: '' }],
      notifications: defaultValues?.notifications || { email: false, push: false },
      newsletter: defaultValues?.newsletter || false
    },
    mode: 'onBlur'
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "categories" // TS już nie sypie błędem, bo 'categories' to tablica obiektów
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onComplete)} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="subtitle1" sx={{ mb: 1 }}>Interesujące Cię kategorie *</Typography>
        <Stack gap={2}>
          {fields.map((field, index) => (
            <Box key={field.id} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
              <TextField
                fullWidth
                label={`Kategoria ${index + 1}`}
                {...register(`categories.${index}.name` as const)} // Rejestracja pola .name
                error={!!errors.categories?.[index]?.name}
                helperText={errors.categories?.[index]?.name?.message}
                slotProps={{ htmlInput: { "aria-label": `Kategoria numer ${index + 1}` } }}
              />
              <IconButton onClick={() => remove(index)} disabled={fields.length <= 1} aria-label="Usuń">
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
        </Stack>
        <Button startIcon={<AddIcon />} onClick={() => append({ name: '' })} sx={{ mt: 1 }}>
          Dodaj kategorię
        </Button>
      </Box>

      <Box>
        <Typography variant="subtitle1">Powiadomienia </Typography>
        <Controller
          name="notifications.email"
          control={control}
          render={({ field }) => (
            <FormControlLabel control={<Checkbox {...field} checked={field.value} inputProps={{ 'aria-label': 'E-mail' }} />} label="E-mail" />
          )}
        />
        <Controller
          name="notifications.push"
          control={control}
          render={({ field }) => (
            <FormControlLabel control={<Checkbox {...field} checked={field.value} />} label="Push" />
          )}
        />
      </Box>

      <Stack direction="row" spacing={2}>
        <Button onClick={onBack} fullWidth variant="outlined">Wstecz</Button>
        <Button type="submit" variant="contained" fullWidth>Dalej</Button>
      </Stack>
    </Box>
  );
}