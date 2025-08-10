import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // used for the "Go Back" button
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/product/${id}`)
        .then(res => {
          setProduct(res.data);
        })
        .catch(err => {
          console.error("Error fetching product:", err);
        });
    }
  }, [id]);

  if (!product) return <p style={{ textAlign: 'center' }}>Loading product details...</p>;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem',
      maxWidth: '600px',
      margin: '0 auto',
      border: '1px solid #ddd',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    }}>
      <h2>{product.name}</h2>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: '250px', height: 'auto', marginBottom: '1rem', borderRadius: '10px' }}
      />
      <p style={{ margin: '1rem 0' }}>{product.description}</p>
      <p style={{ fontWeight: 'bold' }}>Price: ${product.price}</p>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginTop: '1rem',
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        Go Back
      </button>
    </div>
  );
};

export default ProductDetailsPage;
