import React from "react";
import {
  FaInstagram,
  FaPaperPlane,
  FaLinkedinIn,
  FaGoodreadsG,
  FaGithub,
} from "react-icons/fa";
// import { FaTwitter } from "react-icons/fa";
import GlassTooltip from "../tooltip/GlassTooltip";

const HeaderSocials = () => {

  return (
    <div className="header__socials">
      <GlassTooltip title="Connect on LinkedIn" placement="right">
        <a
          href="https://linkedin.com/in/brandonrhayes"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedinIn size={35} />
        </a>
      </GlassTooltip>

      <GlassTooltip title="Follow on Instagram" placement="right">
        <a
          href="https://www.instagram.com/brandonrhayes"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram size={35} />
        </a>
      </GlassTooltip>

      <GlassTooltip title="Email me" placement="right">
        <a
          href="mailto:hello@brandonrhayes.com"
          target="_blank"
          rel="noreferrer"
        >
          <FaPaperPlane size={35} />
        </a>
      </GlassTooltip>

      {/* <GlassTooltip title = 'Connect with Brandon on Twitter'>
        <a href="https://twitter.com/brandonrhayes" target="_blank" rel="noreferrer"><FaTwitter size={35}/></a>
      </GlassTooltip> */}

      <GlassTooltip title="See what I'm reading" placement="right">
        <a
          href="https://www.goodreads.com/brandonrhayes"
          target="_blank"
          rel="noreferrer"
        >
          <FaGoodreadsG size={35} />
        </a>
      </GlassTooltip>

      <GlassTooltip title="See what I'm building" placement="right">
        <a
          href="https://www.github.com/brandonrhayes"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub size={35} />
        </a>
      </GlassTooltip>
    </div>
  );
};

export default HeaderSocials;
