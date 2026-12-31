const logo = new URL("../assets/images/brand.svg", import.meta.url).href;

/** Display a decorative mark beside the visible brand name without repeating it to screen readers. */
export function Brand() {
  return (
    <strong>
      <img src={logo} alt="" width="32" height="32" />
      Oxblood
    </strong>
  );
}
