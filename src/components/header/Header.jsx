import "./header.scss";
import CTA from "./CTA";
import HeaderSocials from "./HeaderSocials";
import ImageSwitcher from "./ImageSwitcher";

const Header = () => {
  return (
    <>
      <header>
        <div className="container header__container">
          <p className="header__role">Senior Product Manager · 0→1, AI/ML &amp; Marketplace Platforms</p>
          <h1>Brandon Hayes</h1>
          <p className="header__traits text-light">Explorer • Builder • Leader</p>
          <p className="header__mission text-light">
            A Canadian who builds with intent, always aiming to move the world
            forward
          </p>
          <CTA />

          <div className="me">
            <ImageSwitcher />
          </div>

          <HeaderSocials />
        </div>
      </header>
    </>
  );
};

export default Header;
