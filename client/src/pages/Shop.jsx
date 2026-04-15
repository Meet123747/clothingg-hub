import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Shop() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{padding:"40px"}}>

      <h1 style={{textAlign:"center"}}>Shop Products</h1>

      <div style={{
        display:"flex",
        flexWrap:"wrap",
        gap:"20px",
        justifyContent:"center",
        marginTop:"40px"
      }}>

        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}

      </div>

    </div>
  );
}

export default Shop;