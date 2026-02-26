import React from "react";

function ProductCard({ product }) {

  if (!product) return null;

  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "10px",
      width: "220px",
      background: "white"
    }}>

      <img src={product.image} alt="" style={{ height: "150px", width: "100%", objectFit: "contain" }} />

      <h4 style={{ fontSize: "14px" }}>
        {product.title}
      </h4>

      <h3 style={{ color: "green" }}>
        ₹ {product.price}
      </h3>

      <p> {product.rating.rate}</p>

    </div>
  );
}

export default ProductCard;
