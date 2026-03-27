import { useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { MdArrowOutward, MdClose } from "react-icons/md";
import "./styles/SkillsDrawer.css";

const skills = [
  {
    category: "Frontend",
    color: "#aa42ff",
    items: [
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 80 },
      { name: "TypeScript", level: 82 },
      { name: "JavaScript", level: 92 },
      { name: "HTML & CSS", level: 95 },
      { name: "Tailwind CSS", level: 85 },
      { name: "GSAP", level: 78 },
    ],
  },
  {
    category: "Backend",
    color: "#6c63ff",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 87 },
      { name: "REST APIs", level: 88 },
      { name: "JWT Auth", level: 80 },
      { name: "PHP", level: 65 },
      { name: "Python", level: 70 },
    ],
  },
  {
    category: "Database",
    color: "#9333ea",
    items: [
      { name: "MongoDB", level: 84 },
      { name: "MySQL", level: 78 },
    ],
  },
  {
    category: "Tools & Design",
    color: "#7c3aed",
    items: [
      { name: "Git & GitHub", level: 90 },
      { name: "Figma", level: 72 },
      { name: "Responsive Design", level: 90 },
      { name: "UI/UX Principles", level: 75 },
    ],
  },
];

interface Props {
  onClose: () => void;
}

const SkillsDrawer = ({ onClose }: Props) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    const bars = drawerRef.current?.querySelectorAll(".sd-bar-fill");
    if (bars) {
      gsap.to(bars, { width: "0%", duration: 0.3, stagger: 0.02, ease: "power2.in" });
    }
    gsap.to(drawerRef.current, {
      x: "100%",
      duration: 0.5,
      ease: "power3.in",
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.4,
      onComplete: onClose,
    });
  };

  // Entrance animation on mount
  const handleDrawerRef = (el: HTMLDivElement | null) => {
    if (!el) return;
    (drawerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    gsap.fromTo(el, { x: "100%" }, { x: "0%", duration: 0.6, ease: "power3.out" });
    gsap.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.4 }
    );
    // Animate skill bars after drawer opens
    setTimeout(() => {
      const bars = el.querySelectorAll<HTMLElement>(".sd-bar-fill");
      bars.forEach((bar) => {
        const target = bar.dataset.level + "%";
        gsap.fromTo(bar, { width: "0%" }, { width: target, duration: 1.2, ease: "power3.out", delay: 0.1 });
      });
      gsap.fromTo(
        el.querySelectorAll(".sd-skill-row"),
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, stagger: 0.04, duration: 0.5, ease: "power2.out" }
      );
      gsap.fromTo(
        el.querySelectorAll(".sd-category"),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: "power2.out" }
      );
    }, 400);
  };

  return createPortal(
    <div className="sd-overlay" ref={overlayRef} onClick={(e) => { if (e.target === overlayRef.current) handleClose(); }}>
      <div className="sd-drawer" ref={handleDrawerRef}>
        {/* Header */}
        <div className="sd-header">
          <div>
            <h2 className="sd-title">My <span>Skills</span></h2>
            <p className="sd-subtitle">A breakdown of what I know and how well I know it.</p>
          </div>
          <button className="sd-close" onClick={handleClose} data-cursor="disable">
            <MdClose />
          </button>
        </div>

        {/* Skill Categories */}
        <div className="sd-body">
          {skills.map((group) => (
            <div className="sd-category" key={group.category}>
              <h4 className="sd-cat-title" style={{ color: group.color }}>
                {group.category} <MdArrowOutward />
              </h4>
              <div className="sd-skill-list">
                {group.items.map((skill) => (
                  <div className="sd-skill-row" key={skill.name}>
                    <div className="sd-skill-meta">
                      <span className="sd-skill-name">{skill.name}</span>
                      <span className="sd-skill-pct">{skill.level}%</span>
                    </div>
                    <div className="sd-bar-track">
                      <div
                        className="sd-bar-fill"
                        data-level={skill.level}
                        style={{ background: group.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default SkillsDrawer;
