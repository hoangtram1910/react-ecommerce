import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import './cartPage.css';

export default function CartPage() {
  const { items, totalPrice } = useCart();

  console.log(items);

  return (
    <div className="page">
      <h3>Your Cart</h3>

      {items.length === 0 ? (
      <div className="cart-empty">
        <p>Your cart is empty</p>
      </div>
    ) : (
      <>
        <table>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Qty</th>
              <th>Price</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr><CartItem key={item.id} item={item} /></tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <th></th>
              <th></th>
              <th>Total: ${totalPrice.toFixed(2)}</th>
              <th></th>
            </tr>
          </tfoot>
        </table>
      </>
    )}
    </div>
  );
}