// Twitter card reuses the site-wide Open Graph card.
// `runtime` must be declared literally here — Next's route-config analyzer does
// not follow re-exported segment config.
export const runtime = "edge";
export { default, size, contentType, alt } from "./opengraph-image";
