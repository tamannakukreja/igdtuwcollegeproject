import { useEffect, useState } from "react";
import ProductList from "./components/productlist";
import Cart from "./components/cart";
import Filters from "./components/filters";
import "./app.css";

const productsdata = [
  { id: 1, title: "mascara", price: 9.99, category: "beauty", stock: 5 },
  { id: 2, title: "eyeshadow", price: 19.99, category: "beauty", stock: 0 },
  { id: 3, title: "perfume", price: 69.99, category: "fragrance", stock: 3 }
];

export default function App() {
  const [cart, setcart] = useState(
    JSON.parse(localStorage.getItem("cart")) || {}
  );
  const [search, setsearch] = useState("");

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addtocart = (product) => {
    setcart((prev) => {
      const qty = prev[product.id] || 0;
      if (qty >= product.stock) return prev;
      return { ...prev, [product.id]: qty + 1 };
    });
  };

  const filtered = productsdata.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>e-commerce store</h1>

      <Filters search={search} setsearch={setsearch} />
      <Cart cart={cart} products={productsdata} />
      <ProductList
        products={filtered}
        cart={cart}
        addtocart={addtocart}
      />
    </div>
  );
}




