// A page that sets its own openGraph metadata drops the root preview image,
// so this page re-uses it explicitly.
export { default, alt, size, contentType } from "../opengraph-image";
export const runtime = "edge";
