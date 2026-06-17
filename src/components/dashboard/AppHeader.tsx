import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu'; // Standardowa ikona hamburgera
import SettingsIcon from '@mui/icons-material/Settings';
import TaskIcon from '@mui/icons-material/Task';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

interface AppHeaderProps {
  onMenuClick: () => void;
  onProfileClick: () => void; // Nowy prop
}

export default function AppHeader({ onMenuClick, onProfileClick }: AppHeaderProps) {
  return (
    <Box 
      sx={{ 
        bgcolor: 'background.paper', 
        mb: 3, 
        borderRadius: 2, 
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)' 
      }}
    >
      <Toolbar>
        {/* Przycisk hamburgera - widoczny TYLKO poniżej breakpointu 'md' */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={onMenuClick}
          sx={{ 
            mr: 2, 
            display: { xs: 'inline-flex', md: 'none' } 
          }}
        >
          <MenuIcon />
        </IconButton>

        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            flexGrow: 1, 
            fontWeight: 700,
            fontSize: 'clamp(1.1rem, 2vw, 1.25rem)' // Płynna czcionka zgodnie z Lab 6
          }}
        >
          Todo App
        </Typography>

        {/* Sekcja ikon po prawej stronie */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          {/* Ikona ustawień ukryta na bardzo małych ekranach (xs) */}
          <IconButton 
            size="large" 
            aria-label="settings" 
            sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
          >
            <SettingsIcon />
          </IconButton>

          <IconButton size="large" aria-label="todos">
            <TaskIcon />
          </IconButton>

          <IconButton size="large" aria-label="profile" onClick={onProfileClick}>
  <AccountCircleIcon />
</IconButton>
        </Box>
      </Toolbar>
    </Box>
  );
}