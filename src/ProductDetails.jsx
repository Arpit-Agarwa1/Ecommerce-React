import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ProductDetail.css";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    fetchSingleProduct();
  }, [id]);

  async function fetchSingleProduct() {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products/" + id
      );

      setProduct(response.data);
    } catch (error) {
      console.log(error);
    }
  }
  console.log(id);
  return (
    <div className="product-page">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-details">
        <h2>{product.title}</h2>
        <div className="category">Category: {product.category}</div>
        <div className="price">$ {product.price}</div>
        <p>{product.description}</p>

        {product.rating && (
          <div className="rating">
            ⭐ <span>{product.rating.rate}</span>| {product.rating.count}{" "}
            reviews
          </div>
        )}

        <div className="single-add-btn">
          <button>
            <a href="#">Add to Cart</a>
          </button>
        </div>

        <div className="extra-info">
          <p>
            <i>🚚</i> Free Delivery Available
          </p>
          <p>
            <i>💳</i> Cash on Delivery Available
          </p>
          <p>
            <i>🔄</i> Easy 7-day Replacement
          </p>
        </div>
      </div>
    </div>
  );
}
