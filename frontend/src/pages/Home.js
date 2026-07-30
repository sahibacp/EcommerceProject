import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../CartContext";

function Home() {
  const [products, setProducts] = useState([]);
  const { cart, addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "User";

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/products/")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">SHOP HUB</div>
        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/cart">Cart <span className="cart-badge">{cart.length}</span></Link>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <section className="hero">
        <h1>Welcome, {username}</h1>
        <p>Discover amazing products at unbeatable prices.</p>
      </section>

      <div className="container">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.name} className="product-image" />
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <h3>₹ {product.price}</h3>
            <p>Stock: {product.stock}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <footer style={{background:"#000",color:"#fff",textAlign:"center",padding:"20px",marginTop:"40px"}}>
        © 2026 SHOP HUB | All Rights Reserved
      </footer>
    </>
  );
}

export default Home;

