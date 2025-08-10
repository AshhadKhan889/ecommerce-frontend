const handleSearch = (query) => {
  axios.get(`http://localhost:5000/search?q=${query}`)
    .then(res => setProducts(res.data));
};
