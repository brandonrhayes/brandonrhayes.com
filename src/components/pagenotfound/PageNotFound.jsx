import './pagenotfound.scss';
import SAFARI_ME from '../../assets/images/brandon-safari.webp';
import SCENE from '../../assets/images/moose-watermark.webp';
import SCENE_SM from '../../assets/images/moose-watermark-1200.webp';

const PageNotFound = () => {
  return (
    <main className="notfound">
      <div className="page-notfound-wrapper">
        <div className="notfound-content">
          {/* The moose is part of the frost: blurred and faint inside the card. */}
          <img
            className="notfound-card-moose"
            src={SCENE_SM}
            srcSet={`${SCENE_SM} 1200w, ${SCENE} 2400w`}
            sizes="(min-width: 600px) 32rem, 90vw"
            alt=""
          />
          <h1>404</h1>
          <h2 className="notfound-title">This page is missing in action</h2>
          <p className="notfound-note">It&apos;s okay, every explorer gets lost sometimes</p>
          <a href="/" className="btn btn-primary">
            Guide me home
          </a>
        </div>
      </div>
      <img src={SAFARI_ME} alt="Brandon on safari" className="notfound-logo" />
    </main>
  );
};

export default PageNotFound;
