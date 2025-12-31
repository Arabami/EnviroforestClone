import { useState } from "react";
import "../styles/navbar.css";
import enviLogo from "../assets/envi.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);

  const toggleDropdown = (menu) =>
    setDropdown(dropdown === menu ? null : menu);

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO */}
        <a href="/" className="logo">
          <img 
            src={enviLogo}
            alt="Enviroforest Logo"
          />
          <span>Enviro Forest</span>
        </a>

        {/* CENTER MENU */}
        <ul className={`nav-menu ${open ? "active" : ""}`}>
          <li><a href="#home">Soil and Hydro Technology</a></li>

          <li onClick={() => toggleDropdown("about")} className="has-dropdown">
            <span>Atmoshphere & Emissions Monitoring</span>
            <div className="arrow"></div>
            {dropdown === "about" && (
              <ul className="dropdown-menu">
                <li><a href="#profile">Company Profile</a></li>
                <li><a href="#team">Our Team</a></li>
              </ul>
            )}
          </li>

          <li onClick={() => toggleDropdown("services")} className="has-dropdown">
            <span>Integrated Monitoring & Decision Support</span>
            <div className="arrow"></div>
            {dropdown === "services" && (
              <ul className="dropdown-menu">
                <li><a href="#consultation">Consultation</a></li>
                <li><a href="#solutions">Environmental Solutions</a></li>
              </ul>
            )}
          </li>

          <li><a href="#projects">About Us</a></li>
          <li><a href="#blog">Career</a></li>

          <button className="contact-btn">Contact Us</button>
        </ul>

        {/* HAMBURGER */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span><span></span><span></span>
        </div>

      </div>
    </nav>
  );
}
