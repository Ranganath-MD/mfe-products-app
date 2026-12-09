import { NavLink } from "react-router"
import "./header.css"

export const Header = () => {
  return (
    <nav className="host_header_nav">
      <NavLink to="/" title="Home">Home</NavLink>
      <NavLink to="/products" title="Products">Products</NavLink>
      <NavLink to="/cart" title="Cart">Cart</NavLink>
    </nav>
  )
}