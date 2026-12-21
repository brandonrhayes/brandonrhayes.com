import "./about.scss";
import { useState, useEffect, useRef } from "react";
import ME2 from "../../assets/images/brandon-kilimanjaro.webp";
import ME3 from "../../assets/images/brandon-kc-conference.webp";
import ME4 from "../../assets/images/Brandon Talk Data To Me Color.webp";
import ME5 from "../../assets/images/brandon-smutwood.webp";
import ME6 from "../../assets/images/brandon-ifma-sales.webp";
import ME7 from "../../assets/images/brandon-friends-lake.webp";
import ME8 from "../../assets/images/brandon-summit-arms-crossed.webp";
import ME9 from "../../assets/images/brandon-panel.webp";
import ME10 from "../../assets/images/brandon-heli-skiing.webp";
import TRAIN from "../../assets/images/brandon-train.webp";
import POWDER from "../../assets/images/brandon-powder.webp";
import HOCKEY from "../../assets/images/brandon-pond-hockey.webp";
import LAKE from "../../assets/images/brandon-lake-friends.webp";
import PORTRAIT from "../../assets/images/brandon-portrait.webp";
import {
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaChevronUp,
  FaPause,
  FaPlay,
} from "react-icons/fa";
import { PiUsersThree, PiRocketLaunch, PiGearSix } from "react-icons/pi";
import { paragraph } from "./About_Me";

