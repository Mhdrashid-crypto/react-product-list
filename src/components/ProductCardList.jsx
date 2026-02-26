import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function ProductCardList() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("https://fakestoreapi.com/products?limit=9")
      .then(res => res.json())
      .then(data => setProducts(data));}, []);

  return (

    <div style={{
      display:"flex",
      flexWrap:"wrap",
      gap:"20px",
      justifyContent:"center",
      padding:"20px",
      background:"#eee"
    }}>

      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}

    </div>

  );
}

export default ProductCardList;