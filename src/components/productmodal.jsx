export default function productmodal({ product, onclose }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{product.title}</h2>
        <p><b>price:</b> ₹{product.price}</p>
        <p><b>category:</b> {product.category}</p>
        <p><b>description:</b> {product.description}</p>
        <p><b>rating:</b> ⭐ {product.rating}</p>

        <button onClick={onclose}>close</button>
      </div>
    </div>
  );
}
