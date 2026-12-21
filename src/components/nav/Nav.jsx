import { useState, useEffect, useRef } from "react";
import GlassTooltip from "../tooltip/GlassTooltip";
import "./nav.scss";
import { FaHome } from "react-icons/fa";
import { FaUserAstronaut, FaHandHoldingHeart } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";
import { FaCommentDots } from "react-icons/fa";

const Nav = () => {
  const [activeNav, setActiveNav] = useState("#");
  // After a click, hold the clicked item until the smooth scroll settles,
  // so the highlight doesn't run through every section on the way.
  const clickLock = useRef(null);
  const choose = (hash) => {
    setActiveNav(hash);
    clearTimeout(clickLock.current);
    clickLock.current = setTimeout(() => (clickLock.current = null), 1200);
  };

  // Highlight the section in view. A section counts once its top passes
  // 40% of the way down the screen; at the very bottom, Contact wins even
  // if it's too short to get there.
  useEffect(() => {
    const ids = ["about", "experience", "testimonials", "services", "contact"];
    let frame = 0;
    const update = () => {
      frame = 0;
      if (clickLock.current) return;
      const line = window.innerHeight * 0.4;
      let current = "#";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = `#${id}`;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = "#contact";
      setActiveNav(current);
    };
    const onScroll = () => {
      // Keep extending the hold while the click's scroll is still moving.
      if (clickLock.current) {
        clearTimeout(clickLock.current);
        clickLock.current = setTimeout(() => {
          clickLock.current = null;
          update();
        }, 150);
        return;
      }
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(clickLock.current);
    };
  }, []);


  return (
    <nav>
      <GlassTooltip title="Home">
        <a
          href="/#"
          onClick={() => choose("#")}
          className={activeNav === "#" ? "active" : ""}
          aria-current={activeNav === "#" ? "location" : undefined}
        >
          <FaHome size={25} />
          <span className="nav__label">Home</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="About">
        <a
          href="#about"
          onClick={() => choose("#about")}
          className={activeNav === "#about" ? "active" : ""}
          aria-current={activeNav === "#about" ? "location" : undefined}
        >
          <FaUserAstronaut size={25} />
          <span className="nav__label">About</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="Experience">
        <a
          href="#experience"
          onClick={() => choose("#experience")}
          className={activeNav === "#experience" ? "active" : ""}
          aria-current={activeNav === "#experience" ? "location" : undefined}
        >
          <FaUserGraduate size={25} />
          <span className="nav__label">Experience</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="Testimonials">
        <a
          href="#testimonials"
          onClick={() => choose("#testimonials")}
          className={activeNav === "#testimonials" ? "active" : ""}
          aria-current={activeNav === "#testimonials" ? "location" : undefined}
        >
          <FaHandHoldingHeart size={25} />
          <span className="nav__label">Testimonials</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="Services">
        <a
          href="#services"
          onClick={() => choose("#services")}
          className={activeNav === "#services" ? "active" : ""}
          aria-current={activeNav === "#services" ? "location" : undefined}
        >
          <FaUserTie size={25} />
          <span className="nav__label">Services</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="Contact">
        <a
          href="#contact"
          onClick={() => choose("#contact")}
          className={activeNav === "#contact" ? "active" : ""}
          aria-current={activeNav === "#contact" ? "location" : undefined}
        >
          <FaCommentDots size={25} />
          <span className="nav__label">Contact</span>
        </a>
      </GlassTooltip>
    </nav>
  );
};

export default Nav;
