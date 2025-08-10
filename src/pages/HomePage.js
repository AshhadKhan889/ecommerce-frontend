import React, { useEffect, useState } from "react";
import axios from 'axios';
import HeroSection from "../components/HeroSection";
import CategoryGrid from "../components/CategoryGrid";
import QuoteForm from "../components/QuoteForm";
import RecommendedItems from "../components/RecommendedItems";

function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/products')
      .then((res) => {
        const featured = res.data.slice(0, 6);
        setFeaturedProducts(featured);
      });
  }, []);

  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <QuoteForm />
      <RecommendedItems products={featuredProducts} />
    </>
  );
}

export default HomePage;
