import React from "react";
import "./HomeBanner.css";
import { Carousel, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import banner1 from "../Assets/home_banner2.jpeg";
import banner2 from "../Assets/home_banner1.jpeg";

const HomeBanner = () => {
  return (
    <section className="hero-section">
      <Carousel interval={5000} pause="hover">
        <Carousel.Item>
          <div className="hero-slide">
            <Image className="hero-image" src={banner1} alt="Seasonal fashion promotion" />
            <div className="hero-overlay">
              <p className="hero-eyebrow">Spring / Summer 2026</p>
              <h1>Style made for<br />everyday <em>living.</em></h1>
              <p className="hero-copy">Discover considered essentials, fresh silhouettes and effortless pieces for every plan.</p>
              <Link className="hero-button" to="/women">Shop the collection <span>→</span></Link>
            </div>
          </div>
        </Carousel.Item>
        <Carousel.Item>
          <div className="hero-slide">
            <Image className="hero-image" src={banner2} alt="Special fashion offer" />
            <div className="hero-overlay hero-overlay-dark">
              <p className="hero-eyebrow">Limited time</p>
              <h1>Up to 70% off<br />your <em>favorites.</em></h1>
              <p className="hero-copy">Refresh your wardrobe with the season's most loved looks.</p>
              <Link className="hero-button" to="/men">Explore sale <span>→</span></Link>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>
    </section>
  );
};

export default HomeBanner;
