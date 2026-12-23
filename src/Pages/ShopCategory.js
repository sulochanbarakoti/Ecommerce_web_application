import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { Container, Image, Col, Row } from "react-bootstrap";
import Items from "../Components/Items/Items";
import NavMenu from "../Components/Navbar/NavMenu";
import Footer from "../Components/Footer/Footer";
import "./Pages.css";

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);
  const filteredProducts = all_product.filter((item) => item.category === props.category);
  const title = props.category === "kid" ? "Kids" : props.category;
  return (
    <div>
      <NavMenu />
      <main>
        <Container fluid="lg" className="category-page">
          <div className="category-banner">
            <Image src={props.banner} alt={`${title} collection`} />
          </div>
          <div className="category-toolbar">
            <div>
              <p>Collection</p>
              <h1>{title}</h1>
            </div>
            <span>{filteredProducts.length} products</span>
          </div>
          <Row className="product-grid g-4">
            {filteredProducts.map((item) => (
              <Col xs={6} md={3} key={item.id}>
                <Items product={item} />
              </Col>
            ))}
          </Row>
        </Container>
      </main>
      <Footer />
    </div>
  );
};

export default ShopCategory;
