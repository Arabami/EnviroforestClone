import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <h1>
          We Provide <span>Environmental Solutions</span><br />
          For a Sustainable Future
        </h1>
        <p>
          Empowering organizations and communities to preserve nature through<br />
          innovative solutions and eco-friendly practices.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Our Services</button>
          <button className="btn-secondary">Contact Us</button>
        </div>
      </div>
    </section>
  );
}
