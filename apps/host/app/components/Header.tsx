import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import "./header.css";

const CART_STORAGE_KEY = "mfe-cart-items";

type StoredCartItem = {
  quantity: number;
};

function getCartCount() {
  if (typeof window === "undefined") return 0;

  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCart) return 0;

    const items = JSON.parse(storedCart) as StoredCartItem[];
    return items.reduce((total, item) => total + item.quantity, 0);
  } catch {
    return 0;
  }
}

export const Header = () => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => setCartCount(getCartCount());

    updateCartCount();
    window.addEventListener("add-to-cart", updateCartCount);
    window.addEventListener("cart-updated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("add-to-cart", updateCartCount);
      window.removeEventListener("cart-updated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <header className="host-header">
      <div className="host-header__inner">
        <NavLink className="host-header__brand" to="/" title="Home">
          <span className="host-header__mark" aria-hidden="true">
            N
          </span>
          <span>Northstar</span>
        </NavLink>

        <nav className="host-header__nav" aria-label="Primary navigation">
          <NavLink
            className={({ isActive }) =>
              `host-header__link${isActive ? " host-header__link--active" : ""}`
            }
            to="/"
            end
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `host-header__link${isActive ? " host-header__link--active" : ""}`
            }
            to="/products"
          >
            Products
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `host-header__cart${isActive ? " host-header__cart--active" : ""}`
            }
            to="/cart"
            aria-label={`Cart with ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 7H6.2M9.5 20h.01M17.5 20h.01" />
            </svg>
            <span className="host-header__cart-label">Cart</span>
            {cartCount > 0 && (
              <span className="host-header__count" aria-hidden="true">
                {cartCount}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
};