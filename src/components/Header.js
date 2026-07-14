import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [loginStatus, setLoginStatus] = useState("Login");
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src="https://picsum.photos/200/300?cafe"
          alt="logo"
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/cart">Cart</Link>
          </li>
          <li>
            <button
              className="login-button"
              onClick={() =>
                loginStatus === "Login"
                  ? setLoginStatus("Logout")
                  : setLoginStatus("Login")
              }
            >
              {loginStatus}
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
