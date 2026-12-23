import React from "react";
import { Container, Image, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../Assets/logo.png";
import {
  FaInstagramSquare,
  FaFacebookSquare,
  FaWhatsappSquare,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="store-footer">
      <Container fluid="lg">
        <Row className="footer-main">
          <Col lg={5} className="footer-brand">
            <Link to="/" className="footer-logo">
              <span><Image src={logo} alt="" /></span>
              <strong>New<span>Shop</span></strong>
            </Link>
            <p>Thoughtful style for every day. Designed to make getting dressed feel effortless.</p>
          </Col>
          <Col sm={6} lg={3}>
            <h3>Shop</h3>
            <Link to="/women">Women</Link>
            <Link to="/men">Men</Link>
            <Link to="/kid">Kids</Link>
          </Col>
          <Col sm={6} lg={3}>
            <h3>Help</h3>
            <a href="#delivery">Delivery</a>
            <a href="#returns">Returns</a>
            <a href="#contact">Contact us</a>
          </Col>
          <Col lg={1} className="footer-social">
            <h3>Follow</h3>
            <div>
              <a href="#instagram" aria-label="Instagram"><FaInstagramSquare /></a>
              <a href="#facebook" aria-label="Facebook"><FaFacebookSquare /></a>
              <a href="#whatsapp" aria-label="WhatsApp"><FaWhatsappSquare /></a>
            </div>
          </Col>
        </Row>
        <div className="footer-bottom">
          <span>© 2026 NewShop</span>
          <span>Privacy · Terms</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
