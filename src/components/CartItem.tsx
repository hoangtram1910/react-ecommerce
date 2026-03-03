import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { CartItem as CartItemType } from "../context/CartContext";
import { useState } from "react";
import './cartItem.css';
import cartQtyIcon from "../assets/cart/icon_arrow.svg";
import cartDeleteIcon from "../assets/cart/icon_delete.svg";

interface Props {
  item: CartItemType;
}

export default function CartItem({ item }: Props) {
  const { items } = useCart();

  return (
    <>
      <td>{item.title}</td>
      <td>
        <p className="qty">
          <span className="qty-input">{item.quantity}</span>
          <span className="qty-icon">
            <button>
              <img src={cartQtyIcon} className="arrow arrow-up" alt="Cart" width={15} height={15} />
            </button>

            <button>
                <img src={cartQtyIcon} className="arrow arrow-down" alt="Cart" width={15} height={15} />
            </button>
          </span>
        </p>
      </td>
      <td>{item.price} </td>
      <td><img src={cartDeleteIcon} className="delete" alt="Cart" width={25} height={25} /></td>
    </>
  );
}
