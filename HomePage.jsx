import { useState } from "react";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function HomePage({ addToCart, setProductModal }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const cats = ["All", ...[...new Set(PRODUCTS.map(p => p.category))]];

  const filtered = PRODUCTS.filter(p => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="page">
      <div className="search-bar">
        <input className="inp" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="inp" style={{ width: "auto" }} value={category} onChange={e => setCategory(e.target.value)}>
          {cats.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      {filtered.length === 0
        ? <div className="empty"><div className="empty-icon">🔍</div><p>No products match your search.</p></div>
        : <div className="grid-3">{filtered.map(p => <ProductCard key={p.id} p={p} onAdd={addToCart} onView={setProductModal} />)}</div>
      }
    </div>
  );
}