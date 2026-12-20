import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";

// One tooltip for the whole site, in the same liquid-glass material as the
// panels. Defined once here so it is not rebuilt on every render.
const GlassTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))({
  [`& .${tooltipClasses.tooltip}`]: {
    background: "rgba(31, 31, 56, 0.55)",
    backdropFilter: "var(--glass-blur)",
    WebkitBackdropFilter: "var(--glass-blur)",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    borderRadius: "0.75rem",
    boxShadow: "var(--glass-shine), 0 0.75rem 1.5rem -0.75rem rgba(4, 4, 20, 0.6)",
    color: "var(--color-white)",
    fontFamily: "inherit",
    fontSize: "0.75rem",
    fontWeight: 500,
    padding: "0.4rem 0.75rem",
  },
});

export default GlassTooltip;
