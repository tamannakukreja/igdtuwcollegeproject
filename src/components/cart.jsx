export default function Cart({ cart, products }) {
  const items = Object.entries(cart);

  if (!items.length) return <p>cart is empty</p>;

  const total = items.reduce((sum, [id, qty]) => {
    const product = products.find((p) => p.id === Number(id));
    return sum + product.price * qty;
  }, 0);

  return (
    <div className="cart">
      <h2>cart</h2>
      <p>total: ₹{total.toFixed(2)}</p>
    </div>
  );
}


