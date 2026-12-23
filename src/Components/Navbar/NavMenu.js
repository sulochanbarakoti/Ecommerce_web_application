import React, { useContext } from "react";
import { Navbar, Nav, Container, Image, Badge } from "react-bootstrap";
import logo from "../Assets/logo.png";
import cartIcon from "../Assets/cart_icon.png";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import "./navMenu.css";

const Menu = () => {
  const { getTotalCart } = useContext(ShopContext);
  const location = useLocation();
  const total = getTotalCart();
  return (
    <Navbar
      id="navbar"
      collapseOnSelect
      expand="lg"
      className="store-navbar"
    >
      <Container fluid="lg">
        <Link className="navbar-brand store-brand" to="/" aria-label="New Shop home">
          <span className="brand-mark"><Image src={logo} alt="" /></span>
          <span>New<span>Shop</span></span>
        </Link>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="store-links mx-auto">
            <NavLink to="/" className={({ isActive }) => `store-link ${isActive ? "active" : ""}`}>Home</NavLink>
            <NavLink to="/women" className={({ isActive }) => `store-link ${isActive ? "active" : ""}`}>Women</NavLink>
            <NavLink to="/men" className={({ isActive }) => `store-link ${isActive ? "active" : ""}`}>Men</NavLink>
            <NavLink to="/kid" className={({ isActive }) => `store-link ${isActive ? "active" : ""}`}>Kids</NavLink>
          </Nav>
          <Nav className="store-actions">
            <Link to="/login" className={`login-button ${location.pathname === "/login" ? "active" : ""}`}>Login</Link>
            <Link to="/cart" className="cart-button" aria-label={`Cart with ${total} items`}>
              <Image src={cartIcon} alt="" />
              {total > 0 && <Badge pill>{total}</Badge>}
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Menu;
