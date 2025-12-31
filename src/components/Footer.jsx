import enviLogo from "../assets/envi.png";
import React from "react";
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">

<div className="footer-col logo-col">
  <img
    src={enviLogo}
    alt="Enviroforest Logo"
    className="footer-logo-img"
  />
  <h3>Enviro Forest</h3>
  <p>
    These technologies evaluate forest soil characteristics and
    water dynamics essential for ecological balance and sustainable
    forest management.
  </p>
</div>


        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Careers</li>
            <li>Get In Touch</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>Forest Soil & Hydrology Assessment</li>
            <li>Forest Atmosphere & Emissions Monitoring</li>
            <li>Forest Monitoring & Decision Support Systems</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>We Are Located</h4>
          <p>01 Fifth Avenue, Seattle, WA, 98104, USA</p>
          <iframe
            title="maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2689.507754887888!2d-122.33403668406241!3d47.60145527918447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54906ab079bdfceb%3A0x106b0d55d26ab4dd!2sSmith%20Tower!5e0!3m2!1sid!2sid!4v1676376711112!5m2!1sid!2sid"
            width="220"
            height="140"
            loading="lazy"
            style={{ borderRadius: "10px", border: 0 }}
          ></iframe>
        </div>
      </div>

      <div className="footer-bottom">
        Copyright | Enviro Forest | All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
