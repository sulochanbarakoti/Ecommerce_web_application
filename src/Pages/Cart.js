import React, { useContext, useState } from "react";
import { Button, Col, Container, Form, Image, Row } from "react-bootstrap";
import { ShopContext } from "../Context/ShopContext";
import { FaTrashAlt } from "react-icons/fa";
import NavMenu from "../Components/Navbar/NavMenu";
import Footer from "../Components/Footer/Footer";
import "./Pages.css";

const Cart = () => {
  const { getTotalAmount, all_product, removeToCart, cartItems } = useContext(ShopContext);
  const [promo, setPromo] = useState("");
  const [promoStatus, setPromoStatus] = useState("");
  const cartItemsList = all_product.filter((item) => cartItems[item.id] > 0);

  const applyPromo = (event) => {
    event.preventDefault();
    setPromoStatus(promo.trim() ? "Promo code submitted" : "Enter a promo code");
  };

  return (
    <div>
      <NavMenu />
      <main className="cart-page">
        <Container fluid="lg">
          <div className="page-heading">
            <p>Your selection</p>
            <h1>Shopping bag</h1>
          </div>

          {cartItemsList.length === 0 ? (
            <div className="empty-cart">
              <h2>Your bag is empty</h2>
              <p>Discover something new from our latest collection.</p>
              <Button href="/" className="primary-action">Continue shopping</Button>
            </div>
          ) : (
            <Row className="cart-layout g-5">
              <Col lg={8}>
                <div className="cart-items">
                  {cartItemsList.map((item) => (
                    <div className="cart-row" key={item.id}>
                      <Image src={item.image} alt={item.name} />
                      <div className="cart-item-name">
                        <h2>{item.name}</h2>
                        <span>Standard size</span>
                      </div>
                      <strong className="cart-unit-price">${item.new_price}</strong>
                      <div className="cart-quantity">Qty {cartItems[item.id]}</div>
                      <strong className="cart-line-total">${item.new_price * cartItems[item.id]}</strong>
                      <button
                        type="button"
                        className="remove-item"
                        onClick={() => removeToCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <FaTrashAlt />
                      </button>
                    </div>
                  ))}
                </div>
              </Col>
              <Col lg={4}>
                <aside className="cart-summary">
                  <h2>Order summary</h2>
                  <div><span>Subtotal</span><strong>${getTotalAmount()}</strong></div>
                  <div><span>Shipping</span><strong>Free</strong></div>
                  <hr />
                  <div className="summary-total"><span>Total</span><strong>${getTotalAmount()}</strong></div>
                  <Button className="checkout-button">Proceed to checkout</Button>
                  <Form className="promo-form" onSubmit={applyPromo}>
                    <Form.Label>Promo code</Form.Label>
                    <div>
                      <Form.Control
                        value={promo}
                        onChange={(event) => setPromo(event.target.value)}
                        placeholder="Enter code"
                      />
                      <Button type="submit" variant="dark">Apply</Button>
                    </div>
                    {promoStatus && <p className="promo-status">{promoStatus}</p>}
                  </Form>
                </aside>
              </Col>
            </Row>
          )}
        </Container>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
