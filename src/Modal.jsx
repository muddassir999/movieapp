import React from "react";

export default function Modal({ product, onClose }) {
  if (!product) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <button onClick={onClose} style={styles.closeButton}>✖</button>
        <img src={product.image} alt={product.title} style={styles.image} />
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <h2>₹{product.price}</h2>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999
  },
  modal: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    maxWidth: "400px",
    width: "90%",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    position: "relative",
    textAlign: "center"
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "contain",
    marginBottom: "16px"
  },
  closeButton: {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "transparent",
    border: "none",
    fontSize: "20px",
    cursor: "pointer"
  }
};
