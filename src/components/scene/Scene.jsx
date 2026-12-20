import { useEffect, useRef, useState } from "react";
import "./scene.scss";

// One full-width spot where two renders blend into each other. They share
// the same camera, so the lettering holds still while the scene changes.
// Where the browser supports scroll timelines, scrolling drives the blend
// (and scrolling back reverses it). Elsewhere the scene swaps each time it
// scrolls back into view.
const Scene = ({ first, second }) => {
  const ref = useRef(null);
  const [swapped, setSwapped] = useState(false);

  useEffect(() => {
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline: view()") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let wasVisible = false;
    let seen = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisible) {
          if (seen) setSwapped((s) => !s);
          seen = true;
        }
        wasVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`scene${swapped ? " scene--swapped" : ""}`}>
      <img className="scene__glow" src={first.srcSmall} alt="" aria-hidden="true" />
      <div className="scene__frame">
        <img
          className="scene__image"
          src={second.src}
          srcSet={`${second.srcSmall} 1200w, ${second.src} 2400w`}
          sizes="(min-width: 1800px) 1800px, 100vw"
          alt={second.alt}
          loading="lazy"
          decoding="async"
        />
        <img
          className="scene__image scene__image--over"
          src={first.src}
          srcSet={`${first.srcSmall} 1200w, ${first.src} 2400w`}
          sizes="(min-width: 1800px) 1800px, 100vw"
          alt={first.alt}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
};

export default Scene;
