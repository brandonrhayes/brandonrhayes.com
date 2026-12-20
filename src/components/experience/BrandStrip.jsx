import "./brand-strip.scss";
import OPENTABLE from "../../assets/logos/opentable.svg";
import WAYFAIR from "../../assets/logos/wayfair.svg";
import PEPSICO from "../../assets/logos/pepsico.svg";
import MONDELEZ from "../../assets/logos/mondelez.svg";
import GENERAL_MILLS from "../../assets/logos/general-mills.svg";
import INSTACART from "../../assets/logos/instacart.svg";

// Brands from the roles above. Logos render in one white tone so no single
// brand colour dominates. Add a logo here and it joins the strip; `scale`
// evens out logos whose artwork has extra padding or a tagline.
const BRANDS = [
  { name: "OpenTable", src: OPENTABLE, scale: 1.3 },
  { name: "PepsiCo", src: PEPSICO },
  { name: "Mondelēz International", src: MONDELEZ },
  { name: "Wayfair", src: WAYFAIR },
  { name: "General Mills", src: GENERAL_MILLS, scale: 1.4 },
  { name: "Instacart", src: INSTACART, scale: 0.8 },
];

const LogoRow = ({ hidden = false }) => (
  <ul className="brand-strip__row" aria-hidden={hidden || undefined}>
    {BRANDS.map((brand) => (
      <li key={brand.name}>
        <img
          src={brand.src}
          alt={hidden ? "" : brand.name}
          style={brand.scale ? { height: `${1.75 * brand.scale}rem` } : undefined}
          loading="lazy"
          decoding="async"
        />
      </li>
    ))}
  </ul>
);

const BrandStrip = () => (
  <div className="brand-strip">
    <p className="brand-strip__label">Brands I&apos;ve worked on</p>
    {/* Two copies so the loop is seamless; the second is hidden from screen readers. */}
    <div className="brand-strip__viewport">
      <div className="brand-strip__track">
        <LogoRow />
        <LogoRow hidden />
      </div>
    </div>
  </div>
);

export default BrandStrip;
