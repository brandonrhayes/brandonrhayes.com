import React, { useState, useEffect, useRef } from "react";
import "./header.scss";
// Each photo is pre-cropped to the window's 6:7 shape so the shoulders
// reach both edges and the cut-out runs off the bottom of the frame.
import SUIT from "../../assets/images/hero-suit.png";
import JACKET from "../../assets/images/hero-jacket.png";
import MOUNTAIN from "../../assets/images/hero-mountain.png";

function ImageSwitcher() {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const intervalRef = useRef(null);

  const images = [
    { src: SUIT, alt: "Brandon Hayes in a suit" },
    { src: JACKET, alt: "Brandon in a ski jacket, arms crossed" },
    { src: MOUNTAIN, alt: "Brandon on top of a mountain" },
  ];

  // Auto-rotation every 4 seconds
  useEffect(() => {
    if (!isHovered) {
      intervalRef.current = setInterval(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
      }, 4000); // 4 seconds
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isHovered]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    // Pause auto-rotation and switch to the other image on hover
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Resume auto-rotation when mouse leaves
  };

  const handleDotClick = (index) => {
    setCurrentImage(index);
    // Reset the interval when manually switching
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  return (
    <div
      className="image-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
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

      {/* Indicator dots */}
      <div className="header-image-indicators">
        {images.map((_, index) => (
          <button
            key={index}
            className={`header-image-indicator ${
              index === currentImage ? "active" : ""
            }`}
            onClick={() => handleDotClick(index)}
            aria-label={`Show image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageSwitcher;
