// import React from 'react'
import "./Navbar.css";
import logo from "../../assests/logo.png";
import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import menu_icon from "../../assests/menu-icon.png";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileView, setMobileView] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    });
  }, []);
  const toggle = () => {
    setMobileView((prev) => !prev);
  };

  return (
    <nav className={sticky ? "container dark-nav" : "container"}>
      <img src={logo} alt="" className="logo" />
      <ul className={mobileView ? "mobile-view" : null}>
        <li>
          <Link to="hero" smooth={true} offset={10} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to="program" smooth={true} offset={-260} duration={500}>
            Program
          </Link>
        </li>
        <li>
          <Link to="about" smooth={true} offset={-150} duration={500}>
            About Us
          </Link>{" "}
        </li>
        <li>
          <Link to="campus" smooth={true} offset={-260} duration={500}>
            Campus
          </Link>
        </li>
        <li>
          <Link to="testimonials" smooth={true} offset={-260} duration={500}>
            {" "}
            Testimonials
          </Link>
        </li>
        <li>
          <button className="btn">
            <Link to="contact" smooth={true} offset={10} duration={500}>
              {" "}
              Contact Us
            </Link>
          </button>
        </li>
      </ul>
      <img src={menu_icon} alt="" className="menu-icon" onClick={toggle} />
    </nav>
  );
};

export default Navbar;
