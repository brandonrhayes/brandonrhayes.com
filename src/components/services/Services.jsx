import "./services.scss";
import { AiOutlineCheck } from "react-icons/ai";

// Three points per card, one outcome line, one shared call to action.
const SERVICES = [
  {
    title: "Product Strategy",
    points: [
      "AI roadmaps grounded in problems, not hype",
      "AI features people trust enough to use",
      "Knowing when not to reach for an LLM",
    ],
    outcome: "You leave with a roadmap tied to a problem customers already have",
  },
  {
    title: "0→1 Building",
    points: [
      "Launching new products from scratch",
      "B2B SaaS & marketplace platform strategy",
      "Getting executives and teams behind the plan",
    ],
    outcome: "You leave with a first version in market and a plan for the next one",
  },
  {
    title: "Product Advisory",
    points: [
      "Strategy audits that find what’s capping your growth",
      "Go-to-market strategy for new verticals",
      "PM mentorship & career development",
    ],
    outcome: "You leave with a decision on what to build, what to stop, and who owns it",
  },
];

const Services = () => {
  return (
    <section id="services">
      <h2>Services</h2>
      <p className="section__lede">Helping teams grow through clarity, strategy, and momentum from 0 to scale</p>

      <div className="container services__container">
        {SERVICES.map((service) => (
          <article className="service" key={service.title}>
            <div className="service__head">
              <h3>{service.title}</h3>
            </div>

            <ul className="service__list">
              {service.points.map((point) => (
                <li key={point}>
                  <AiOutlineCheck className="service__list-icon" aria-hidden="true" />
                  <p>{point}</p>
                </li>
              ))}
            </ul>

            <p className="service__outcome">{service.outcome}</p>
          </article>
        ))}
      </div>

      <div className="services__action">
        <a href="#contact" className="btn btn-magical">
          Book a call
        </a>
      </div>
    </section>
  );
};

export default Services;
