import { useState } from "react";
import Nav from "./components/Nav";
import ProductModal from "./components/ProductModal";
import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import SellerPage from "./pages/SellerPage";

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [modal, setModal] = useState(null);

  const addToCart = p => setCart(prev => {
    const ex = prev.find(i => i.id === p.id);
    return ex ? prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...p, qty: 1 }];
  });

  const addOrder = o => setOrders(p => [o, ...p]);

  return (
    <>
      <Nav page={page} setPage={setPage} cart={cart} user={user} setUser={setUser} />
      {page === "home"   && <HomePage addToCart={addToCart} setPage={setPage} setProductModal={setModal} />}
      {page === "auth"   && <AuthPage setUser={setUser} setPage={setPage} />}
      {page === "cart"   && <CartPage cart={cart} setCart={setCart} user={user} setPage={setPage} addOrder={addOrder} />}
      {page === "orders" && <OrdersPage orders={orders} user={user} setPage={setPage} />}
      {page === "seller" && <SellerPage user={user} setPage={setPage} />}
      {modal && <ProductModal p={modal} onAdd={addToCart} onClose={() => setModal(null)} />}
    </>
  );
}