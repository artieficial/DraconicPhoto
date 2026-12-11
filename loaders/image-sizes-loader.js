/**
 * Webpack loader for src/data/imageSizes.ts: ignores the file's placeholder contents and
 * replaces them with the pixel size of every image under assets/images, read at build time.
 *
 *   { "assets/images/albums/foo/1.jpg": [3000, 2000], ... }
 *
 * Every image and folder is watched, so adding, replacing or removing photos (or whole album
 * folders) while the dev server runs regenerates the table.
 */
const fs = require('fs');
const path = require('path');

const IMAGE_ROOT = path.resolve(__dirname, '..', 'assets', 'images');
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);
// EXIF orientations 5–8 are rotated a quarter turn; browsers display them with width and height swapped.
const QUARTER_TURNS = new Set([5, 6, 7, 8]);

/** Every image file under `dir`, and every folder (including `dir`) on the way. */
const scan = (dir, found = { images: [], folders: [] }) => {
    found.folders.push(dir);
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) scan(full, found);
        else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) found.images.push(full);
    }
    return found;
};

module.exports = function imageSizesLoader() {
    const callback = this.async();
    const { images, folders } = scan(IMAGE_ROOT);
    // Watch each folder (new photos or new album folders) and each image (replaced photos)
    // individually. Watching only the top folder missed photos added in a new subfolder
    // while the dev server was running.
    folders.forEach(folder => this.addContextDependency(folder));
    images.forEach(image => this.addDependency(image));

    (async () => {
        // image-size only reads each file's header, so this stays quick even for large photos.
        const { imageSizeFromFile } = await import('image-size/fromFile');
        const sizes = {};
        for (const file of images) {
            try {
                const { width, height, orientation } = await imageSizeFromFile(file);
                if (!width || !height) continue;
                const key = path.relative(path.resolve(IMAGE_ROOT, '..', '..'), file).split(path.sep).join('/');
                sizes[key] = QUARTER_TURNS.has(orientation) ? [height, width] : [width, height];
            } catch (error) {
                this.emitWarning(new Error(`Couldn't read the size of ${file}: ${error.message}`));
            }
        }
        return `const imageSizes: Record<string, [number, number]> = ${JSON.stringify(sizes)};\nexport default imageSizes;\n`;
    })().then(source => callback(null, source), callback);
};
