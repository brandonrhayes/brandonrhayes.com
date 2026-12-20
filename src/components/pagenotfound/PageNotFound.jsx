import './pagenotfound.scss';
import SAFARI_ME from '../../assets/images/brandon-safari.webp';
import SCENE from '../../assets/images/scene-moose-mountain.jpg';
import SCENE_SM from '../../assets/images/scene-moose-mountain-1200.jpg';

const PageNotFound = () => {
  return (
    <main className="notfound">
      {/* The moose from the home page, behind the glass. */}
      <img
        className="notfound-scene"
        src={SCENE_SM}
        srcSet={`${SCENE_SM} 1200w, ${SCENE} 2400w`}
        sizes="100vw"
        alt=""
      />
      <div className="page-notfound-wrapper">
        <div className="notfound-content">
          <h1>404</h1>
          <h2 className="notfound-title">This page is missing in action</h2>
          <p className="notfound-note">It's okay. Every explorer gets lost sometimes...</p>
          <a href="/" className="btn btn-primary">
            Guide Me Home
          </a>
        </div>
      </div>
      <img src={SAFARI_ME} alt="Brandon on safari" className="notfound-logo" />
    </main>
  );
};

export default PageNotFound;
