import React from 'react';
import Header from './Header';
import { Box } from '@mui/material';

export default function PageLayout({ children, onProfileClick }) {
  return (
    <>
      <Header onProfileClick={onProfileClick} />
      <Box
        component="main"
        sx={{
          width: '100vw',
          minHeight: '100vh',
          pt: { xs: '80px', sm: '90px' },
          pb: 4,
          px: 2,
          boxSizing: 'border-box',
          overflowX: 'hidden'
        }}
      >
        {children}
      </Box>
    </>
  );
} 