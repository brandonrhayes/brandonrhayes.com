import "./experience.css";
import LinkedInBadge from "./LinkedInBadge";
import ResumeBadge from "./resumeBadge";

const Experience = () => {
  return (
    //https://www.youtube.com/watch?app=desktop&v=G-Cr00UYokU
    <div className="experience__container">
      <section id="experience">
        <h2>Experience</h2>
        <p className="section__lede">Where I've worked and what I shipped.</p>
        <div className="experience-options">
          <LinkedInBadge />
          <ResumeBadge />
        </div>
      </section>
    </div>
  );
};

export default Experience;
