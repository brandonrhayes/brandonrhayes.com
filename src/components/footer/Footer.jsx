import React from "react";
import GlassTooltip from "../tooltip/GlassTooltip";
import "./footer.css";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaPaperPlane } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaGoodreadsG } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaPaypal } from "react-icons/fa";
import MOOSE from "../../assets/images/brandon-moose.png";


const getCurrentYear = () => {
  return new Date().getFullYear();
};

const Footer = () => {

  return (
    <footer id="footer">
      <img className="footer__moose" src={MOOSE} alt="" />

      <ul className="permalinks">
        <li>
          <a href="/#">Home</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#experience">Experience</a>
        </li>
        <li>
          <a href="#testimonials">Testimonials</a>
        </li>
        <li>
          <a href="#services">Services</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <div className="footer__socials">
        <GlassTooltip title="Connect on LinkedIn">
          <a
            href="https://linkedin.com/in/brandonrhayes"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn size={15} />
          </a>
        </GlassTooltip>
        <GlassTooltip title="Connect on Instagram">
          <a
            href="https://www.instagram.com/brandonrhayes"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram size={15} />
          </a>
        </GlassTooltip>
        <GlassTooltip title="Email">
          <a
            href="mailto:hello@brandonrhayes.com"
            target="_blank"
            rel="noreferrer"
          >
            <FaPaperPlane size={15} />
          </a>
        </GlassTooltip>
        <GlassTooltip title="Connect on Twitter">
          <a
            href="https://twitter.com/brandonrhayes"
            target="_blank"
            rel="noreferrer"
          >
            <FaTwitter size={15} />
          </a>
        </GlassTooltip>
        <GlassTooltip title="See what I'm reading">
          <a
            href="https://www.goodreads.com/brandonrhayes"
            target="_blank"
            rel="noreferrer"
          >
            <FaGoodreadsG size={15} />
          </a>
        </GlassTooltip>
        <GlassTooltip title="See what I've been developing">
          <a
            href="https://www.github.com/brandonrhayes"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub size={15} />
          </a>
        </GlassTooltip>
        <GlassTooltip title="Support my work">
          <a
            href="https://paypal.me/brandonrhayes"
            target="_blank"
            rel="noreferrer"
          >
            <FaPaypal size={15} />
          </a>
        </GlassTooltip>
      </div>

      <div className="footer__copyright">
        <small>
          &copy; {getCurrentYear()} Brandonrhayes. All rights reserved.
        </small>
      </div>
    </footer>
  );
};

export default Footer;
