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
              {LifeLeadYears}+ years leading people, starting on warehouse floors in 2013 to pay for my education. I&apos;ve led teams of 20+ that shipped products which scaled 500x. My platform strategy, presented to hundreds of executives, funded the roadmap. Every product decision I make accounts for the people doing the work.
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
              {PMYears}+ years shipping 0→1 products that make money. I built an ad-tech platform from zero to $2M+ in revenue. A search redesign I shipped in one month drove 9-figure GMV impact. I launched industry-first LLM products that reached 90% adoption and led 300+ user interviews. I specialize in marketplace platforms and AI.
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
              {ageYears}+ years automating processes and scaling platforms. I designed the platform building blocks (permissions, feature flags, dynamic schemas) that took one template to 10K+ requirements. Design systems cut defect rates by 60%, and automation saved 50%+ of staff time. I turned 10+ scattered feedback streams into one scored backlog. I know what breaks when a product grows, so I build for it early.
            </small>
          </article>
        </div>

        <div className="container about__thinking">
          <h3>How I Think About Product</h3>
          <div className="about__thinking-grid">
            <p>
              <strong className="about__thinking-lead">Find the real problem</strong>
              Most people can point at the pain. Spotting the actual problem
              underneath it, the one worth solving, is a different skill, and
              it&apos;s the one I get hired for.
            </p>
            <p>
              <strong className="about__thinking-lead">Build to stay honest</strong>
              Directing people who build is a different skill from building. I still build, with a team or, lately, with AI tools, because I don&apos;t trust a solution I haven&apos;t had my hands in. This year that meant shipping thousands of lines of production code.
            </p>
            <p>
              <strong className="about__thinking-lead">Solve for the whole system</strong>
              A solution that delights customers but breaks finance, legal or a legacy system is a delayed failure. I&apos;ve spent as much time in compliance and systems conversations as in user interviews.
            </p>
            <p>
              <strong className="about__thinking-lead">Plan for the second effect</strong>
              Every launch has a second and third effect. Before I ship, I ask who gets more support tickets, which metric starts getting gamed, and what the team will have to maintain a year from now. The feature is the first effect. The rest decide whether it works. Letting teams choose when a daily digest arrived cut opt-outs by almost two-thirds.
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
