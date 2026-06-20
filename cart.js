import React, { useState, useEffect } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(storedCart);
    console.log("Cart loaded from localStorage:", storedCart); // Log on load
  }, []);

  const saveCartToLocalStorage = (updatedCart) => {
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    console.log("Cart saved to localStorage:", updatedCart); // Log on save
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    saveCartToLocalStorage(updatedCart);
  };

  const updateQuantity = (index, amount) => {
    const updatedCart = cart.map((item, i) => {
      if (i === index) {
        const updatedItem = { ...item };
        updatedItem.quantity = (updatedItem.quantity || 0) + amount; // Ensure it's treated as a number
        if (updatedItem.quantity <= 0) {
          return null;
        }
        return updatedItem;
      }
      return item;
    }).filter(Boolean);

    setCart(updatedCart);
    saveCartToLocalStorage(updatedCart);
    console.log("Cart updated:", updatedCart); // Log on update
  };

  const getTotalPrice = () => {
    const total = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);
    console.log("Calculating total:", total); // Log total calculation
    return total.toFixed(2);
  };

  const handleBuyNow = () => {
    if (cart.length > 0) {
      // Implement your buy now logic here, e.g.,
      // - Redirect to a checkout page
      // - Initiate a payment process
      alert("Proceeding to checkout with items: " + cart.map(item => `${item.name} (${item.quantity})`).join(", "));
      // After successful checkout, you might want to clear the cart:
      // setCart([]);
      // localStorage.removeItem('cart');
    } else {
      alert("Your cart is empty. Please add items to buy.");
    }
  };

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p className="cart-empty">Cart is empty.</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="card">
              <strong>{item.name}</strong> - ₹{(item.price || 0).toFixed(2)} {item.quantity} {/* Ensure quantity is rendered */}
              <div>
                <button onClick={() => updateQuantity(index, 1)}>+</button>
                <span>{item.quantity}</span> {/* Display current quantity */}
                <button onClick={() => updateQuantity(index, -1)}>-</button>
              </div>
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}
          <div className="cart-total">
            <strong>Total: ₹{getTotalPrice()}</strong>
          </div>
          <button className="buy-now-btn" onClick={handleBuyNow}>Buy Now</button>
        </>
      )}
    </div>
  );
}

export default Cart;

