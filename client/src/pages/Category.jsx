import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Category() {

  const { category } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch(`http://localhost:5000/api/products/category/${category.toLowerCase()}`)
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setProducts(data);
      });

  }, [category]);

  return (
    <div style={{padding:"40px"}}>

      <h1 style={{textAlign:"center"}}>
        {category.toUpperCase()} COLLECTION
      </h1>

      <div style={{
        display:"flex",
        flexWrap:"wrap",
        gap:"20px",
        justifyContent:"center",
        marginTop:"40px"
      }}>

        {products.length === 0 ? (
          <p>No products found</p>
        ) : (
          products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))
        )}

      </div>

    </div>
  );
}

export default Category;