import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  Box, Button, Checkbox, FormControlLabel, 
  Typography, List, ListItem, Stack, Divider 
} from '@mui/material';
import { step3Schema } from '../schemas/schema';

interface Step3Props {
  onComplete: (data: any) => Promise<void> | void;
  onBack: () => void;
  data: any; // Tutaj trafiają dane z poprzednich kroków
}

export default function Step3({ onComplete, onBack, data }: Step3Props) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(step3Schema)
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onComplete)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h6">Podsumowanie Twoich danych</Typography>
      
      <Box sx={{ bgcolor: '#f5f5f5', p: 2, borderRadius: 1 }}>
        <Typography variant="body2"><strong>Imię i nazwisko:</strong> {data.firstName} {data.lastName}</Typography>
        <Typography variant="body2"><strong>Email:</strong> {data.email}</Typography>
        
        <Divider sx={{ my: 1 }} />
        
        <Typography variant="subtitle2">Wybrane kategorie:</Typography>
        <List dense>
          {data.categories && data.categories.length > 0 ? (
            data.categories.map((cat: any, index: number) => (
              <ListItem key={index} sx={{ py: 0 }}>
                • {cat.name} 
              </ListItem>
            ))
          ) : (
            <Typography variant="caption">Brak wybranych kategorii</Typography>
          )}
        </List>

        <Divider sx={{ my: 1 }} />
        
        <Typography variant="body2">
          <strong>Newsletter:</strong> {data.newsletter ? 'Tak' : 'Nie'}
        </Typography>
        <Typography variant="body2">
          <strong>Powiadomienia:</strong> Email: {data.notifications?.email ? 'Tak' : 'Nie'}, Push: {data.notifications?.push ? 'Tak' : 'Nie'}
        </Typography>
      </Box>

      <Box>
        <FormControlLabel
          control={<Checkbox {...register('rodo')} />}
          label="Akceptuję regulamin i zgodę RODO *"
        />
        {errors.rodo && (
          <Typography color="error" variant="caption" sx={{ display: 'block' }}>
            {errors.rodo.message as string}
          </Typography>
        )}
      </Box>

      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Button onClick={onBack} variant="outlined" fullWidth disabled={isSubmitting}>
          Wstecz
        </Button>
        <Button 
          type="submit" 
          variant="contained" 
          fullWidth 
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Wysyłanie...' : 'Zarejestruj'}
        </Button>
      </Stack>
    </Box>
  );
}