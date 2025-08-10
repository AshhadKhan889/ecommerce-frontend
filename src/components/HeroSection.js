import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function HeroSection() {
  return (
    <Box sx={{ textAlign: 'center', py: 10, backgroundColor: '#f5f5f5' }}>
      <Typography variant="h3" gutterBottom>
        Latest trending Electronic Items
      </Typography>
      <Button variant="contained" color="primary">Learn More</Button>
    </Box>
  );
}
