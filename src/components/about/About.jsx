import "./about.scss";
import { useState, useEffect, useRef } from "react";
import ME2 from "../../assets/images/brandon-kilimanjaro.jpg";
import ME3 from "../../assets/images/brandon-kc-conference.jpg";
import ME4 from "../../assets/images/Brandon Talk Data To Me Color.jpg";
import ME5 from "../../assets/images/brandon-smutwood.jpg";
import ME6 from "../../assets/images/brandon-ifma-sales.jpg";
import ME7 from "../../assets/images/brandon-friends-lake.jpg";
import ME8 from "../../assets/images/brandon-summit-arms-crossed.jpg";
import ME9 from "../../assets/images/brandon-panel.jpg";
import ME10 from "../../assets/images/brandon-heli-skiing.jpg";
import TRAIN from "../../assets/images/brandon-train.jpg";
import POWDER from "../../assets/images/brandon-powder.jpg";
import HOCKEY from "../../assets/images/brandon-pond-hockey.jpg";
import LAKE from "../../assets/images/brandon-lake-friends.jpg";
import PORTRAIT from "../../assets/images/brandon-portrait.jpg";
import {
  FaUserNinja,
  FaMagic,
  FaHandsHelping,
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaChevronUp,
  FaPause,
  FaPlay,
} from "react-icons/fa";
import { paragraph } from "./About_Me";

function calculateYearsBetween(pastDate) {
  const today = new Date();
  const past = new Date(pastDate);

  // Calculate the difference in years
  let years = today.getFullYear() - past.getFullYear();

  // Adjust if the current month and day are before the past month and day
  const isBefore =
    today.getMonth() < past.getMonth() ||
    (today.getMonth() === past.getMonth() && today.getDate() < past.getDate());

  if (isBefore) {
    years--;
  }

  return years;
}

