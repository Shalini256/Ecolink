import React from 'react';
import { CircularProgress, Box } from '@mui/material';

export default function App() {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
      <CircularProgress color="success" />
    </Box>
  );
}
