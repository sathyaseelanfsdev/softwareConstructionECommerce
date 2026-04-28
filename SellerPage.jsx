import { useState } from "react";

export default function SellerPage({ user, setPage }) {
  const [prods, setProds] = useState([
    { id: 101, name: "Hand-crafted Wallet", price: 999, category: "Accessories", stock: 10, description: "Genuine leather wallet", emoji: "👛" },
  ]);
  const [form, setForm] = useState({ name: "", description: "", category: "", price: "", stock: "", emoji: "🛍️" });
  const [errs, setErrs] = useState({});
  const [success, setSuccess] = useState("");
  const [tab, setTab] = useState("dashboard");
  const [editId, setEditId] = useState(null);

  if (!user || user.role !== "seller") return (
    <div className="page" style={{ textAlign: "center", paddingTop: "2rem" }}>
      <p style={{ marginBottom: 12 }}>Seller access required.</p>
      <button className="btn btn-primary" onClick={() => setPage("auth")}>Sign In as Seller</button>
    </div>
  );

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Product name required";
    if (!form.price || isNaN(form.price) || +form.price <= 0) e.price = "Valid price required";
    if (!form.stock || isNaN(form.stock) || +form.stock < 0) e.stock = "Valid stock required";
    if (!form.category.trim()) e.category = "Category required";
    return e;
  };

  const save = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrs(e); return; }
    if (editId) {
      setProds(p => p.map(x => x.id === editId ? { ...x, ...form, price: +form.price, stock: +form.stock } : x));
      setSuccess("Product updated!");
    } else {
      setProds(p => [...p, { ...form, id: Date.now(), price: +form.price, stock: +form.stock }]);
      setSuccess("Product listed successfully!");
    }
    setForm({ name: "", description: "", category: "", price: "", stock: "", emoji: "🛍️" });
    setErrs({}); setEditId(null); setTab("dashboard");
  };

  const del = id => setProds(p => p.filter(x => x.id !== id));
  const edit = p => {
    setForm({ name: p.name, description: p.description, category: p.category, price: String(p.price), stock: String(p.stock), emoji: p.emoji || "🛍️" });
    setEditId(p.id); setTab("add");
  };

  return (
    <div className="page">
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: "1rem" }}>Seller Dashboard</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: "1.5rem" }}>
        <div className="metric"><p className="metric-lbl">Total Products</p><p className="metric-val">{prods.length}</p></div>
        <div className="metric"><p className="metric-lbl">Total Stock</p><p className="metric-val">{prods.reduce((a, p) => a + p.stock, 0)}</p></div>
        <div className="metric"><p className="metric-lbl">Est. Value</p><p className="metric-val">₹{prods.reduce((a, p) => a + p.price * p.stock, 0).toLocaleString()}</p></div>
      </div>
      <div className="tab-bar">
        <button className={`tab${tab === "dashboard" ? " active" : ""}`} onClick={() => { setTab("dashboard"); setSuccess(""); }}>My Listings</button>
        <button className={`tab${tab === "add" ? " active" : ""}`} onClick={() => { setTab("add"); setEditId(null); setForm({ name: "", description: "", category: "", price: "", stock: "", emoji: "🛍️" }); }}>+ Add Product</button>
      </div>
      {success && <div className="alert alert-success">{success}</div>}
      {tab === "dashboard" && (prods.length === 0
        ? <div className="empty"><div className="empty-icon">📦</div><p>No products listed yet.</p></div>
        : <div className="grid-2">
            {prods.map(p => (
              <div key={p.id} className="card">
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                  <span style={{ fontSize: 28 }}>{p.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 500, fontSize: 14 }}>{p.name}</p>
                    <p style={{ fontSize: 12, color: "#666" }}>{p.category}</p>
                  </div>
                  <span className="badge badge-info">₹{p.price.toLocaleString()}</span>
                </div>
                <p style={{ fontSize: 13, color: "#666", marginBottom: 10 }}>{p.description}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className={`badge ${p.stock > 5 ? "badge-success" : "badge-warning"}`}>Stock: {p.stock}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn" style={{ fontSize: 12, padding: "4px 10px" }} onClick={() => edit(p)}>Edit</button>
                    <button className="btn btn-danger" style={{ fontSize: 12, padding: "4px 10px" }} onClick={() => del(p.id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
      )}
      {tab === "add" && (
        <div style={{ maxWidth: 480 }}>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: "1rem" }}>{editId ? "Edit Product" : "Add New Product"}</h3>
          {[["Product Name", "name", "text"], ["Category", "category", "text"], ["Description", "description", "text"], ["Price (₹)", "price", "number"], ["Stock Quantity", "stock", "number"], ["Emoji Icon", "emoji", "text"]].map(([lbl, key, type]) => (
            <div className="form-group" key={key}>
              <label className="form-label">{lbl}</label>
              <input className="inp" type={type} value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} placeholder={lbl} />
              {errs[key] && <p className="err">{errs[key]}</p>}
            </div>
          ))}
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-primary" onClick={save}>{editId ? "Save Changes" : "List Product"}</button>
            <button className="btn" onClick={() => { setTab("dashboard"); setEditId(null); }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}