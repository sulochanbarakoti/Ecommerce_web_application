import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import data_product from "../Assets/data";

import "./Popular.css";
import Items from "../Items/Items";

const Popular = () => {
  return (
    <section className="product-section">
      <Container fluid="lg">
        <div className="section-heading">
          <div>
            <p>Curated for you</p>
            <h2>Popular in Women</h2>
          </div>
          <a href="/women">View all <span>→</span></a>
        </div>
        <Row className="product-grid g-4">
        {data_product.map((item, index) => (
          <Col xs={6} md={3} key={index}>
            <Items product={item} />
          </Col>
        ))}
        </Row>
      </Container>
    </section>
  );
};

export default Popular;
