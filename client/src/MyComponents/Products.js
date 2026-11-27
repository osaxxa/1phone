import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:3003/products');
        setProducts(response.data);
        setFilteredProducts(response.data); // Initially display all products
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (pcode) => {
    try {
      const response = await axios.delete(`http://localhost:3003/product/${pcode}`);
      setSuccessMessage(response.data.message);

      const updatedProducts = products.filter((product) => product.pcode !== pcode);
      setProducts(updatedProducts);
      setFilteredProducts(updatedProducts); // Update filtered list
    } catch (err) {
      console.error('Error deleting product:', err);
      setError('Failed to delete the product. Please try again later.');
    }
  };

  const handleUpdate = (product) => {
    navigate('/product/update', { state: { product } });
  };

  const handleSearch = () => {
    if (!searchTerm) {
      setFilteredProducts(products); // Show all products if search is empty
    } else {
      const lowerCaseTerm = searchTerm.toLowerCase();
      const filtered = products.filter(
        (product) =>
          product.pname.toLowerCase().includes(lowerCaseTerm) ||
          product.category.toLowerCase().includes(lowerCaseTerm) ||
          product.price.toString().includes(lowerCaseTerm)
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <div  style={{ backgroundColor: "#2C2E30", minHeight: "100vh" }}>
        <div className="container">
          <div className=" d-flex justify-content-between align-items-center mb-4 text-success">
            <h1>Products List</h1>
            <button className="btn btn-success" onClick={() => navigate('/products/add')}>Add New Product</button>
          </div>
          <div className=" mb-4 d-flex">
            <input
              type="text"
              className="form-control me-2"
              placeholder="Search by name, category, or price"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-success" onClick={handleSearch}>Search</button>
          </div>
          {error && <div className="alert alert-danger text-center">{error}</div>}
          {successMessage && <div className="alert alert-success text-center">{successMessage}</div>}
          <div className="row">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div className="col-md-4 mb-4" key={product.pcode}>
                  <div className="card h-100 bg-success text-white">
                    <img
                      src={product.imgUrl}
                      className="card-img-top"
                      alt={product.pname}
                      style={{ height: '200px', width: '100%',  }} // objectFit: 'contain' يسوي ابعاد الصوره الحقيقيه
                    />
                    <div className="card-body">
                      <h5 className="card-title">{product.pname}</h5>
                      <p className="card-text"><strong>Category:</strong> {product.category}</p>
                      <p className="card-text"><strong>Price:</strong> ${product.price}</p>
                    </div>
                    <div className="card-footer d-flex justify-content-between">
                      <button className="btn btn-danger" onClick={() => handleDelete(product.pcode)}>Delete</button>
                      <button className="btn btn-secondary" style={{ backgroundColor: "#2C2E30"}} onClick={() => handleUpdate(product)}>Update</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center text-danger">
                <p>No products found. Try adjusting your search!</p>
              </div>
            )}
          </div>
        </div>
    </div>
  );
};

export default Products;
