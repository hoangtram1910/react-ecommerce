import { useCart } from "../context/CartContext";
import "./productCard.css"

export default function ProductCard({ product }: any) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />

      <div className='main_info'>
        <h4>{product.title}</h4>
        <p className="price">${product.price}</p>
        <button onClick={() => addToCart(product)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}