import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./navbar.css"
import cartIcon from "../assets/cart/icon_cart.svg";
import { useState } from "react";
import searchIcon from "../assets/search/icon_search.svg";

interface Props {
  onSearch: (value: string) => void;
}

export default function Navbar({ onSearch }: Props) {
  const [input, setInput] = useState("");
  const { items } = useCart();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    onSearch(e.target.value);
    console.log('TEST',e.target.value);
  };

  return (
    <div className="navbar">
      <div className="logo">
        <Link to="/">Logo</Link>
        </div>

      <div className="nav-links">
        <Link to="/">Product Listing</Link>
        <Link to="/cart">
          Cart
        </Link>
      </div>

      <div className="nav-button">
        <div className="search-nav">
            <input
                value={input}
                onChange={handleChange}
                placeholder="Search products..."
              />
          <img src={searchIcon} className="search-icon" alt="Cart" width={30} height={30} />
        </div>

        <div className="cart-header">
          <Link to="/cart">
            <img src={cartIcon} alt="Cart" width={45} height={50} />
            <span>{items.length}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}