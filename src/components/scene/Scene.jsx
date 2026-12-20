import "./scene.scss";

// A full-width render between sections. The whole image is shown, uncropped,
// and feathered into the page; a blurred copy behind it carries its light to
// the edges on screens wider than the image.
const Scene = ({ src, srcSmall, alt }) => (
  <div className="scene">
    <img className="scene__glow" src={srcSmall} alt="" aria-hidden="true" />
    <img
      className="scene__image"
      src={src}
      srcSet={`${srcSmall} 1200w, ${src} 2400w`}
      sizes="(min-width: 1800px) 1800px, 100vw"
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  </div>
);

export default Scene;
