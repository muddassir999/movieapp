import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "./Navbar.css";

import { useContext } from "react";
import { CartContext } from "./CartContext.jsx";
function Layout() {
const {cartItems}=useContext(CartContext);
const[searchquery,setsearchquery]=useState("");
const [focused, setFocused] = useState(false);

  return (
    <div className="layout-container">
      <header className="navbar">
        <h1 className="logo">MoviesWeb</h1>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/product">Movie</Link>
          <Link to="/Aboutus">Tv</Link>
          <Link to="/contact">Favriote</Link>
          <Link to="/login">Login</Link>
              <input
      type="text"
      placeholder="Search the movies..."
      value={searchquery}
      onChange={(e) => setsearchquery(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        padding: "6px 12px",
        fontSize: "12px",
        borderRadius: "8px",
        border: focused ? "2px solid #007bff" : "2px solid #ccc",
        outline: "none",
        boxShadow: focused
          ? "0 0 5px rgba(0, 123, 255, 0.8)" 
          : "none",
        transition: "all 0.3s ease",
        backgroundColor: searchquery ? "#fff" : "#fff",
        color: "#000",
        width: "230px",
      }}
    />
        </nav>

       
      </header>
     
      <main className="main-content">
      <Outlet context={{searchquery}} />
      </main>
    </div>
  );
}

export default Layout;