const About = () => {
  // Carousel state
  // Follows the bio: the person, the lake he grew up on, the work,
  // the trips, and back to the people. Similar frames stay apart.
  const images = [
    { src: PORTRAIT, alt: "Brandon Hayes", position: "50% 28%" },
    { src: HOCKEY, alt: "Playing hockey on a frozen lake", position: "62% 46%" },
    { src: ME4, alt: "In a \"Talk data to me\" T-shirt, holding a coffee", position: "50% 15%" },
    { src: TRAIN, alt: "In the doorway of a train in Sri Lanka", position: "40% 32%" },
    {
      src: ME9,
      alt: "Moderating a panel of restaurant operators",
      position: "0% 50%",
    },
    { src: POWDER, alt: "Skiing powder through the trees", position: "50% 42%" },
    { src: LAKE, alt: "With friends on a frozen mountain lake", position: "50% 40%" },
    { src: ME3, alt: "With the Kansas City Chiefs mascot at a trade show" },
    { src: ME2, alt: "Holding a Cut+Dry banner on the summit of Kilimanjaro" },
    { src: ME6, alt: "Running the Cut+Dry booth at IFMA" },
    { src: ME10, alt: "Heli-skiing with a friend in the mountains" },
    { src: ME8, alt: "Arms crossed on a mountain summit" },
    { src: ME7, alt: "Dressed up with two friends beside a lake" },
    { src: ME5, alt: "On a ridge near Smutwood Peak, above alpine lakes" },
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
  const neighbourCount = images.length;
  const wantedIndexes = [
    currentIndex,
    (currentIndex + 1) % neighbourCount,
    (currentIndex - 1 + neighbourCount) % neighbourCount,
  ];
  if (!wantedIndexes.every((index) => loaded.has(index))) {
    setLoaded(new Set([...loaded, ...wantedIndexes]));
  }
  // The dot strip shows the current photo and two on each side. When the
  // photo changes, the strip slides one step the way it moved.
  const [dotWindow, setDotWindow] = useState({ index: 0, step: 0 });
  if (dotWindow.index !== currentIndex) {
    const forward = (currentIndex - dotWindow.index + neighbourCount) % neighbourCount;
    setDotWindow({
      index: currentIndex,
      step: forward <= neighbourCount / 2 ? 1 : -1,
    });
  }
  // Slide the strip with the Web Animations API rather than remounting it,
  // so a keyboard user's focus stays on the dot they pressed.
  const dotsRef = useRef(null);
  useEffect(() => {
    const strip = dotsRef.current;
    if (!strip || !dotWindow.step) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    strip.animate(
      [{ transform: `translateX(${dotWindow.step * 24}px)` }, { transform: "none" }],
      { duration: 450, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
  }, [dotWindow]);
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
        <h2>About Me</h2>

        <div className="container about__cards">
          <article className="about__card">
            <p className="about__card-stat">
              <span className="about__card-number">500x</span>
              <span className="about__card-label">growth on products my teams shipped</span>
            </p>
            <h3 className="about__card-title">
              <PiUsersThree className="about__card-icon" aria-hidden="true" />
              Organizational Leadership
            </h3>
            <small>
              I’ve led people since 2013, starting on warehouse floors to pay for school. At Cut+Dry I ran a six-person product pod with hiring authority and got 20+ stakeholders behind one partner launch, which pulled the ad roadmap forward a year. I set the strategy, then stay close enough to the work to change it.
            </small>
          </article>
          <article className="about__card">
            <p className="about__card-stat">
              <span className="about__card-number">$2M+</span>
              <span className="about__card-label">ad-tech revenue, built from zero</span>
            </p>
            <h3 className="about__card-title">
              <PiRocketLaunch className="about__card-icon" aria-hidden="true" />
              Product Management
            </h3>
            <small>
              I ship 0→1 products that make money. A search redesign I took from build to full launch in one month drove 9-figure GMV impact. I launched an industry-first LLM sales agent that reached 90% adoption. In 2026 I took an AI assistant for restaurant teams from idea to production in one quarter. It answers 80% of questions on its own, and 48% of users come back.
            </small>
          </article>
          <article className="about__card">
            <p className="about__card-stat">
              <span className="about__card-number">60%</span>
              <span className="about__card-label">fewer defects from design systems I built</span>
            </p>
            <h3 className="about__card-title">
              <PiGearSix className="about__card-icon" aria-hidden="true" />
              Systems & Operations
            </h3>
            <small>
              I ship small, then scale what works. In 2026 I replaced a 1.8-star Android app: it went from under a third of what the iPad app could do to three-quarters, and the share of restaurants using it each week rose 4.4 points above the old app. At Cut+Dry, I built the schemas and transaction engine behind 10K+ categories and 1.2M+ rewards, and the syndication engine that moved 1M+ products across a three-sided marketplace.
            </small>
          </article>
        </div>

        <div className="container about__thinking">
          <h3>How I Think About Product</h3>
          <div className="about__thinking-grid">
            <p>
              <strong className="about__thinking-lead">Find the real problem</strong>
              Most people can point at the pain. My job is finding the problem underneath it. At Cut+Dry our ads product wasn’t getting used. 100+ interviews and the usage data pointed past the ads to the product data under them, so we pivoted to fix that first. It became the foundation that made monetization work.
            </p>
            <p>
              <strong className="about__thinking-lead">Build to stay honest</strong>
              I’d rather prove an idea than describe it. Building shows me the trade-offs before they get expensive. I work AI-native, and at Cut+Dry and OpenTable it took my teams’ build cycles from weeks to days. On our AI assistant I owned the requirements, the front end and the tests that grade its answers, so the one engineer on the product could stay on the agent.
            </p>
            <p>
              <strong className="about__thinking-lead">Solve for the whole system</strong>
              A solution that delights customers but breaks finance, legal or a legacy system is a delayed failure. AI raises the stakes. Before our assistant went live, I set its release gates from scratch: kill switches, allowlists, and a rule that every failure we catch becomes a permanent test. That’s how we shipped in one quarter without betting the brand on it.
            </p>
            <p>
              <strong className="about__thinking-lead">Plan for the second effect</strong>
              Every launch has a second and third effect. Before I ship, I ask who gets more support tickets, which metric gets gamed, and what the team maintains a year from now. When I let restaurants choose when their daily digest arrived, opt-outs fell from 22% to 8%, and 86% kept it on after a month.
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
                  <div className="about__carousel-dots" ref={dotsRef}>
                    {[-2, -1, 0, 1, 2].map((offset) => {
                      const index = (currentIndex + offset + images.length) % images.length;
                      return (
                        <button
                          type="button"
                          key={offset}
                          className={`about__carousel-indicator about__carousel-indicator--${Math.abs(offset)}`}
                          onClick={() => {
                            goToSlide(index);
                            // The chosen photo moves to the middle dot, so focus follows it.
                            requestAnimationFrame(() => dotsRef.current?.children[2]?.focus());
                          }}
                          aria-label={`Show photo ${index + 1} of ${images.length}`}
                          aria-current={offset === 0 ? "true" : undefined}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Navigation Buttons - Outside carousel to allow overflow */}
              <button
                type="button"
                className="about__carousel-btn about__carousel-btn--prev"
                onClick={goToPrevious}
                aria-label="Previous photo"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className="about__carousel-btn about__carousel-btn--next"
                onClick={goToNext}
                aria-label="Next photo"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
          <div className="panel-wrapper">
            {!bioExpanded ? (
              <button
                ref={bioToggleRef}
                type="button"
                className="show btn2"
                onClick={() => setBioExpanded(true)}
              >
                Read more <FaChevronDown />
              </button>
            ) : (
              <button
                ref={bioToggleRef}
                type="button"
                className="hide btn2"
                onClick={handleHideBio}
              >
                Show less <FaChevronUp />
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
            <a href="mailto:hello@brandonrhayes.com" className="btn btn-primary">
              Email me
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
