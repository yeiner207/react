
import { useState } from 'react'
import './App.css'
import { Card } from './components/Card'
import { useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    getProducts();
  }, []);
  const getProducts = async () => {
    const response = await fetch("http://localhost:3001/products");
    const data = await response.json();

    const products = data.products;
    setProducts(products);
    console.log(products);

  };
  return (
    <>
      <h1 className="title">Productos</h1>
      <div className="container">
        {products.map((product) => (
          <div key={product.id} className="card">
            <h2>{product.name}</h2>
            <p>{product.price}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
