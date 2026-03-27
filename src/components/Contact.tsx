import { MdArrowOutward, MdCopyright } from "react-icons/md";
import ContactForm from "./ContactForm";
import ProfileCard from "./ProfileCard";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div className="contact-layout-wrapper">
          <div className="contact-left-column">
            <h3>Contact</h3>
            <ProfileCard />
            <div className="contact-flex">
              <div className="contact-box">
                <h4>Email</h4>
                <p>
                  <a href="mailto:realpratapian3396ayush@gmail.com" data-cursor="disable">
                    realpratapian3396ayush@gmail.com
                  </a>
                </p>
                <h4>Phone</h4>
                <p>
                  <a href="tel:+917296837790" data-cursor="disable">
                    +91 7296837790
                  </a>
                </p>
              </div>
              <div className="contact-box">
                <h4>Social</h4>
                <a
                  href="https://github.com/Ayush3396"
                  target="_blank"
                  data-cursor="disable"
                  className="contact-social"
                >
                  Github <MdArrowOutward />
                </a>
                <a
                  href="https://www.linkedin.com/in/ayush-kumar-523b7b217/"
                  target="_blank"
                  data-cursor="disable"
                  className="contact-social"
                >
                  Linkedin <MdArrowOutward />
                </a>
              </div>
              <div className="contact-box">
                <h2>
                  Designed and Developed <br /> by <span>Ayush Kumar</span>
                </h2>
                <h5>
                  <MdCopyright /> 2025
                </h5>
              </div>
            </div>
          </div>
          <div className="contact-right-column">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
