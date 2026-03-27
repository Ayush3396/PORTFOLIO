import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/ProfileCard.css";

gsap.registerPlugin(ScrollTrigger);

const ProfileCard = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Initial Load Animation with ScrollTrigger
    const ctx = gsap.context(() => {
      // Entry animation
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.8, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
          onComplete: () => {
            // Floating Effect loop - starts after entry animation finishes
            gsap.to(imageRef.current, {
              y: -15,
              duration: 3,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            });
          }
        }
      );
    }, containerRef);

    return () => ctx.revert(); // Cleanup GSAP animations
  }, []);

  const handleMouseEnter = () => {
    gsap.to(imageRef.current, {
      scale: 1.05,
      rotation: 2.5,
      duration: 0.4,
      ease: "power2.out",
      boxShadow: "0 0 35px rgba(170, 66, 255, 0.7)"
    });
  };

  const handleMouseLeave = () => {
    gsap.to(imageRef.current, {
      scale: 1,
      rotation: 0,
      duration: 0.4,
      ease: "power2.out",
      boxShadow: "0 0 15px rgba(170, 66, 255, 0.3)"
    });
  };

  return (
    <div className="profile-card-container" ref={containerRef}>
      <div 
        className="profile-image-wrapper"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <img 
          ref={imageRef}
          src="/images/profile.jpeg" 
          alt="Ayush Kumar" 
          className="profile-image" 
        />
      </div>
    </div>
  );
};

export default ProfileCard;
