import { useState } from "react";

export default function CartPage({ cart, setCart, user, setPage, addOrder }) {
  const total = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const [checking, setChecking] = useState(false);
  const [done, setDone] = useState(false);

  const update = (id, delta) => setCart(p => p.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0));
  const remove = id => setCart(p => p.filter(i => i.id !== id));

  const checkout = () => {
    if (!user) { setPage("auth"); return; }
    setChecking(true);
    setTimeout(() => {
      addOrder({
        id: "ORD-" + Date.now(),
        items: [...cart],
        total,
        date: new Date().toLocaleDateString(),
        status: "placed",
        eta: new Date(Date.now() + 5 * 24 * 3600 * 1000).toLocaleDateString()
      });
      setCart([]); setChecking(false); setDone(true);
    }, 1200);
  };

  if (done) return (
    <div className="page" style={{ textAlign: "center", paddingTop: "3rem" }}>
      <div style={{ fontSize: 52, marginBottom: "1rem" }}>🎉</div>
      <h2 style={{ fontSize: 22, fontWeight: 500, marginBottom: 8 }}>Order placed!</h2>
      <p style={{ color: "#666", marginBottom: "1.5rem" }}>Your order has been received and is being processed.</p>
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button className="btn btn-primary" onClick={() => { setDone(false); setPage("orders"); }}>Track Order</button>
        <button className="btn" onClick={() => { setDone(false); setPage("home"); }}>Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div className="page">
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: "1.5rem" }}>Your Cart</h2>
      {cart.length === 0
        ? <div className="empty">
            <div className="empty-icon">🛒</div>
            <p>Your cart is empty.</p>
            <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => setPage("home")}>Browse Products</button>
          </div>
        : <div className="sidebar">
            <div className="sidebar-main">
              {cart.map(item => (
                <div key={item.id} className="card" style={{ marginBottom: 8, display: "flex", gap: 12, alignItems: "center" }}>
                  <span style={{ fontSize: 32 }}>{item.emoji}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 500, fontSize: 14 }}>{item.name}</p>
                    <p style={{ color: "#666", fontSize: 13 }}>₹{item.price.toLocaleString()} each</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button className="btn" style={{ padding: "2px 10px", fontSize: 16 }} onClick={() => update(item.id, -1)}>−</button>
                    <span style={{ fontWeight: 500, fontSize: 14, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                    <button className="btn" style={{ padding: "2px 10px", fontSize: 16 }} onClick={() => update(item.id, 1)}>+</button>
                  </div>
                  <p style={{ fontWeight: 500, color: "#1D9E75", minWidth: 80, textAlign: "right" }}>₹{(item.price * item.qty).toLocaleString()}</p>
                  <button className="btn btn-danger" style={{ padding: "4px 8px", fontSize: 12 }} onClick={() => remove(item.id)}>Remove</button>
                </div>
              ))}
            </div>
            <div className="sidebar-aside">
              <div className="card">
                <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 12 }}>Order Summary</h3>
                {cart.map(i => (
                  <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                    <span style={{ color: "#666" }}>{i.name} ×{i.qty}</span>
                    <span>₹{(i.price * i.qty).toLocaleString()}</span>
                  </div>
                ))}
                <div style={{ borderTop: "0.5px solid #ddd", paddingTop: 10, marginTop: 8, display: "flex", justifyContent: "space-between", fontWeight: 500 }}>
                  <span>Total</span><span style={{ color: "#1D9E75" }}>₹{total.toLocaleString()}</span>
                </div>
                <button className="btn btn-primary" style={{ width: "100%", marginTop: 14 }} onClick={checkout} disabled={checking}>
                  {checking && <span className="spinner" />}Checkout
                </button>
                {!user && <p style={{ fontSize: 12, color: "#666", marginTop: 8, textAlign: "center" }}>You'll be asked to sign in</p>}
              </div>
            </div>
          </div>
      }
    </div>
  );
}