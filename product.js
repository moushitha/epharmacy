import React from "react";

const products = [
  
  { id: 4,name: 'Paracetamol 500mg', price: 500 },
  { id: 5,name: 'Ibuprofen 200mg'  , price: 250 },
  { name: 'Vitamin C 1000mg'       , price: 100 },
  { name: 'Aspirin 75mg'           , price: 400 },
  { name: 'Cetirizine 10mg'        , price: 60 },
  { name: 'Amoxicillin 250mg'      , price: 120 },
  { name: 'Loratadine 10mg'        , price: 80 },
  { name: 'Omeprazole 20mg'        , price: 90 },
  { name: 'Multivitamin Tablets'   , price: 150 },
  { name: 'Hand Sanitizer (100ml)' , price: 300 },
];

function Products() {
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart`);
  };

  return (
    <div>
      <h2>Available Medicines</h2>
      {products.map((p) => (
        <div key={p.id} className="card">
          <strong>{p.name}</strong> - ₹{p.price}{" "}
          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default Products;


