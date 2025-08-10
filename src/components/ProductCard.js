// src/components/ProductCard.js
import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const imageSrc = product.image;
  console.log("Rendering product:", product);

  return (
    <Card sx={{ maxWidth: 250, m: 2 }}>
      <CardMedia
        component="img"
        height="140"
        image={imageSrc}
        alt={product.name}
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          ${product.price}
        </Typography>
        <Button
          size="small"
          component={Link}
          to={`/products/${product._id || product.id}`}
          sx={{ mt: 1 }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
