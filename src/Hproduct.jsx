import React, { useState, useRef, useContext } from "react";
import { CartContext } from "./CartContext.jsx";
import Show from "./Dialog.jsx";
import { useSelector } from "react-redux";
import Modal from "./Modal.jsx";
export default function HomeProduct({ product }) {
  const dialogRef = useRef();
  const { addtocart } = useContext(CartContext);
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const CartView = () => {
    setOpen(true);
  };
  return (
    <div className="product-card">
      <button onClick={() => setModal(product)} className="image-button">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </button>

      
      <div className="product-info">
        <h2 title={product.title}>
          {product.title.length > 50
            ? product.title.slice(0, 50) + "..."
            : product.title}
        </h2>
        <p className="product-price">₹{product.price}</p>
      </div>
      <div className="product-buttons">
        <button className="btn-view" onClick={CartView}>
          View Details
        </button>
        <button className="btn-cart" onClick={() => addtocart(product)}>
          Add to Cart
        </button>
      </div>
      <Show ref={dialogRef} open={open} onClose={() => setOpen(false)}>
        <div style={{ padding: "20px" }}>
          <img
            src={product.image}
            alt={product.title}
            style={{ width: "100%", height: "200px", objectFit: "contain" }}
          />
          <h2>{product.title}</h2>
          <p>₹{product.price}</p>
          <button onClick={() => setOpen(false)} className="btn-cart">
            Close
          </button>
        </div>
      </Show>
      {modal && <Modal product={modal} onClose={() => setModal(null)} />}
    </div>
  );
}

