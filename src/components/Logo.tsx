/** Shield and wordmark as drawings, so no second font has to load. "light" is the version for dark ground. */
const Logo = ({ light = false }: { light?: boolean }) => (
  <img src={light ? "/images/logo-light.svg" : "/images/logo.svg"} alt="Celebrity Reputation Management Agency" width="216" height="48" loading={light ? "lazy" : "eager"} />
);

export default Logo;
