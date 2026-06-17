// src/components/dashboard/DashboardLayout.tsx
import { useState } from 'react';
import { Box } from '@mui/material';
import Sidebar from './Sidebar';
import AppHeader from './AppHeader';
import StatsGrid from './StatsGrid';

const DRAWER_WIDTH = 240;

export default function DashboardLayout({ children, todos, onProfileClick }: any) {
  const [mobileOpen, setMobileOpen] = useState(false); // [cite: 54]


  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen); // [cite: 56]
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerToggle} />
      
      <Box component="main" sx={{ 
        flexGrow: 1, 
        p: 3, 
        width: { md: `calc(100% - ${DRAWER_WIDTH}px)` } // Odjęcie szerokości sidebaru na desktopie
      }}>
        {/* Przekazujemy funkcję otwierania do headera */}
        <AppHeader onMenuClick={handleDrawerToggle} onProfileClick={onProfileClick} />
        
        <StatsGrid todos={todos} />

        <Box sx={{ mt: 4 }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}