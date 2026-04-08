import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div className="container">
      <h2>🚁 Explore Drones</h2>

      <div className="grid">
        {products.map(product => (
          <div className="card" key={product.id}>
            <img src={product.image} height="150" alt="" />

            <h4>Drone Model {product.id}</h4>
            <p>Advanced aerial drone</p>
            <p>₹ {product.price}</p>

            <Link to={`/product/${product.id}`}>
              <button>View Drone</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
