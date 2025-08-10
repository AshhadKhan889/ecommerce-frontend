import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Grid, Card, CardMedia, CardContent, Button } from '@mui/material';

export default function RecommendedItems({ products }) {
  const navigate = useNavigate();
  return (
    <Box sx={{ px: 4, py: 6 }}>
      <Typography variant="h4" gutterBottom align="center">
        Recommended Items
      </Typography>
      <Grid container spacing={4}>
        {products.map((item, index) => (
          <Grid item xs={12} sm={4} key={index}>
            <Card>
              <CardMedia
                component="img"
                height="200"
                image={item.image}
                alt={item.name}
              />
              <CardContent>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Rs. {item.price}
                </Typography>
                <Button 
                variant="outlined" 
                fullWidth 
                sx={{ mt: 2 }}
                onClick={() => navigate(`/products/${item._id}`)}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
