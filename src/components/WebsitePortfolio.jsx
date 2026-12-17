
import {
  ArrowUpRight,
  ShoppingBag,
  BriefcaseBusiness,
  UserRound,
  Monitor,
  GraduationCap,
  Building2
} from "lucide-react";

import "./WebsitePortfolio.css";

const projects = [
  {
    number: "01",
    title: "Sohra UPVC",
    category: "Business & Inventory Website",
    description:
      "A business website featuring inventory, customers, quotations and billing management.",
    link: "https://www.sohraupvc.com/"
  },
  {
    number: "02",
    title: "NextGen Civil",
    category: "Engineering Website",
    description:
      "A professional website for civil engineering and consultancy services.",
    link: "https://www.nextgencivil.in/"
  },
  {
    number: "03",
    title: "Kunal Mart",
    category: "E-commerce Website",
    description:
      "An online shopping platform designed for digital product discovery and shopping.",
    link: "https://www.kunalmart.com/"
  },
  {
    number: "04",
    title: "Mukhiya Election",
    category: "Election Website",
    description:
      "A dedicated website for election-related information and services.",
    link: "https://www.mukhiyaelection.com/"
  }
];

const services = [
  {
    icon: <Building2 />,
    title: "Business Websites",
    description:
      "Professional websites to establish your business online."
  },
  {
    icon: <ShoppingBag />,
    title: "E-commerce Websites",
    description:
      "Online stores with products, carts and shopping functionality."
  },
  {
    icon: <UserRound />,
    title: "Portfolio Websites",
    description:
      "Personal portfolios to showcase skills, experience and work."
  },
  {
    icon: <Monitor />,
    title: "Landing Pages",
    description:
      "Modern landing pages designed to attract potential customers."
  },
  {
    icon: <GraduationCap />,
    title: "Educational Websites",
    description:
      "Websites for institutes, courses and learning platforms."
  },
  {
    icon: <BriefcaseBusiness />,
    title: "Custom Web Applications",
    description:
      "Custom web solutions designed around your business needs."
  }
];

function WebsitePortfolio() {
  return (
    <section className="website-section" id="websites">
      <div className="container">

        {/* Section Heading */}
        <div className="website-heading">
          <span className="website-label">
            OUR DIGITAL WORK
          </span>

          <h2>
            WE BUILD <span>WEBSITES</span>
            <br />
            THAT BUILD BRANDS.
          </h2>

          <p>
            From professional business websites to powerful
            e-commerce platforms, we create digital experiences
            that help businesses grow.
          </p>
        </div>

        {/* Completed Projects */}
        <div className="website-subheading">
          <div>
            <span className="website-label">
              01 / OUR PORTFOLIO
            </span>

            <h3>Websites We've Built</h3>
          </div>

          {/* <span className="website-count">
            {projects.length.toString().padStart(2, "0")} PROJECTS
          </span> */}
        </div>

        <div className="row g-4">
          {projects.map((project) => (
            <div
              className="col-md-6 col-lg-4"
              key={project.number}
            >
              <div className="website-project-card">

                <div className="website-project-preview">
                  <span>{project.number}</span>
                  <Monitor size={55} strokeWidth={1} />
                  <p>WEBSITE PROJECT</p>
                </div>

                <div className="website-project-info">

                  <span>{project.category}</span>

                  <h4>{project.title}</h4>

                  <p>{project.description}</p>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Website
                    <ArrowUpRight size={18} />
                  </a>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Services */}
        <div className="website-subheading services-heading">
          <div>
            <span className="website-label">
              02 / WHAT WE CREATE
            </span>

            <h3>Websites We Can Create</h3>
          </div>

          <span className="website-count">
            OUR SERVICES
          </span>
        </div>

        <div className="row g-3">
          {services.map((service, index) => (
            <div
              className="col-md-6 col-lg-4"
              key={service.title}
            >
              <div className="website-service-card">

                <div className="website-service-top">
                  <div className="website-service-icon">
                    {service.icon}
                  </div>

                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h4>{service.title}</h4>

                <p>{service.description}</p>

              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="website-cta">
          <h3>Have a Website Idea?</h3>

          <p>
            Let's turn your idea into a powerful online experience.
          </p>

          <a
            href="https://wa.me/919234483536"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Your Project
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default WebsitePortfolio;
