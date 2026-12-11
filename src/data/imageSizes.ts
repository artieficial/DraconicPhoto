/**
 * Pixel size [width, height] of every image under assets/images, keyed by its path
 * (e.g. "assets/images/albums/foo/1.jpg").
 *
 * Placeholder only: at build time loaders/image-sizes-loader.js replaces this module with
 * the real sizes read from the image files. Nothing needs to be edited here.
 */
const imageSizes: Record<string, [number, number]> = {};
export default imageSizes;
