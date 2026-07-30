import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
  } = useContext(CartContext);

  return (
    <>
      <nav className="navbar">
        <div className="logo">SHOP HUB</div>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/cart">Cart</Link>
        </div>
      </nav>

      <div className="container">
        <h1 style={{ width: "100%", textAlign: "center" }}>
          Your Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <h3 style={{ width: "100%", textAlign: "center" }}>
            Your cart is empty.
          </h3>
        ) : (
          <>
            {cart.map((item) => (
              <div className="card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="product-image"
                />

                <h2>{item.name}</h2>

                <h3>₹ {item.price}</h3>

                <p>Quantity: {item.quantity}</p>

                <button onClick={() => increaseQuantity(item.id)}>
                  +
                </button>

                <button onClick={() => decreaseQuantity(item.id)}>
                  -
                </button>

                <button onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            ))}

            <div
              style={{
                width: "100%",
                textAlign: "center",
                marginTop: "30px",
              }}
            >
              <h2>Total : ₹ {cartTotal}</h2>

              <Link to="/checkout">
                <button
                  style={{
                    width: "250px",
                    marginTop: "20px",
                  }}
                >
                  Proceed to Checkout
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;