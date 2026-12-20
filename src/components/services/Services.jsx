import "./services.scss";
import { AiOutlineCheck } from "react-icons/ai";

const Services = () => {
  return (
    <section id="services">
      <h2>Services</h2>
      <p className="section__lede">Helping teams grow through clarity, strategy, and momentum from 0 to scale</p>

      <div className="container services__container">
        <article className="service">
          <div className="service__head">
            <h3>Product Strategy</h3>
          </div>

          <ul className="service__list">
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>AI roadmaps grounded in problems, not hype</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>ML features that hold up against real data</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>AI features people trust enough to use</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Knowing when not to reach for an LLM</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>UI/UX design for mobile & desktop</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Technical product requirements & documentation</p>
            </li>
            
          </ul>

          <div className="preaction">
            <p className="preaction__text">You leave with a roadmap tied to a problem customers already have</p>
          </div>

          <div className="action">
            <a href="#contact" className="btn btn-magical">
              {" "}
              Plan the roadmap
            </a>
          </div>
        </article>
        <article className="service">
          <div className="service__head">
            <h3>0→1 Building</h3>
          </div>

          <ul className="service__list">
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Launching new products from scratch</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>B2B SaaS & marketplace platform strategy</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Product-led growth & monetization models</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Multi-tenant architecture & scalability</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Cross-functional team leadership & delivery</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Getting executives and teams behind the plan</p>
            </li>
          </ul>

          <div className="preaction">
            <p className="preaction__text">You leave with a first version in market and a plan for the next one</p>
          </div>

          <div className="action">
            <a href="#contact" className="btn btn-magical">
              {" "}
              Scope a build
            </a>
          </div>
        </article>
        <article className="service">
          <div className="service__head">
            <h3>Product Advisory</h3>
          </div>

          <ul className="service__list">
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Strategy audits that find what&apos;s capping your growth</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Revenue models & growth metrics</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Team structure & process design</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>PM mentorship & career development</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Go-to-market strategy for new verticals</p>
            </li>
            <li>
              <AiOutlineCheck className="service__list-icon" />
              <p>Partnership & platform integration strategy</p>
            </li>
          </ul>

          <div className="preaction">
            <p className="preaction__text">You leave with a decision on what to build, what to stop, and who owns it</p>
          </div>

          <div className="action">
            <a href="#contact" className="btn btn-magical">
              {" "}
              Ask for advice
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Services;
