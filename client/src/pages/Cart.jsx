import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const { cartItems, removeFromCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  return (
    <div style={{ padding: "40px" }}>

      <h1>My Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item._id} style={{ marginBottom: "20px" }}>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <button onClick={() => removeFromCart(item._id)}>
                Remove
              </button>
            </div>
          ))}

          <h2>Total: ₹{totalPrice}</h2>
        </>
      )}

    </div>
  );
}

export default Cart;