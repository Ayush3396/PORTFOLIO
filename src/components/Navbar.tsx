import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import { useGSAP } from "@gsap/react";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger, useGSAP);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });
    window.addEventListener("resize", () => {
      ScrollSmoother.refresh(true);
    });
  }, []);

  const handleMouseEnter = () => {
    if (!logoRef.current) return;
    const chars = logoRef.current.querySelectorAll(".logo-char");
    gsap.to(chars, {
      y: -5,
      color: "var(--accentColor)",
      textShadow: "0 0 10px rgba(170, 66, 255, 0.8)",
      stagger: 0.05,
      duration: 0.2,
      ease: "power1.out",
      yoyo: true,
      repeat: 1
    });
  };

  const handleMouseLeave = () => {
    if (!logoRef.current) return;
    const chars = logoRef.current.querySelectorAll(".logo-char");
    gsap.to(chars, {
      y: 0,
      color: "inherit",
      textShadow: "none",
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const logoText = "Ayush";

  return (
    <>
      <div className="header">
        <a 
          href="/#" 
          className="navbar-title" 
          data-cursor="disable"
          ref={logoRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{ display: "flex", fontWeight: "bold", gap: "2px" }}
        >
          {logoText.split("").map((char, index) => (
            <span key={index} className="logo-char" style={{ display: "inline-block" }}>
              {char}
            </span>
          ))}
        </a>
        <a
          href="mailto:realpratapian3396ayush@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          realpratapian3396ayush@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
