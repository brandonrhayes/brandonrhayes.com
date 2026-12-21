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
// brand colour dominates. Add a logo here and it joins the strip. They all
// fit the same box (brand-strip.scss), so trim new artwork to its edges.
const BRANDS = [
  { name: "OpenTable", src: OPENTABLE },
  { name: "Booking Holdings", src: BOOKING },
  { name: "Cut+Dry", src: CUT_DRY },
  { name: "Wayfair", src: WAYFAIR },
  { name: "PepsiCo", src: PEPSICO },
  { name: "Quaker", src: QUAKER },
  { name: "Cap’n Crunch", src: CAPN_CRUNCH },
  { name: "Mondelēz International", src: MONDELEZ },
  { name: "Oreo", src: OREO },
  { name: "Chips Ahoy!", src: CHIPS_AHOY },
  { name: "belVita", src: BELVITA },
  { name: "General Mills", src: GENERAL_MILLS },
  { name: "Instacart", src: INSTACART },
  { name: "Bruce Power", src: BRUCE_POWER },
];

const LogoRow = ({ hidden = false }) => (
  <ul className="brand-strip__row" aria-hidden={hidden || undefined}>
    {BRANDS.map((brand) => (
      <li key={brand.name}>
        <img
          src={brand.src}
          alt={hidden ? "" : brand.name}
          loading="lazy"
          decoding="async"
        />
      </li>
    ))}
  </ul>
);

const BrandStrip = () => (
  <div className="brand-strip">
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
