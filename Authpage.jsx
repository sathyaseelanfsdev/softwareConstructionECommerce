import { useState } from "react";

export default function AuthPage({ setUser, setPage }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "customer" });
  const [errs, setErrs] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([
    { name: "Demo Seller", email: "seller@demo.com", password: "demo1234", role: "seller" }
  ]);

  const validate = () => {
    const e = {};
    if (tab === "register" && !form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Enter a valid email";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters";
    return e;
  };

  const handle = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrs(e); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (tab === "register") {
        const exists = users.find(u => u.email === form.email);
        if (exists) { setErrs({ email: "Email already registered" }); return; }
        const nu = { name: form.name, email: form.email, password: form.password, role: form.role };
        setUsers(p => [...p, nu]);
        setSuccess("Account created! Signing you in...");
        setTimeout(() => { setUser(nu); setPage("home"); }, 900);
      } else {
        const u = users.find(u => u.email === form.email && u.password === form.password);
        if (!u) { setErrs({ password: "Invalid email or password" }); return; }
        setUser(u); setPage("home");
      }
    }, 800);
  };

  return (
    <div className="page" style={{ maxWidth: 420, paddingTop: "2.5rem" }}>
      <div className="card">
        <div className="tab-bar">
          <button className={`tab${tab === "login" ? " active" : ""}`} onClick={() => { setTab("login"); setErrs({}); setSuccess(""); }}>Sign In</button>
          <button className={`tab${tab === "register" ? " active" : ""}`} onClick={() => { setTab("register"); setErrs({}); setSuccess(""); }}>Create Account</button>
        </div>
        {success && <div className="alert alert-success">{success}</div>}
        {tab === "register" && (
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="inp" placeholder="Your name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
            {errs.name && <p className="err">{errs.name}</p>}
          </div>
        )}
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="inp" type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
          {errs.email && <p className="err">{errs.email}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="inp" type="password" placeholder="Min. 8 characters" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
          {errs.password && <p className="err">{errs.password}</p>}
        </div>
        {tab === "register" && (
          <div className="form-group">
            <label className="form-label">Account Type</label>
            <select className="inp" value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))}>
              <option value="customer">Customer</option>
              <option value="seller">Seller</option>
            </select>
          </div>
        )}
        <button className="btn btn-primary" style={{ width: "100%", marginTop: 4 }} onClick={handle} disabled={loading}>
          {loading && <span className="spinner" />}
          {tab === "login" ? "Sign In" : "Create Account"}
        </button>
        {tab === "login" && <p style={{ fontSize: 12, color: "#666", marginTop: 10, textAlign: "center" }}>Demo: seller@demo.com / demo1234</p>}
      </div>
    </div>
  );
}