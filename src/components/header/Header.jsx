import "./header.scss";
import CTA from "./CTA";
import HeaderSocials from "./HeaderSocials";
import ImageSwitcher from "./ImageSwitcher";

const Header = () => {
  return (
    <>
      <header>
        <div className="container header__container">
          <p className="header__role">Senior product manager for new products, AI, and marketplaces.</p>
          <h1>Brandon Hayes</h1>
          <p className="header__traits text-light">I take a product from an idea to customers who pay.</p>
          <p className="header__mission text-light">
            I'm a Canadian who builds with intent.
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
