import "./styles/Certificates.css";
import CertImage from "./CertImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward } from "react-icons/md";

gsap.registerPlugin(useGSAP);

const certificates = [
  {
    index: "01",
    name: "Cloud Computing",
    subtitle: "NPTEL",
    description: "Date: Nov 2025",
    tags: [],
    link: "https://drive.google.com/drive/folders/1yq8Fy0y9aiVBi4SJFCtiKHy9Mi0amt2L?usp=drive_link",
    image: "/images/cloud.jpg",
  },
  {
    index: "02",
    name: "Computational Theory: Language Principle & Finite Automata Theory",
    subtitle: "Infosys",
    description: "Date: Jul 2025",
    tags: [],
    link: "https://drive.google.com/drive/folders/1yq8Fy0y9aiVBi4SJFCtiKHy9Mi0amt2L?usp=drive_link",
    image: "/images/infosys.jpg",
  },
  {
    index: "03",
    name: "Fundamentals of Network Communication",
    subtitle: "Coursera",
    description: "Date: Sep 2024",
    tags: [],
    link: "https://drive.google.com/drive/folders/1yq8Fy0y9aiVBi4SJFCtiKHy9Mi0amt2L?usp=drive_link",
    image: "/images/coursera.jpg",
  },
  {
    index: "04",
    name: "Responsive Web Design",
    subtitle: "FreeCodeCamp",
    description: "Date: Oct 2023",
    tags: [],
    link: "https://drive.google.com/drive/folders/1yq8Fy0y9aiVBi4SJFCtiKHy9Mi0amt2L?usp=drive_link",
    image: "/images/freecodecamp.png",
  },
];

const Certificates = () => {
  useGSAP(() => {
    let translateX: number = 0;
    function setTranslateX() {
      const box = document.getElementsByClassName("cert-box");
      if (box.length === 0) return;
      const rectLeft = document
        .querySelector(".cert-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".cert-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
        pinType: !ScrollTrigger.isTouch ? "transform" : "fixed",
        id: "cert",
      },
    });

    timeline.to(".cert-flex", {
      x: -translateX,
      duration: 40,
      delay: 0.2,
    });
  }, []);

  return (
    <div className="cert-section" id="cert">
      <div className="cert-container section-container">
        <h2>
          My <span>Certificates</span>
        </h2>
        <div className="cert-flex">
          {certificates.map((cert) => (
            <div className="cert-box" key={cert.index}>
              <div className="cert-info">
                <div className="cert-title">
                  <h3>{cert.index}</h3>
                  <div>
                    <h4>{cert.name}</h4>
                    <p>{cert.subtitle}</p>
                  </div>
                </div>
                {cert.tags.length > 0 && (
                  <>
                    <h4>Tools and features</h4>
                    <p>{cert.tags.join(", ")}</p>
                  </>
                )}
                <p style={{ fontSize: "0.75rem", opacity: 0.75, marginTop: "0.3rem" }}>
                  {cert.description}
                </p>
                <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.75rem", flexWrap: "wrap" }}>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="disable"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "0.75rem",
                      color: "#fff",
                      border: "1px solid rgba(255,255,255,0.4)",
                      padding: "4px 10px",
                      borderRadius: "4px",
                      textDecoration: "none",
                      transition: "background 0.2s",
                    }}
                  >
                    View Certificate <MdArrowOutward />
                  </a>
                </div>
              </div>
              <CertImage image={cert.image} alt={cert.name} link={cert.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certificates;
