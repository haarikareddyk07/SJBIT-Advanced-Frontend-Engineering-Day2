import React, { useState } from 'react';

const products = [
  { id: 1, name: 'Margherita Pizza', price: 120, emoji: '🍕' },
  { id: 2, name: 'Cheese Pizza', price: 180, emoji: '🍕' },
  { id: 3, name: 'Farmhouse Pizza', price: 200, emoji: '🍕' },
  { id: 4, name: 'Veg Burger', price: 80, emoji: '🍔' },
  { id: 5, name: 'French Fries', price: 60, emoji: '🍟' },
  { id: 6, name: 'Sandwich', price: 70, emoji: '🥪' },
  { id: 7, name: 'Cold Coffee', price: 50, emoji: '🥤' },
  { id: 8, name: 'Veg Biryani', price: 100, emoji: '🍛' }
];

// Reusable Component
const ProductCard = ({ product, onAdd, children }: any) => (
  <div style={{ background: 'white', padding: 15, width: 170, borderRadius: 12, textAlign: 'center' }}>
    <h1>{product.emoji}</h1>
    <h3>{product.name}</h3>
    <h3>₹{product.price}</h3>
    {children}
    <button onClick={() => onAdd(product.id)}>+ Add</button>
  </div>
);

export const Mod01_StudentWorkspace: React.FC = () => {
  const [cart, setCart] = useState<any>({});

  const addItem = (id: number) =>
    setCart({ ...cart, [id]: (cart[id] || 0) + 1 });

  const changeQty = (id: number, value: number) => {
    const updated = { ...cart };
    updated[id] = (updated[id] || 0) + value;
    if (updated[id] <= 0) delete updated[id];
    setCart(updated);
  };

  const total = products.reduce(
    (sum, p) => sum + p.price * (cart[p.id] || 0), 0
  );

  return (
    <div style={{ padding: 25, background: '#fff3e0', minHeight: '100vh', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center', color: '#d35400' }}>🍕 Campus Food Corner</h1>
      <p style={{ textAlign: 'center' }}>Delicious Food at Student Prices!</p>

      <h2>Our Menu</h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 15, justifyContent: 'center' }}>
        {products.map(p => (
          <ProductCard key={p.id} product={p} onAdd={addItem}>
            <p style={{ color: 'green' }}>Available Today</p>
          </ProductCard>
        ))}
      </div>

      <div style={{ background: 'white', padding: 20, marginTop: 25, borderRadius: 12 }}>
        <h2>🛒 Your Cart</h2>

        {products.filter(p => cart[p.id] > 0).map(p => (
          <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', margin: 12 }}>
            <span>{p.name} - ₹{p.price}</span>
            <span>
              <button onClick={() => changeQty(p.id, -1)}>-</button>
              {' '}{cart[p.id]}{' '}
              <button onClick={() => changeQty(p.id, 1)}>+</button>
            </span>
            <b>₹{p.price * cart[p.id]}</b>
          </div>
        ))}

        {total === 0 && <p>Your cart is empty!</p>}

        <hr />
        <h3>Total: ₹{total}</h3>
        <h3 style={{ color: 'green' }}>Student Discount (10%): -₹{(total * 0.1).toFixed(2)}</h3>
        <h2>Final Amount: ₹{(total * 0.9).toFixed(2)}</h2>
      </div>
    </div>
  );
};