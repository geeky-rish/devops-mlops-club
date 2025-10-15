import React from "react";
import logo from "../assets/logo-placeholder.png";

const Header = () => (
  <header style={{ textAlign: "center", padding: "20px", background: "#1e1e2f", color: "white" }}>
    <img src={logo} alt="Club Logo" width="150" />
    <h1>DevOps & MLOps Club</h1>
  </header>
);

export default Header;
