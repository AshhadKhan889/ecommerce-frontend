import React from 'react';
import { Grid, Card, CardMedia, CardContent, Typography } from '@mui/material';

const categories = [
  {
    title: "New Trending",
    image: "/assets/trending.png",
  },
  {
    title: "Gaming Accessories",
    image: "/assets/gaming.jpg",
  },
  {
    title: "Explore New Gadgets",
    image: "/assets/gadgets.jpg",
  },
];

export default function CategoryGrid() {
  return (
    <Grid container spacing={4} sx={{ px: 4, py: 6 }}>
      {categories.map((cat, index) => (
        <Grid item xs={12} sm={4} key={index}>
          <Card sx={{ height: '100%' }}>
            <CardMedia
              component="img"
              height="200"
              image={cat.image}
              alt={cat.title}
            />
            <CardContent>
              <Typography variant="h6" align="center">{cat.title}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
