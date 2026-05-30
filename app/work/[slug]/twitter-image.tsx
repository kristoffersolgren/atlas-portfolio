// Twitter card reuses the same dynamic Open Graph card.
// `runtime` must be declared literally here — Next's route-config analyzer does
// not follow re-exported segment config.
export const runtime = "edge";
export {
  default,
  size,
  contentType,
  alt,
  generateStaticParams,
} from "./opengraph-image";
