import "./experience.css";
import "./roles.scss";
import LinkedInBadge from "./LinkedInBadge";
import ResumeBadge from "./resumeBadge";
import BrandStrip from "./BrandStrip";

// Company, title and years only. Update when a role changes; LinkedIn and the
// résumé carry the detail.
const ROLES = [
  { company: "OpenTable", title: "Senior Product Manager", years: "2026 – now" },
  { company: "Cut+Dry", title: "Lead Product Manager", years: "2021 – 2025" },
  { company: "ParkKing", title: "Founder & CEO", years: "2020 – 2021" },
  { company: "Wayfair", title: "Data Analyst", years: "2020" },
  {
    company: "PepsiCo",
    title: "Supply Chain Engineer",
    years: "2018",
    brands: "Quaker, Cap’n Crunch",
  },
  {
    company: "Mondelēz International",
    title: "Biscuit Plant Engineer",
    years: "2017",
    brands: "Oreo, Chips Ahoy!, belVita, Dad’s",
  },
];

const Experience = () => {
  return (
    <div className="experience__container">
      <section id="experience">
        <h2>Experience</h2>
        <p className="section__lede">A journey of endless curiosity</p>
        <ol className="roles">
          {ROLES.map((role) => (
            <li className="roles__row" key={role.company}>
              <span className="roles__company">{role.company}</span>
              <span className="roles__title">
                {role.title}
                {role.brands && (
                  <span className="roles__brands">{role.brands}</span>
                )}
              </span>
              <span className="roles__years">{role.years}</span>
            </li>
          ))}
        </ol>
        <p className="roles__earlier">
          Earlier: GHD, Bruce Power, Electrical Contacts Limited
        </p>
        <BrandStrip />
        <div className="experience-options">
          <LinkedInBadge />
          <ResumeBadge />
        </div>
      </section>
    </div>
  );
};

export default Experience;
