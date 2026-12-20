import "./experience.css";
import "./roles.scss";
import LinkedInBadge from "./LinkedInBadge";
import ResumeBadge from "./resumeBadge";
import { useState } from "react";
import BrandStrip from "./BrandStrip";
import OPENTABLE from "../../assets/logos/opentable.svg";
import WAYFAIR from "../../assets/logos/wayfair.svg";
import PEPSICO from "../../assets/logos/pepsico.svg";
import MONDELEZ from "../../assets/logos/mondelez.svg";
import CUT_DRY from "../../assets/logos/cut-dry.png";
import BRUCE_POWER from "../../assets/logos/bruce-power.png";
import PARKKING from "../../assets/logos/parkking.png";
import GHD from "../../assets/logos/ghd.png";
import ECL from "../../assets/logos/ecl.png";
import PH_MILLING from "../../assets/logos/ph-milling.png";

// Every role, newest first. `featured` roles show by default; the rest
// appear under "Show all roles". Company, title and years only: LinkedIn and
// the résumé carry the detail. `scale` evens out logos with padding; `mark`
// logos are small symbols, so the name shows beside them.
const ROLES = [
  { company: "OpenTable", logo: OPENTABLE, scale: 1.3, title: "Senior Product Manager", years: "2026 – now", featured: true },
  { company: "Cut+Dry", logo: CUT_DRY, title: "Lead Product Manager", years: "2021 – 2025", featured: true },
  { company: "ParkKing", logo: PARKKING, mark: true, title: "Founder & CEO", years: "2020 – 2021", featured: true },
  { company: "Wayfair", logo: WAYFAIR, title: "Data Analyst", years: "2020", featured: true },
  { company: "GHD", logo: GHD, mark: true, title: "Process Engineer", years: "2019" },
  {
    company: "PepsiCo",
    logo: PEPSICO,
    title: "Supply Chain Engineer",
    years: "2018",
    brands: "Quaker, Cap’n Crunch",
    featured: true,
  },
  { company: "ECL", logo: ECL, mark: true, title: "Junior Engineer", years: "2018" },
  {
    company: "Mondelēz International",
    logo: MONDELEZ,
    title: "Biscuit Plant Engineer",
    years: "2017",
    brands: "Oreo, Chips Ahoy!, belVita, Dad’s",
    featured: true,
  },
  { company: "Bruce Power", logo: BRUCE_POWER, scale: 1.2, title: "Junior Project Manager", years: "2015" },
  { company: "P&H Milling Group", logo: PH_MILLING, mark: true, title: "General Mill Hand", years: "2013 – 2018" },
];

const Experience = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="experience__container">
      <section id="experience">
        <h2>Experience</h2>
        <p className="section__lede">A journey of endless curiosity</p>
        <ol className="roles" id="roles-list">
          {ROLES.filter((role) => showAll || role.featured).map((role) => (
            <li className="roles__row" key={role.company}>
              {/* The logo stands in for the company name; roles without one show the name. */}
              <span className="roles__company">
                {role.logo && role.mark ? (
                  <>
                    <img className="roles__mark" src={role.logo} alt="" loading="lazy" decoding="async" />
                    {role.company}
                  </>
                ) : role.logo ? (
                  <img
                    src={role.logo}
                    alt={role.company}
                    style={role.scale ? { height: `${1.5 * role.scale}rem` } : undefined}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  role.company
                )}
              </span>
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
        <button
          type="button"
          className="roles__toggle"
          aria-expanded={showAll}
          aria-controls="roles-list"
          onClick={() => setShowAll((open) => !open)}
        >
          {showAll ? "Show fewer roles" : `Show all ${ROLES.length} roles`}
        </button>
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
