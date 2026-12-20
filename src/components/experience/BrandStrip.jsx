import "./brand-strip.scss";
import OPENTABLE from "../../assets/logos/opentable.svg";
import WAYFAIR from "../../assets/logos/wayfair.svg";
import PEPSICO from "../../assets/logos/pepsico.svg";
import MONDELEZ from "../../assets/logos/mondelez.svg";
import GENERAL_MILLS from "../../assets/logos/general-mills.svg";
import INSTACART from "../../assets/logos/instacart.svg";
import BOOKING from "../../assets/logos/booking-holdings.png";
import CUT_DRY from "../../assets/logos/cut-dry.png";
import QUAKER from "../../assets/logos/quaker.png";
import OREO from "../../assets/logos/oreo.png";
import CHIPS_AHOY from "../../assets/logos/chips-ahoy.png";
import BRUCE_POWER from "../../assets/logos/bruce-power.png";
import CAPN_CRUNCH from "../../assets/logos/capn-crunch.png";
import BELVITA from "../../assets/logos/belvita.png";

// Brands from the roles above. Logos render in one white tone so no single
// brand colour dominates. Add a logo here and it joins the strip; `scale`
// evens out logos whose artwork has extra padding or a tagline.
const BRANDS = [
  { name: "OpenTable", src: OPENTABLE, scale: 1.3 },
  { name: "Booking Holdings", src: BOOKING, scale: 1.3 },
  { name: "Cut+Dry", src: CUT_DRY, scale: 0.9 },
  { name: "Wayfair", src: WAYFAIR },
  { name: "PepsiCo", src: PEPSICO },
  { name: "Quaker", src: QUAKER, scale: 1.7 },
  { name: "Cap’n Crunch", src: CAPN_CRUNCH, scale: 1.3 },
  { name: "Mondelēz International", src: MONDELEZ },
  { name: "Oreo", src: OREO, scale: 1.3 },
  { name: "Chips Ahoy!", src: CHIPS_AHOY, scale: 1.7 },
  { name: "belVita", src: BELVITA, scale: 1.1 },
  { name: "General Mills", src: GENERAL_MILLS, scale: 1.4 },
  { name: "Instacart", src: INSTACART, scale: 0.8 },
  { name: "Bruce Power", src: BRUCE_POWER, scale: 1.3 },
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
