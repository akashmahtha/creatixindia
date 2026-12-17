
import { ArrowDownRight } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section" id="home">

      {/* Background Video */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source
          src="/assets/hero-video.mp4"
          type="video/mp4"
        />
      </video>

      {/* Video Overlay */}
      <div className="hero-overlay"></div>

      <div className="container hero-container">

        <div className="hero-content">

          <p className="hero-tag">
            <span></span>
            CREATIVE DIGITAL STUDIO
          </p>

          <h1>
            WE CREATE.
            <br />
            WE DESIGN.
            <br />
            <span>WE BUILD BRANDS.</span>
          </h1>

          <div className="hero-bottom">

            <p>
              Creative Videos. Powerful Brand Promotions.
              <br />
              Professional Websites.
            </p>

            <a href="#work" className="explore-btn">
              EXPLORE PORTFOLIO
              <ArrowDownRight size={20} />
            </a>

          </div>

        </div>

        <div className="hero-bottom-line">
          <span>CREATIX INDIA © 2026</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </div>

    </section>
  );
}

export default Hero;
