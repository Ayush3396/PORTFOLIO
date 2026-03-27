import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward } from "react-icons/md";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    index: "01",
    name: "Foodiezz",
    subtitle: "MunchBae — Food Delivery Platform",
    tags: ["React", "Node.js", "MongoDB", "Tailwind", "GSAP", "JWT", "Razorpay", "Leaflet"],
    description: "MERN stack app with 30+ REST APIs, multi-role auth (Customer, Shop Owner, Delivery Partner), Razorpay payments, real-time map tracking.",
    github: "https://github.com/Ayush3396/foodiezz",
    live: null,
    ongoing: true,
    image: "/images/foodiezz.png",
  },
  {
    index: "02",
    name: "Kharidari",
    subtitle: "E-commerce Platform",
    tags: ["React", "Node.js", "MongoDB", "Context API"],
    description: "Full-stack e-commerce with Context API state management, real-time cart, authentication, and MongoDB optimized search (~45% faster).",
    github: "https://github.com/harshagrl/Kharidari",
    live: "https://kharidari-ten.vercel.app/",
    ongoing: false,
    image: "/images/kharidari.png",
  },
  {
    index: "03",
    name: "Sports Management",
    subtitle: "Sports Management Website",
    tags: ["HTML", "CSS", "JavaScript", "Tailwind", "MySQL"],
    description: "Full-featured sports management site with team management, schedules, player profiles, achievements, and an integrated AI assistant.",
    github: "https://github.com/Ayush3396/SPORTS-MANGEMENTS-WEBSITE-",
    live: null,
    ongoing: false,
    image: "/images/sports.png",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;
    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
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
        trigger: ".work-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
        pinType: !ScrollTrigger.isTouch ? "transform" : "fixed",
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      duration: 40,
      delay: 0.2,
    });
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project) => (
            <div className="work-box" key={project.index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.index}</h3>
                  <div>
                    <h4>
                      {project.name}
                      {project.ongoing && (
                        <span
                          style={{
                            marginLeft: "0.5rem",
                            fontSize: "0.6rem",
                            background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                            color: "#fff",
                            padding: "2px 7px",
                            borderRadius: "4px",
                            fontWeight: 700,
                            letterSpacing: "0.05em",
                            verticalAlign: "middle",
                            display: "inline-block",
                          }}
                        >
                          Ongoing
                        </span>
                      )}
                    </h4>
                    <p>{project.subtitle}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tags.join(", ")}</p>
                <p style={{ fontSize: "0.75rem", opacity: 0.75, marginTop: "0.3rem" }}>
                  {project.description}
                </p>
                <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.75rem", flexWrap: "wrap" }}>
                  <a
                    href={project.github}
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
                    GitHub <MdArrowOutward />
                  </a>
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="disable"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        fontSize: "0.75rem",
                        color: "#fff",
                        background: "rgba(255,255,255,0.12)",
                        border: "1px solid rgba(255,255,255,0.4)",
                        padding: "4px 10px",
                        borderRadius: "4px",
                        textDecoration: "none",
                        transition: "background 0.2s",
                      }}
                    >
                      Live <MdArrowOutward />
                    </a>
                  ) : (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        fontSize: "0.75rem",
                        color: "rgba(255,255,255,0.4)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        padding: "4px 10px",
                        borderRadius: "4px",
                      }}
                    >
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
