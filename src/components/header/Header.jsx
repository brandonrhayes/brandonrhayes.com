import "./header.scss";
import CTA from "./CTA";
import HeaderSocials from "./HeaderSocials";
import ImageSwitcher from "./ImageSwitcher";

const Header = () => {
  return (
    <>
      <header>
        <div className="container header__container">
          <h4>Senior product manager for new products, AI, and marketplaces.</h4>
          <h1>Brandon Hayes</h1>
          <h5 className="text-light">I take a product from an idea to customers who pay.</h5>
          <h6 className="text-light">
            I live in Canada, and I still get in and build.
          </h6>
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
