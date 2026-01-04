export default function ProductCard({ product, quantity, addtocart }) {
  const outofstock = product.stock === 0;

  return (
    <div className="card">
      <h3>{product.title}</h3>
      <p>₹{product.price}</p>
      <p>{product.category}</p>

      <p className={outofstock ? "out" : "in"}>
        {outofstock ? "out of stock" : "in stock"}
      </p>

      <button
        disabled={outofstock}
        onClick={() => addtocart(product)}
      >
        add to cart {quantity > 0 && `(${quantity})`}
      </button>
    </div>
  );
}
