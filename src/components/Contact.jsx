
import { Mail, Phone, Globe, ArrowUpRight } from "lucide-react";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <div className="contact-content">

          <span className="section-tag">LET'S WORK TOGETHER</span>

          <h2>
            HAVE A BRAND TO PROMOTE?
            <br />
            LET'S CREATE SOMETHING
            <span> WORTH WATCHING.</span>
          </h2>

          <p className="contact-description">
            Have an idea, a brand or a story to tell?
            Let's turn it into something people remember.
          </p>

          <a
            href="https://wa.me/919234483536"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-cta"
          >
            START A PROJECT
            <ArrowUpRight size={20} />
          </a>

        </div>

        <div className="contact-details">

          <div className="contact-info">
            <div className="contact-icon">
              <Mail size={21} />
            </div>

            <div>
              <span>EMAIL US</span>
              <a href="mailto:indiacreatix@gmail.com">
                indiacreatix@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-info">
            <div className="contact-icon">
              <Phone size={21} />
            </div>

            <div>
              <span>CALL US</span>
              <a href="tel:+919234483536">
                +91 9234483536
              </a>
            </div>
          </div>

          <div className="contact-info">
            <div className="contact-icon">
              <Globe size={21} />
            </div>

            <div>
              <span>VISIT US</span>
              <a
                href="https://creatixindia.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                creatixindia.com
              </a>
            </div>
          </div>

        </div>

        <div className="contact-bottom">
          <h3>CREATIX <span>INDIA</span></h3>
          <p>Creative Videos. Powerful Brands. Digital Experiences.</p>
          <span className="copyright">
            © {new Date().getFullYear()} CREATIX INDIA. All Rights Reserved.
          </span>
        </div>

      </div>
    </section>
  );
}

export default Contact;
