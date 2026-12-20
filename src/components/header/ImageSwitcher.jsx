import { useState, useEffect } from "react";
import { FaPause, FaPlay } from "react-icons/fa";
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
  // Rotation stops for reduced-motion users and once someone presses pause.
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // Rotate every 4 seconds unless paused or hovered.
  useEffect(() => {
    if (paused || isHovered) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [paused, isHovered]);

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
          className={`header-image ${index === currentImage ? "active" : ""} ${
            isHovered ? "hovered" : ""
          }`}
        />
      ))}

      <div className="header-image-indicators">
        <button
          type="button"
          className="header-image-pause"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play photo rotation" : "Pause photo rotation"}
        >
          {paused ? <FaPlay /> : <FaPause />}
        </button>
        {images.map((image, index) => (
          <button
            type="button"
            key={index}
            className={`header-image-indicator ${
              index === currentImage ? "active" : ""
            }`}
            onClick={() => setCurrentImage(index)}
            aria-label={`Show photo ${index + 1} of ${images.length}`}
            aria-current={index === currentImage ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageSwitcher;
