export default function Nav({  setPage, cart, user, setUser }) {
  const count = cart.reduce((a, c) => a + c.qty, 0);
  return (
    <nav className="nav">
      <span className="nav-logo" onClick={() => setPage("home")}>🛒 ShopIn</span>
      <div className="nav-actions">
        {user?.role === "seller" && (
          <button className="btn" onClick={() => setPage("seller")}>Seller Dashboard</button>
        )}
        <button className="btn" onClick={() => setPage("orders")}>Orders</button>
        <button className="btn" style={{ position: "relative" }} onClick={() => setPage("cart")}>
          Cart {count > 0 && <span className="cart-badge">{count}</span>}
        </button>
        {user
          ? <button className="btn" onClick={() => { setUser(null); setPage("home"); }}>
              {user.name.split(" ")[0]} · Sign out
            </button>
          : <button className="btn btn-primary" onClick={() => setPage("auth")}>Sign In</button>
        }
      </div>
    </nav>
  );
}