import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../CartContext";

function Checkout() {
  const { cart, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      for (let item of cart) {
        await axios.post("http://127.0.0.1:8000/api/place-order/", {
          product: item.id,
          quantity: item.quantity,
          total_price: item.price * item.quantity,
        });
      }

      alert("Order Placed Successfully!");

      navigate("/home");

    } catch (error) {
      console.log(error);
      alert("Failed to place order!");
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">SHOP HUB</div>
      </nav>

      <div className="login-container">
        <div className="login-box">

          <h1>Checkout</h1>

          <hr />

          {cart.map((item) => (
            <div key={item.id} style={{ marginTop: "15px" }}>
              <h3>{item.name}</h3>

              <p>
                ₹ {item.price} × {item.quantity}
              </p>
            </div>
          ))}

          <hr />

          <h2>Total : ₹ {cartTotal}</h2>

          <button
            style={{ marginTop: "20px" }}
            onClick={placeOrder}
          >
            Place Order
          </button>

        </div>
      </div>
    </>
  );
}

export default Checkout;