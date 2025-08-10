import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Grid } from '@mui/material';

export default function QuoteForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, message })
      });

      if (res.ok) {
        alert("Quote submitted successfully!");
        setName('');
        setEmail('');
        setMessage('');
      } else {
        alert("Failed to submit quote.");
      }
    } catch (err) {
      console.error("Error submitting quote:", err);
      alert("Failed to submit quote.");
    }
  };

  return (
    <Box sx={{ px: 4, py: 6, backgroundColor: '#e3f2fd' }} component="form" onSubmit={handleSubmit}>
      <Typography variant="h4" align="center" gutterBottom>
        Get A Quote Now
      </Typography>
      <Grid container spacing={2} justifyContent="center">
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Name"
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Message"
            variant="outlined"
            multiline
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sx={{ textAlign: 'center' }}>
          <Button variant="contained" size="large" type="submit">Submit</Button>
        </Grid>
      </Grid>
    </Box>
  );
}
