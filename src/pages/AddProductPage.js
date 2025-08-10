// src/pages/AddProductPage.jsx
import React, { useState } from "react";
import { Box, Container, TextField, Button, Typography, Paper } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddProductPage() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
    category: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // inside handleSubmit in AddProductPage.jsx
const handleSubmit = async (e) => {
    const role = localStorage.getItem('role');
    if (role !== 'employee') { setError('Only employees can add products'); return; }

    e.preventDefault();
    try {
      const token = localStorage.getItem("token"); // Must be set at login
      await axios.post(
        "http://localhost:5000/products/add",
        {
          name: form.name,
          price: Number(form.price),
          category: form.category,
          image: form.image,
          description: form.description,
          stock: Number(form.stock)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      navigate("/products");
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };


  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Add New Product</Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField fullWidth label="Name" name="name" value={form.name} onChange={handleChange} margin="normal" />
          <TextField fullWidth label="Price (PKR)" name="price" value={form.price} onChange={handleChange} margin="normal" />
          <TextField fullWidth label="Image URL" name="image" value={form.image} onChange={handleChange} margin="normal" />
          <TextField fullWidth label="Category" name="category" value={form.category} onChange={handleChange} margin="normal" />
          <TextField fullWidth label="Description" name="description" value={form.description} onChange={handleChange} margin="normal" multiline rows={3} />
          {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }} disabled={loading}>
            {loading ? "Saving..." : "Add Product"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default AddProductPage;
