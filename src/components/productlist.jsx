import { useMemo } from "react";
import ProductCard from "./productcard";

export default function ProductList({ products, cart, addtocart }) {
  const filteredProducts = useMemo(() => {
    return products;
  }, [products]);

  if (!filteredProducts.length) {
    return <p>no products found</p>;
  }

  return (
    <div className="grid">
      {filteredProducts.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          quantity={cart[p.id] || 0}
          addtocart={addtocart}
        />
      ))}
    </div>
  );
}
