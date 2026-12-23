import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import new_collections from "../Assets/new_collections";
import Items from "../Items/Items";

const NewCollection = () => {
  return (
    <section className="product-section new-section">
      <Container fluid="lg">
        <div className="section-heading">
          <div>
            <p>Just arrived</p>
            <h2>New Collection</h2>
          </div>
          <a href="/women">Discover more <span>→</span></a>
        </div>
        <Row className="product-grid g-4">
        {new_collections.map((item, index) => (
          <Col xs={6} md={3} key={index}>
            <Items product={item} />
          </Col>
        ))}
        </Row>
      </Container>
    </section>
  );
};

export default NewCollection;
