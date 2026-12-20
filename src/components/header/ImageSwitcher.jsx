import { useState, useEffect } from "react";
import "./header.scss";
// Each photo is pre-cropped to the window's 6:7 shape so the shoulders
// reach both edges and the cut-out runs off the bottom of the frame.
import SERIOUS from "../../assets/images/hero-serious.webp";
import SETBACK from "../../assets/images/hero-setback.webp";

const images = [
  { src: SERIOUS, alt: "Brandon Hayes" },
  { src: SETBACK, alt: "Brandon in a ski jacket, arms crossed" },
];

function ImageSwitcher() {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  // No controls on the hero: it rotates on its own, holds while hovered,
  // and stays still for reduced-motion users.
  const [reducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // Rotate every 4 seconds unless hovered.
  useEffect(() => {
    if (reducedMotion || isHovered) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [reducedMotion, isHovered]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    // Hovering shows the other photo.
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className="image-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      {images.map((image, index) => (
        <img
          key={index}
          src={image.src}
          alt={image.alt}
          fetchPriority={index === 0 ? "high" : "low"}
          className={`header-image ${index === currentImage ? "active" : ""} ${
            isHovered ? "hovered" : ""
          }`}
        />
      ))}
    </div>
  );
}

export default ImageSwitcher;
