/* Shared motion class strings, usable from server and client components. */
/**
 * Shared hover treatment for every card on the site: lifts slightly with a
 * soft orange glow. Respects reduced motion. Use with `group` + `imgZoom` on images.
 */
export const cardHover =
  "transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0";

/** Gentle image zoom inside a `group` card. */
export const imgZoom =
  "transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100";
