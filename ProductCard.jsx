import { useState } from "react";
import Stars from "./Stars";

export default function ProductCard({ p, onAdd, onView }) {
  const [added, setAdded] = useState(false);

  const add = () => {
    onAdd(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="product-card">
      <div className="product-img" style={{ cursor: "pointer" }} onClick={() => onView(p)}>
        {p.emoji}
      </div>
      <div className="product-info">
        <p className="product-name" style={{ cursor: "pointer" }} onClick={() => onView(p)}>{p.name}</p>
        <Stars r={p.rating} />
        <p className="product-price" style={{ margin: "6px 0" }}>₹{p.price.toLocaleString()}</p>
        <span className="badge badge-info" style={{ marginBottom: 8 }}>{p.category}</span>
        <button className="btn btn-primary" style={{ width: "100%", marginTop: 8, fontSize: 13 }} onClick={add}>
          {added ? "✓ Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}