import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const NavbarLink = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">
        PerfumeStore
      </NavLink>
      <div className="navbar-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Home</NavLink>
        <NavLink to="/product" className={({ isActive }) => isActive ? "active-link" : ""}>Movie</NavLink>
        <NavLink to="/Aboutus" className={({ isActive }) => isActive ? "active-link" : ""}>Tv</NavLink>
        <NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""}>Favorite</NavLink>
        <NavLink to="/login" className={({ isActive }) => isActive ? "active-link" : ""}>Login</NavLink>
        <NavLink to="/logout" className={({ isActive }) => isActive ? "active-link" : ""}>Logout</NavLink>
      </div>
    </nav>
  );
};

export default NavbarLink;
