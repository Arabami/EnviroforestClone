import "../styles/projects.css";

export default function Projects() {
  return (
    <section className="projects-section">

      <div className="project-layout">
        {/* Satu Gambar Saja */}
        <div className="project-image">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="Forest Testing"
          />
        </div>

        {/* Teks 3 item */}
        <div className="project-texts">

          <div className="project-content">
            <span className="number">01</span>
            <h3>Our Core Testing Systems</h3>
            <p>
              Smart testing systems that monitor moisture, nutrients and hydrological
              flow in forest soils to understand ecosystem changes.
            </p>
            <button>Explore Our Impact</button>
          </div>

          <div className="project-content">
            <span className="number">02</span>
            <h3>Forest Atmosphere & Emissions Monitoring Technologies</h3>
            <p>
              Track atmospheric conditions and greenhouse gas emissions to support climate
              compliance and environmental standards.
            </p>
            <button>Explore Our Impact</button>
          </div>

          <div className="project-content">
            <span className="number">03</span>
            <h3>Environmental Data Integration & Analysis Solutions</h3>
            <p>
              Real-time platforms to analyze environmental data and improve decision-making
              for sustainable forest management.
            </p>
            <button>Explore Our Impact</button>
          </div>

        </div>
      </div>
    </section>
  );
}
