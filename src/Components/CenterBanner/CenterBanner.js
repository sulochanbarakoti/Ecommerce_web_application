import React from "react";
import { Container, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import centerBanner from "../Assets/centerBanner.jpeg";
import "./CenterBanner.css";

const CenterBanner = () => {
  return (
    <section className="offer-section">
      <Container fluid="lg">
        <div className="offer-card">
          <div className="offer-copy">
            <p>Exclusive offer</p>
            <h2>Make this season<br />your best one yet.</h2>
            <Link to="/men">Shop the edit <span>→</span></Link>
          </div>
          <Image src={centerBanner} alt="Exclusive fashion offer" />
        </div>
      </Container>
    </section>
  );
};

export default CenterBanner;
