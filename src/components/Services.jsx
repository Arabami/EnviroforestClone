import "../styles/services.css";

export default function Services() {
  return (
    <section className="services-section">
      <div className="services-container">
        <img
          src="https://res.cloudinary.com/jnto/image/upload/w_1440,h_900,c_fill,f_auto,fl_lossy,q_auto/v1/media/filer_public/b4/df/b4df55a0-8e8a-446f-b93f-3ecbdba0b9af/image2_wvwrvh"
          alt="Sustainability Blocks"
        />

        <div className="services-content">
          <h2>Sustainability at a Glance</h2>
          <p>
            At <strong>Enviro Forest</strong>, headquartered at 701 Fifth Avenue, Seattle,
            WA, USA, we specialize in delivering innovative environmental testing technologies 
            tailored for the forestry sector.
          </p>
          <p>
            Backed by advanced research, technology, and a dedicated customer support framework,
            we empower professionals to enhance operational efficiency and decision-making
            in forest ecosystems.
          </p>
          <button>Let's Connect</button>
        </div>
      </div>
    </section>
  );
}
