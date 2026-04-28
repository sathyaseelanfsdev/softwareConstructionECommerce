import { useState } from "react";
import { STATUSES } from "../data/products";

export default function OrdersPage({ orders, user, setPage }) {
  const [selected, setSelected] = useState(null);

  if (!user) return (
    <div className="page" style={{ textAlign: "center", paddingTop: "3rem" }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>🔒</div>
      <p style={{ marginBottom: 12 }}>Sign in to view your orders</p>
      <button className="btn btn-primary" onClick={() => setPage("auth")}>Sign In</button>
    </div>
  );

  if (orders.length === 0) return (
    <div className="empty"><div className="empty-icon">📦</div><p>No orders yet.</p></div>
  );

  if (selected) {
    const o = orders.find(x => x.id === selected);
    const si = STATUSES.indexOf(o.status);
    return (
      <div className="page">
        <button className="btn" style={{ marginBottom: "1rem" }} onClick={() => setSelected(null)}>← Back to Orders</button>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h2 style={{ fontSize: 18, fontWeight: 500 }}>{o.id}</h2>
            <span className="badge badge-success">{o.status}</span>
          </div>
          <p style={{ fontSize: 13, color: "#666", marginBottom: "1rem" }}>Ordered: {o.date} · Est. delivery: {o.eta}</p>
          <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>Items</h3>
          {o.items.map(i => (
            <div key={i.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "0.5px solid #ddd", fontSize: 14 }}>
              <span>{i.emoji} {i.name} ×{i.qty}</span>
              <span style={{ color: "#1D9E75" }}>₹{(i.price * i.qty).toLocaleString()}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10, fontWeight: 500 }}>Total: ₹{o.total.toLocaleString()}</div>
          <h3 style={{ fontSize: 14, fontWeight: 500, margin: "1.5rem 0 8px" }}>Tracking</h3>
          {STATUSES.map((s, i) => (
            <div key={s} className="status-step">
              <div className={`status-dot ${i < si ? "dot-done" : i === si ? "dot-active" : "dot-pending"}`} />
              <span style={{ fontSize: 14, textTransform: "capitalize", fontWeight: i === si ? 500 : 400, color: i > si ? "#999" : "#1a1a18" }}>{s}</span>
              {i === si && <span className="badge badge-info" style={{ marginLeft: "auto" }}>Current</span>}
              {i < si && <span style={{ marginLeft: "auto", fontSize: 12, color: "#3B6D11" }}>✓</span>}
            </div>
          ))}
          <p style={{ fontSize: 12, color: "#666", marginTop: 8 }}>Status updates in real-time. Est. delivery: {o.eta}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: "1.5rem" }}>My Orders</h2>
      {orders.map(o => (
        <div key={o.id} className="card" style={{ marginBottom: 8, cursor: "pointer" }} onClick={() => setSelected(o.id)}>
          <div className="order-row" style={{ borderBottom: "none" }}>
            <div>
              <p style={{ fontWeight: 500, fontSize: 14 }}>{o.id}</p>
              <p style={{ fontSize: 12, color: "#666" }}>{o.date} · {o.items.length} item(s) · ₹{o.total.toLocaleString()}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className="badge badge-success" style={{ textTransform: "capitalize" }}>{o.status}</span>
              <span style={{ fontSize: 12, color: "#666" }}>View →</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}