import { useState } from "react";
import GlassTooltip from "../tooltip/GlassTooltip";
import "./nav.scss";
import { FaHome } from "react-icons/fa";
import { FaUserAstronaut, FaHandHoldingHeart } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";
import { FaCommentDots } from "react-icons/fa";

const Nav = () => {
  const [activeNav, setActiveNav] = useState("#");


  return (
    <nav>
      <GlassTooltip title="Home">
        <a
          href="/#"
          onClick={() => setActiveNav("#")}
          className={activeNav === "#" ? "active" : ""}
        >
          <FaHome size={25} />
          <span className="nav__label">Home</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="About">
        <a
          href="#about"
          onClick={() => setActiveNav("#about")}
          className={activeNav === "#about" ? "active" : ""}
        >
          <FaUserAstronaut size={25} />
          <span className="nav__label">About</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="Experience">
        <a
          href="#experience"
          onClick={() => setActiveNav("#experience")}
          className={activeNav === "#experience" ? "active" : ""}
        >
          <FaUserGraduate size={25} />
          <span className="nav__label">Experience</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="Testimonials">
        <a
          href="#testimonials"
          onClick={() => setActiveNav("#testimonials")}
          className={activeNav === "#testimonials" ? "active" : ""}
        >
          <FaHandHoldingHeart size={25} />
          <span className="nav__label">Testimonials</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="Services">
        <a
          href="#services"
          onClick={() => setActiveNav("#services")}
          className={activeNav === "#services" ? "active" : ""}
        >
          <FaUserTie size={25} />
          <span className="nav__label">Services</span>
        </a>
      </GlassTooltip>
      <GlassTooltip title="Contact">
        <a
          href="#contact"
          onClick={() => setActiveNav("#contact")}
          className={activeNav === "#contact" ? "active" : ""}
        >
          <FaCommentDots size={25} />
          <span className="nav__label">Contact</span>
        </a>
      </GlassTooltip>
    </nav>
  );
};

export default Nav;
