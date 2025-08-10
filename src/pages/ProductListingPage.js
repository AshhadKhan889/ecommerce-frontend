// src/pages/ProductListingPage.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Grid, Typography, Card, CardMedia, CardContent, Button, Pagination, Stack } from '@mui/material';
import axios from 'axios';

function ProductListingPage() {
  const [products, setProducts] = useState([]); // used for client-side fallback
  const [docs, setDocs] = useState([]); // current page docs
  const [page, setPage] = useState(1);
  const [limit] = useState(6); // items per page
  const [totalPages, setTotalPages] = useState(1);
  const [useServerPagination, setUseServerPagination] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPage = async () => {
      try {
        // Try server-side pagination endpoint
        const res = await axios.get(`http://localhost:5000/products?page=${page}&limit=${limit}`);
        // Expecting API to return: { docs: [...], totalDocs, totalPages, page }
        if (res.data && Array.isArray(res.data.docs)) {
          setDocs(res.data.docs);
          setTotalPages(res.data.totalPages || 1);
          setUseServerPagination(true);
          return;
        }
      } catch (err) {
        console.warn("Server pagination failed, falling back to client-side. Err:", err.message);
        setUseServerPagination(false);
      }

      // Fallback: fetch all products and paginate on client
      const resAll = await axios.get('http://localhost:5000/products');
      setProducts(resAll.data || []);
      const start = (page - 1) * limit;
      setDocs((resAll.data || []).slice(start, start + limit));
      setTotalPages(Math.max(1, Math.ceil((resAll.data || []).length / limit)));
    };

    fetchPage();
  }, [page, limit]);

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box sx={{ px: 4, py: 6 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h4">All Products</Typography>
        <Button variant="contained" onClick={() => navigate('/add-product')}>Add Product</Button>
      </Stack>

      <Grid container spacing={4}>
        {docs.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item._id}>
            <Card>
              <CardMedia component="img" height="200" image={item.image || '/placeholder.png'} alt={item.name} />
              <CardContent>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2" color="text.secondary">Rs. {item.price}</Typography>
                <Button variant="outlined" fullWidth sx={{ mt: 2 }} onClick={() => navigate(`/products/${item._id}`)}>View Details</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Stack alignItems="center" sx={{ mt: 4 }}>
        <Pagination count={totalPages} page={page} onChange={handlePageChange} color="primary" />
        {!useServerPagination && <Typography variant="caption" sx={{ mt: 1 }}>Showing client-side pagination (server pagination unavailable).</Typography>}
      </Stack>
    </Box>
  );
}

export default ProductListingPage;
