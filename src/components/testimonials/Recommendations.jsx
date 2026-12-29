import "./testimonials.scss";
import { useState, useRef, useEffect } from "react";
import { testimonials } from "./testimonials.js";
import {
  FaAngleRight,
  FaAngleLeft,
  FaLinkedin,
  FaRegFileAlt,
  FaUserNinja,
  FaChevronDown,
  FaPause,
  FaPlay,
} from "react-icons/fa";

// Letters are long, so each one stays up for 9 seconds.
const AUTOPLAY_MS = 9000;

// Phones show the current dot and three on each side.
const DOTS_EACH_SIDE = 3;

// Steps from the current dot to this one, the short way round, so the first
// and last dots sit next to each other. Hidden dots all wait one step past
// the visible ones, or they would widen the page on small phones.
const dotOffset = (index, current, total) => {
  const half = Math.floor(total / 2);
  const offset = ((index - current + half + total) % total) - half;
  const limit = DOTS_EACH_SIDE + 1;
  return Math.max(-limit, Math.min(limit, offset));
};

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
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable region must be focusable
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
  // The card a dot or autoplay is scrolling to, so the cards passed on the
  // way don't each become the current one.
  const scrollTargetRef = useRef(null);
  const total = testimonials.length;
  const [cardWidth, setCardWidth] = useState(0);
  const sectionRef = useRef(null);
  // Autoplay, like the About photos: off for reduced motion, held while the
  // pointer or focus is on the carousel or it is off screen, and stopped for
  // good by the pause button.
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);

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

  const goToSlide = (index) => {
    setCurrentIndex(index);
    // On touch layouts the cards scroll natively: scroll that row to the
    // card, sideways only, so the page itself never moves.
    const track = trackRef.current;
    const card = track?.children[index];
    if (!card || window.innerWidth > 1024) return;
    scrollTargetRef.current = index;
    const scroller =
      track.scrollWidth > track.clientWidth ? track : track.parentElement;
    scroller.scrollTo({
      left: card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
  };
  const prevSlide = () =>
    goToSlide(currentIndex === 0 ? total - 1 : currentIndex - 1);
  const nextSlide = () =>
    goToSlide(currentIndex === total - 1 ? 0 : currentIndex + 1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || hovering || !inView) return;
    const timer = setTimeout(
      () => goToSlide(currentIndex === total - 1 ? 0 : currentIndex + 1),
      AUTOPLAY_MS,
    );
    return () => clearTimeout(timer);
    // goToSlide only reads refs and the index passed in.
  }, [currentIndex, paused, hovering, inView, total]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      if (window.innerWidth > 1024) return; // only mobile
      // The current card is the one nearest the middle of the row.
      const middle = track.scrollLeft + track.clientWidth / 2;
      const distances = [...track.children].map((card) =>
        Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle),
      );
      const index = distances.indexOf(Math.min(...distances));

      if (scrollTargetRef.current !== null) {
        if (index !== scrollTargetRef.current) return;
        scrollTargetRef.current = null;
      }
      setCurrentIndex(index);
    };
    // A swipe takes over from any scroll still running.
    const handleUserScroll = () => {
      scrollTargetRef.current = null;
    };

    track.addEventListener("scroll", handleScroll);
    track.addEventListener("touchstart", handleUserScroll, { passive: true });
    track.addEventListener("wheel", handleUserScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      track.removeEventListener("touchstart", handleUserScroll);
      track.removeEventListener("wheel", handleUserScroll);
    };
  }, []);

  return (
    <div className="recommendations">
      <section id="testimonials">
        <h2>Testimonials</h2>
        <p className="section__lede">My impact is best measured in the words of others</p>

        {/* Carousel Wrapper */}
        <div
          ref={sectionRef}
          className="recommendations__carousel-wrapper"
          style={{ position: "relative" }}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
          // A touch means someone is reading or swiping: stop moving.
          onTouchStart={() => setHovering(true)}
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
                        alt=""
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
                      <p className="recommendations__card__company">
                        {rec.company}
                      </p>
                      <p className="recommendations__card__meta">
                        {rec.relationship} · {rec.date}
                      </p>
                    </div>

                    {rec.sourceType === "linkedin" ? (
                      <a
                        href={rec.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn2 recommendations__card__source"
                      >
                        <FaLinkedin aria-hidden="true" /> Read on LinkedIn
                      </a>
                    ) : rec.sourceType === "file" ? (
                      <a
                        href={rec.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn2 recommendations__card__source"
                      >
                        <FaRegFileAlt aria-hidden="true" /> Read full letter (PDF)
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
          <button
            type="button"
            className="recommendations__pause"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play testimonials" : "Pause testimonials"}
          >
            {paused ? <FaPlay /> : <FaPause />}
          </button>
          <div className="recommendations__dots-list">
            {testimonials.map((rec, index) => {
              const offset = dotOffset(index, currentIndex, total);
              const distance = Math.abs(offset);
              return (
                <button
                  type="button"
                  key={index}
                  className={`recommendations__dots-dot ${
                    index === currentIndex ? "active" : ""
                  } ${distance > DOTS_EACH_SIDE ? "far" : ""}`}
                  style={{ "--offset": offset, "--distance": distance }}
                  onClick={() => goToSlide(index)}
                  aria-label={`Show testimonial from ${rec.name}`}
                  aria-current={index === currentIndex ? "true" : undefined}
                />
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Recommendations;