const About = () => {
  const PMDate = "2021/06/30";
  const PMYears = calculateYearsBetween(PMDate);
  const LifeLeadDate = "2013/09/01";
  const LifeLeadYears = calculateYearsBetween(LifeLeadDate);
  const coopDate = "2017/04/01";
  const ageYears = calculateYearsBetween(coopDate);

  // Carousel state
  // Follows the bio: the person, the lake he grew up on, the work,
  // the trips, and back to the people. Similar frames stay apart.
  const images = [
    { src: PORTRAIT, alt: "Brandon Hayes", position: "50% 28%" },
    { src: HOCKEY, alt: "Playing hockey on a frozen lake", position: "62% 46%" },
    { src: ME4, alt: "Talk data to me", position: "50% 15%" },
    { src: TRAIN, alt: "In the doorway of a train in Sri Lanka", position: "40% 32%" },
    {
      src: ME9,
      alt: "Moderating a panel of restaurant operators",
      position: "0% 50%",
    },
    { src: POWDER, alt: "Skiing powder through the trees", position: "50% 42%" },
    { src: LAKE, alt: "With friends on a frozen mountain lake", position: "50% 40%" },
    { src: ME3, alt: "Conference in KC" },
    { src: ME2, alt: "Kilimanjaro" },
    { src: ME6, alt: "Running Sales at IFMA" },
    { src: ME10, alt: "Heli-skiing with a friend in the mountains" },
    { src: ME8, alt: "Arms crossed on a mountain summit" },
    { src: ME7, alt: "With friends at the lake" },
    { src: ME5, alt: "Smutwood" },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [bioExpanded, setBioExpanded] = useState(false);
  // Autoplay stops for reduced-motion users, while the pointer or focus is
  // on the carousel, and for good once someone presses pause.
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hovering, setHovering] = useState(false);
  // Photos load as they come up rather than all 14 at once.
  const [loaded, setLoaded] = useState(() => new Set([0, 1]));
  const bioToggleRef = useRef(null);

  const handleHideBio = () => {
    setBioExpanded(false);
    requestAnimationFrame(() => {
      bioToggleRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  };

  // Autoplay. Any manual move (arrows, dots, swipe) holds it, and it resumes
  // after the visitor leaves it alone for a while. A mouse over the
  // carousel or keyboard focus in it also holds it. Each slide gets a full
  // interval, so autoplay never fires right after a manual move.
  const AUTOPLAY_MS = 5000;
  const RESUME_AFTER_MS = 12000;
  const [userPaused, setUserPaused] = useState(false);
  const resumeTimerRef = useRef(null);

  const pauseAutoplay = () => {
    setUserPaused(true);
    clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(
      () => setUserPaused(false),
      RESUME_AFTER_MS,
    );
  };

  useEffect(() => () => clearTimeout(resumeTimerRef.current), []);

  useEffect(() => {
    if (paused || userPaused || hovering) return;
    const timer = setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [currentIndex, paused, userPaused, hovering, images.length]);

  // Keep the current photo and both neighbours loaded.
  useEffect(() => {
    const n = images.length;
    const wanted = [
      currentIndex,
      (currentIndex + 1) % n,
      (currentIndex - 1 + n) % n,
    ];
    setLoaded((prev) =>
      wanted.every((i) => prev.has(i)) ? prev : new Set([...prev, ...wanted]),
    );
  }, [currentIndex, images.length]);

  const goToPrevious = () => {
    pauseAutoplay();
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  const goToNext = () => {
    pauseAutoplay();
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToSlide = (index) => {
    pauseAutoplay();
    setCurrentIndex(index);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    pauseAutoplay();
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNext();
    }
    if (isRightSwipe) {
      goToPrevious();
    }
  };

  return (
    <>
      <section id="about">
        <h2>About Brandon</h2>
        <p className="section__lede">I lead new products in AI and marketplaces, with results from $2M to nine figures.</p>

        <div className="container about__cards">
          <article className="about__card">
            <FaHandsHelping className="icon" />
            <h3 className="about__card-title">Organizational Leadership</h3>
            <small>
              {LifeLeadYears}+ years building products and teams. Led teams of
              20+ shipping products that scaled 500x. Presented platform
              strategy to hundreds of executives, directly funding roadmap.
              Started on warehouse floors in 2013, funded my education through
              operations. Every product decision I make accounts for people
              doing real work.
            </small>
          </article>
          <article className="about__card">
            <FaUserNinja className="icon" />
            <h3 className="about__card-title">Product Management</h3>
            <small>
              {PMYears}+ years shipping 0-to-1 products that generate revenue.
              Built AdTech platform from zero to $2M+ revenue. Drove 9-figure
              GMV impact through search redesign in 1 month. Shipped
              industry-first LLM products with 90% adoption. Led 300+ user
              interviews. Specializing in marketplace platforms, AI integration,
              and turning ambiguity into traction.
            </small>
          </article>
          <article className="about__card">
            <FaMagic className="icon" />
            <h3 className="about__card-title">Systems & Operations</h3>
            <small>
              {ageYears}+ years automating processes and scaling platforms.
              Architected platform primitives (RBAC, feature flags, dynamic
              schemas) scaling from 1 template to 10K+ requirements. Reduced
              defect rates 60% through design systems. Automated processes
              saving 50%+ staff time. Built systems that scale because I know
              what breaks when products grow.
            </small>
          </article>
        </div>

        <div className="container about__thinking">
          <h3>How I Think About Product</h3>
          <div className="about__thinking-grid">
            <p>
              Most people can point at the pain. Spotting the actual problem
              underneath it, the one worth solving, is a different skill, and
              it's the one I get hired for.
            </p>
            <p>
              Directing people who build isn't the same skill as building. I
              get in and build, with a team or, lately, directly with AI
              tools, because I don't trust a solution I haven't gotten my
              hands into.
            </p>
            <p>
              A solution that delights the customer but breaks finance,
              legal, or a legacy system isn't a solution; it's a delayed
              failure. I've spent as much time in compliance and systems
              conversations as in user interviews.
            </p>
          </div>
        </div>

        <div className="container about__container">
          <div className="about__me-wrapper">
            <div
              className="about__me"
              onPointerEnter={(e) =>
                e.pointerType === "mouse" && setHovering(true)
              }
              onPointerLeave={() => setHovering(false)}
              // Keyboard focus holds it; a mouse click's focus does not.
              onFocus={(e) =>
                e.target.matches(":focus-visible") && setHovering(true)
              }
              onBlur={() => setHovering(false)}
            >
              <div className="about__carousel">
                <div
                  className="about__carousel-container"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  {images.map((image, index) => (
                    <div
                      key={index}
                      className={`about__carousel-slide ${
                        index === currentIndex ? "active" : ""
                      }`}
                    >
                      <div className="about__me-image">
                        <img
                          src={loaded.has(index) ? image.src : undefined}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                          style={
                            image.position
                              ? { objectPosition: image.position }
                              : undefined
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Indicator Dots */}
                <div className="about__carousel-indicators">
                  <button
                    type="button"
                    className="about__carousel-pause"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                  >
                    {paused ? <FaPlay /> : <FaPause />}
                  </button>
                  {images.map((_, index) => (
                    <button
                      type="button"
                      key={index}
                      className={`about__carousel-indicator ${
                        index === currentIndex ? "active" : ""
                      }`}
                      onClick={() => goToSlide(index)}
                      aria-label={`Show photo ${index + 1} of ${images.length}`}
                      aria-current={index === currentIndex ? "true" : undefined}
                    />
                  ))}
                </div>
              </div>

              {/* Navigation Buttons - Outside carousel to allow overflow */}
              <button
                type="button"
                className="about__carousel-btn about__carousel-btn--prev"
                onClick={goToPrevious}
                aria-label="Previous image"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className="about__carousel-btn about__carousel-btn--next"
                onClick={goToNext}
                aria-label="Next image"
              >
                <FaChevronRight />
              </button>
            </div>

            <p className="about__caption">
              I build products, travel a lot, and invest in people and companies.
            </p>
          </div>
          <div className="panel-wrapper">
            {!bioExpanded ? (
              <button
                ref={bioToggleRef}
                type="button"
                className="show btn2"
                onClick={() => setBioExpanded(true)}
              >
                Continue Reading <FaChevronDown />
              </button>
            ) : (
              <button
                ref={bioToggleRef}
                type="button"
                className="hide btn2"
                onClick={handleHideBio}
              >
                Hide <FaChevronUp />
              </button>
            )}
            <div className={`paragraph ${bioExpanded ? "expanded" : ""}`}>
              {" "}
              {paragraph
                .trim()
                .split("\n\n") // split by paragraph breaks
                .map(
                  (
                    p,
                    idx, // map each to a <p>
                  ) => (
                    <p key={idx}>{p}</p>
                  ),
                )}
            </div>
            <div className="fade"></div>
            <a href="#contact" className="btn btn-primary">
              Email me
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
