import "./testimonials.scss";
import { useState, useRef, useEffect } from "react";
import { testimonials } from "./testimonials.js";
import {
  FaAngleRight,
  FaAngleLeft,
  FaLinkedin,
  FaCloudDownloadAlt,
  FaUserNinja,
  FaChevronDown,
} from "react-icons/fa";

// The scrollable letter text with a fade that follows the scroll.
// Defined outside Recommendations so a slide change does not remount it
// and reset the reader's scroll position.
const RecommendationsText = ({ text, name }) => {
  const textRef = useRef(null);
  const [fadeStyle, setFadeStyle] = useState({
    maskImage: "none",
    WebkitMaskImage: "none",
  });
  const [hasMore, setHasMore] = useState(false);

  const handleScroll = () => {
    const el = textRef.current;
    if (!el) return;

    const scrollable = el.scrollHeight > el.clientHeight;
    if (!scrollable) {
      // No scroll → no fade
      setFadeStyle({ maskImage: "none", WebkitMaskImage: "none" });
      setHasMore(false);
      return;
    }

    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    if (atBottom) {
      // Remove fade completely when at bottom
      setFadeStyle({ maskImage: "none", WebkitMaskImage: "none" });
      setHasMore(false);
      return;
    }

    // Dynamically adjust fade based on scroll position
    const scrollFraction = el.scrollTop / (el.scrollHeight - el.clientHeight);
    const startPercent = 90 - scrollFraction * 50; // adjust fade start dynamically
    const mask = `linear-gradient(to bottom, black ${startPercent}%, transparent 100%)`;

    setFadeStyle({
      WebkitMaskImage: mask,
      maskImage: mask,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskSize: "100% 100%",
      maskSize: "100% 100%",
    });
    setHasMore(true);
  };

  useEffect(() => handleScroll(), [text]);

  return (
    <div className="recommendations__card__text-wrapper">
      <div
        ref={textRef}
        className="recommendations__card__text"
        onScroll={handleScroll}
        // Long letters scroll; tabIndex lets keyboard users scroll them too.
        tabIndex={0}
        role="region"
        aria-label={`Recommendation from ${name}`}
        style={fadeStyle}
      >
        {text
          .trim()
          .split("\n\n")
          .map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
      </div>
      {hasMore && (
        <FaChevronDown
          className="recommendations__card__more-indicator"
          aria-hidden="true"
        />
      )}
    </div>
  );
};

const Recommendations = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef(null);
  const cardRef = useRef(null);
  const total = testimonials.length;
  const [cardWidth, setCardWidth] = useState(0);

  // Measure card width dynamically including margin/gap
  useEffect(() => {
    const updateWidth = () => {
      if (cardRef.current && trackRef.current) {
        const gap = parseFloat(getComputedStyle(trackRef.current).gap) || 0;
        setCardWidth(cardRef.current.offsetWidth + gap);
      }
    };

    updateWidth(); // run once on mount
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []); // empty deps, refs are stable

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  const nextSlide = () =>
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  const goToSlide = (index) => {
    setCurrentIndex(index);
    // On touch layouts the track scrolls natively; move it to the card.
    if (window.innerWidth <= 1024) {
      trackRef.current?.children[index]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      if (window.innerWidth > 1024) return; // only mobile
      const scrollLeft = track.scrollLeft;
      const width = cardRef.current?.offsetWidth || 1;
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const fullWidth = width + gap;

      const index = Math.round(scrollLeft / fullWidth);
      setCurrentIndex(index);
    };

    track.addEventListener("scroll", handleScroll);
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="recommendations">
      <section id="testimonials">
        <h2>Testimonials</h2>
        <p className="section__lede">Our impact is best measured in the words of others</p>

        {/* Carousel Wrapper */}
        <div
          className="recommendations__carousel-wrapper"
          style={{ position: "relative" }}
        >
          {/* Carousel Track */}
          <div className="recommendations__carousel">
            <div
              className="recommendations__track"
              ref={trackRef}
              style={
                window.innerWidth > 1024
                  ? {
                      transform: `translateX(-${currentIndex * cardWidth}px)`,
                      transition: "transform 0.5s ease-in-out",
                    }
                  : {}
              }
            >
              {testimonials.map((rec, index) => (
                <div
                  className="recommendations__card"
                  key={index}
                  ref={index === 0 ? cardRef : null}
                >
                  <RecommendationsText text={rec.text} name={rec.name} />

                  <div className="recommendations__card__who">
                    {rec.avatar ? (
                      <img
                        src={rec.avatar}
                        alt={rec.name}
                        className="recommendations__card__avatar"
                      />
                    ) : (
                      <div className="recommendations__card__avatar recommendations__card__avatar--fallback">
                        <FaUserNinja />
                      </div>
                    )}
                    <div className="recommendations__card__info">
                      <h3 className="recommendations__card__name">
                        {rec.name}
                      </h3>
                      <p className="recommendations__card__role">
                        {rec.role}
                      </p>
                      <p className="recommendations__card__relationship">
                        {rec.relationship}
                      </p>
                      <p className="recommendations__card__date">{rec.date}</p>
                    </div>

                    {rec.sourceType === "linkedin" ? (
                      <a
                        href={rec.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn2 recommendations__card__source"
                      >
                        <FaLinkedin /> {rec.source}
                      </a>
                    ) : rec.sourceType === "file" ? (
                      <a
                        href={rec.sourceUrl}
                        download
                        className="btn2 recommendations__card__source"
                      >
                        <FaCloudDownloadAlt /> {rec.source}
                      </a>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nav Arrows */}
          <div className="recommendations__nav">
            <button
              type="button"
              className="recommendations__nav-arrow left-arrow"
              onClick={prevSlide}
              aria-label="Previous testimonial"
            >
              <FaAngleLeft />
            </button>
            <button
              type="button"
              className="recommendations__nav-arrow right-arrow"
              onClick={nextSlide}
              aria-label="Next testimonial"
            >
              <FaAngleRight />
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="recommendations__dots">
          {testimonials.map((rec, index) => (
            <button
              type="button"
              key={index}
              className={`recommendations__dots-dot ${
                index === currentIndex ? "active" : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Show testimonial from ${rec.name}`}
              aria-current={index === currentIndex ? "true" : undefined}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Recommendations;
