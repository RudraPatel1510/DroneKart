import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, getTotal } = useContext(CartContext);

  return (
    <div className="container">
      <h2>🛒 Your Drone Cart</h2>

      {cart.map(item => (
        <div className="card" key={item.id}>
          <h4>Drone Model {item.id}</h4>
          <p>₹ {item.price}</p>

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹ {getTotal()}</h3>

      <Link to="/checkout">
        <button>Checkout</button>
      </Link>
    </div>
  );
};

export default Cart;
