import React, { useContext, useState } from "react";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { BsBagPlus } from "react-icons/bs";
import { ShopContext } from "../../Context/ShopContext";
import "./Items.css";

const Items = (props) => {
  const { addToCart } = useContext(ShopContext);
  const [added, setAdded] = useState(false);

  const handleAdd = (event) => {
    event.preventDefault();
    addToCart(props.product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  };

  return (
    <article className="product-card">
      <Link
        className="product-image-link"
        to={`/product?id=${props.product.id}`}
        onClick={() => window.scrollTo(0, 0)}
        aria-label={`View ${props.product.name}`}
      >
        <Card.Img src={props.product.image} alt={props.product.name} />
      </Link>
      <button
        type="button"
        className={`quick-add ${added ? "added" : ""}`}
        onClick={handleAdd}
        aria-label={`Add ${props.product.name} to cart`}
      >
        {added ? "Added" : <><BsBagPlus /> Quick add</>}
      </button>
      <Card.Body className="product-details">
        <Link to={`/product?id=${props.product.id}`} onClick={() => window.scrollTo(0, 0)}>
          <Card.Title>{props.product.name}</Card.Title>
        </Link>
        <div className="product-price">
          <strong>${props.product.new_price}</strong>
          <span>${props.product.old_price}</span>
        </div>
      </Card.Body>
    </article>
  );
};

export default Items;
