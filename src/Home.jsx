import Header from "./components/header/Header";
import Particles from "./components/header/Particles";
import Nav from "./components/nav/Nav";
import About from "./components/about/About";
import BRANDONTEXT from "./assets/images/brandon-wordmark.jpg";
import BRANDONFIELD from "./assets/images/brandon-field.jpg";
import Scene from "./components/scene/Scene";
import SCENE_MOUNTAIN from "./assets/images/scene-moose-mountain.jpg";
import SCENE_MOUNTAIN_SM from "./assets/images/scene-moose-mountain-1200.jpg";
import SCENE_TORUS from "./assets/images/scene-moose-torus.jpg";
import SCENE_TORUS_SM from "./assets/images/scene-moose-torus-1200.jpg";
import Experience from "./components/experience/Experience";
import Services from "./components/services/Services";
//import Portfolio from './components/portfolio/Portfolio'
import Testimonials from "./components/testimonials/Recommendations";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";

/*Removed experience for now

  <Portfolio />
*/

const Home = () => {
  return (
    <>
      <Particles />
      <Header />
      <Nav />
      <main>
        <About />
        <Scene
          first={{
            src: SCENE_MOUNTAIN,
            srcSmall: SCENE_MOUNTAIN_SM,
            alt: "BRANDON in 3D letters, a low-poly moose standing in front of a mountain",
          }}
          second={{
            src: SCENE_TORUS,
            srcSmall: SCENE_TORUS_SM,
            alt: "BRANDON in 3D letters, the moose now perched in the chrome O",
          }}
        />
        <Experience />
        <Testimonials />
        <Services />
        <Contact />
        <div className="brandon__text">
          <img className="brandon__text-field" src={BRANDONFIELD} alt="" />
          <img className="brandon__text-haze" src={BRANDONTEXT} alt="" />
          <img className="brandon__text-image" src={BRANDONTEXT} alt="Brandon" />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Home;
