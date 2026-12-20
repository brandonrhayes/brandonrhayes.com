import { cloneElement, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./tooltip.scss";

// One tooltip for the whole site, in the same liquid-glass material as the
// panels. Plain React and CSS, so the page does not ship a UI library for it.
// Like the old MUI tooltip, the title also becomes the link's accessible name.
const GAP = 10;
const TIP_HEIGHT = 36;

const GlassTooltip = ({ title, placement = "bottom", children }) => {
  const [pos, setPos] = useState(null);

  const show = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (placement === "right") {
      setPos({ x: rect.right + GAP, y: rect.top + rect.height / 2, side: "right" });
      return;
    }
    // Show below by default; flip above when it would run off the screen.
    const below = rect.bottom + GAP + TIP_HEIGHT < window.innerHeight;
    setPos({
      x: rect.left + rect.width / 2,
      y: below ? rect.bottom + GAP : rect.top - GAP,
      side: below ? "below" : "above",
    });
  };
  const hide = () => setPos(null);

  // Hide on scroll and on Escape (WCAG 1.4.13: dismissible).
  useEffect(() => {
    if (!pos) return undefined;
    const onKey = (event) => event.key === "Escape" && hide();
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", hide);
      window.removeEventListener("keydown", onKey);
    };
  }, [pos]);

  const own = children.props;
  const chain = (handler, next) => (event) => {
    handler?.(event);
    next(event);
  };

  return (
    <>
      {cloneElement(children, {
        "aria-label": own["aria-label"] ?? title,
        onMouseEnter: chain(own.onMouseEnter, show),
        onMouseLeave: chain(own.onMouseLeave, hide),
        onFocus: chain(own.onFocus, show),
        onBlur: chain(own.onBlur, hide),
      })}
      {pos &&
        createPortal(
          <span
            role="tooltip"
            className={`glass-tooltip is-${pos.side}`}
            style={{ left: pos.x, top: pos.y }}
          >
            {title}
          </span>,
          document.body,
        )}
    </>
  );
};

export default GlassTooltip;
