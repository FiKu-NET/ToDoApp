import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField, Button, Box, Typography } from '@mui/material';
import { step1Schema } from '../schemas/schema'; // upewnij się, że ścieżka jest poprawna
import type { Step1Data } from '../schemas/schema';

export default function Step1({ onComplete, defaultValues }: any) {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues,
    mode: 'onBlur'
  });

  const passwordValue = watch('password', '');

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return '';
    const hasUpper = /[A-Z]/.test(pwd);
    const hasNum = /[0-9]/.test(pwd);
    const hasSpecial = /[^A-Za-z0-9]/.test(pwd);
    
    if (pwd.length >= 10 && hasUpper && hasNum && hasSpecial) return 'silne';
    if (pwd.length >= 8 && (hasUpper || hasNum)) return 'średnie';
    return 'słabe';
  };

  const strength = getPasswordStrength(passwordValue);

  return (
    <Box component="form" onSubmit={handleSubmit(onComplete)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField 
        label="Imię *" 
        {...register('firstName')} 
        error={!!errors.firstName} 
        helperText={errors.firstName?.message} 
        slotProps={{ htmlInput: { "aria-required": "true" } }}
      />
      <TextField 
        label="Nazwisko *" 
        {...register('lastName')} 
        error={!!errors.lastName} 
        helperText={errors.lastName?.message} 
        slotProps={{ htmlInput: { "aria-required": "true" } }}
      />
      
      <TextField 
        label="E-mail *" 
        {...register('email')} 
        error={!!errors.email} 
        helperText={errors.email?.message} 
        slotProps={{ htmlInput: { "aria-invalid": !!errors.email } }}
      />

      <Box>
        <TextField 
          label="Hasło *" 
          type="password"
          fullWidth
          {...register('password')} 
          error={!!errors.password} 
          helperText={errors.password?.message}
          aria-describedby="pwd-hint"
        />
        <Typography id="pwd-hint" variant="caption" sx={{ mt: 0.5, display: 'block' }} aria-live="polite">
          Siła hasła: <strong style={{ color: strength === 'silne' ? 'green' : strength === 'średnie' ? 'orange' : 'red' }}>
            {strength || 'brak'}
          </strong>
        </Typography>
      </Box>

      <TextField 
        label="Powtórz hasło *" 
        type="password"
        {...register('confirmPassword')} 
        error={!!errors.confirmPassword} 
        helperText={errors.confirmPassword?.message} 
      />

      <Button 
        type="submit" 
        variant="contained" 
        size="large"
        sx={{ mt: 2 }}
      >
        Dalej
      </Button>
    </Box>
  );
}