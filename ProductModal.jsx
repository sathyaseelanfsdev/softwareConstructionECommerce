import { useState } from "react";
import Stars from "./Stars";

export default function ProductModal({ p, onAdd, onClose }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const add = () => {
    for (let i = 0; i < qty; i++) onAdd(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{ background: "#fff", borderRadius: 12, padding: "1.5rem", maxWidth: 480, width: "100%", border: "0.5px solid #ddd" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h2 style={{ fontSize: 18, fontWeight: 500 }}>{p.emoji} {p.name}</h2>
          <button className="btn" style={{ padding: "4px 10px" }} onClick={onClose}>✕</button>
        </div>
        <p style={{ fontSize: 14, color: "#666", marginBottom: "1rem" }}>{p.description}</p>
        <div style={{ display: "flex", gap: 12, marginBottom: "1rem" }}>
          <div className="metric"><p className="metric-lbl">Price</p><p className="metric-val" style={{ color: "#1D9E75" }}>₹{p.price.toLocaleString()}</p></div>
          <div className="metric"><p className="metric-lbl">Rating</p><p className="metric-val">{p.rating}</p></div>
          <div className="metric"><p className="metric-lbl">In Stock</p><p className="metric-val">{p.stock}</p></div>
        </div>
        <Stars r={p.rating} />
        <span className="badge badge-info" style={{ marginLeft: 8 }}>{p.category}</span>
        <div style={{ display: "flex", gap: 8, marginTop: "1rem", alignItems: "center" }}>
          <label className="form-label" style={{ margin: 0 }}>Qty:</label>
          <input
            type="number" min={1} max={p.stock} value={qty}
            onChange={e => setQty(Math.max(1, Math.min(p.stock, +e.target.value)))}
            className="inp" style={{ width: 70 }}
          />
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={add}>
            {added ? "✓ Added to Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}