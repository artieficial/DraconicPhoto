const path = require("path");
const BundleAnalyzerPlugin = require("webpack-bundle-analyzer").BundleAnalyzerPlugin;
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const TsconfigPathsPlugin = require("tsconfig-paths-webpack-plugin");
const fs = require("fs");
const { imageSize } = require("image-size");

/* ---------- Search and share previews ---------- */

// The site's public address. Share previews (Facebook, iMessage, Discord, Bluesky, X...) need
// full image URLs, so this has to match the domain the site is served from.
const SITE_URL = "https://draconic.photo";
const SITE_NAME = "Draconic Photo";
const DESCRIPTION = "Need a photographer? Consider draconic photo for your next shoot!";

const albumsSource = fs.readFileSync(path.resolve(__dirname, "src/data/albums.ts"), "utf8");
const stringField = (text, field) => text.match(new RegExp(`\\b${field}:\\s*['"\`]([^'"\`]+)['"\`]`))?.[1];

// Albums from src/data/albums.ts: each album's id, name and header image (its `header`, or
// else its `cover`). Every album gets its own copy of index.html at album/<id>/index.html, so
// /album/<id> is a real page on static hosting, with that album's title and preview image.
const albums = [...albumsSource.matchAll(/\bid:\s*['"`]([^'"`]+)['"`]/g)].map((match, i, all) => {
  const block = albumsSource.slice(match.index, all[i + 1]?.index);
  const album = { id: match[1], name: stringField(block, "name"), image: stringField(block, "header") ?? stringField(block, "cover") };
  if (!album.name || !album.image) {
    throw new Error(`webpack.config.js: couldn't read the name and cover of album "${album.id}" in src/data/albums.ts.`);
  }
  return album;
});
if (albums.length === 0) {
  throw new Error("webpack.config.js: found no album ids in src/data/albums.ts, so no album pages would be built.");
}

// The home page header: the first of `featuredImages` in src/data/albums.ts.
const featuredBlock = albumsSource.match(/featuredImages[^=]*=\s*\[([\s\S]*?)\];/)?.[1] ?? "";
const homeImage = featuredBlock.match(/['"`]([^'"`]+)['"`]/)?.[1];
if (!homeImage) throw new Error("webpack.config.js: couldn't read the first of featuredImages in src/data/albums.ts.");

const escapeAttribute = text => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Title, description, canonical address and share preview tags for one page. */
const seoMeta = ({ title, urlPath, image, noindex = false }) => {
  const url = SITE_URL + urlPath;
  const imageUrl = `${SITE_URL}/${image.replace(/^\.?\//, "")}`;
  const { width, height } = imageSize(fs.readFileSync(path.resolve(__dirname, image.replace(/^\.?\//, ""))));
  const property = (name, content) => ({ property: name, content: escapeAttribute(String(content)) });
  return {
    title,
    canonical: noindex ? undefined : url,
    meta: {
      description: escapeAttribute(DESCRIPTION),
      ...(noindex && { robots: "noindex" }),
      "og:type": property("og:type", "website"),
      "og:site_name": property("og:site_name", SITE_NAME),
      "og:title": property("og:title", title),
      "og:description": property("og:description", DESCRIPTION),
      "og:url": property("og:url", url),
      "og:image": property("og:image", imageUrl),
      "og:image:width": property("og:image:width", width),
      "og:image:height": property("og:image:height", height),
      "og:image:alt": property("og:image:alt", title),
      "twitter:card": "summary_large_image",
      "twitter:title": escapeAttribute(title),
      "twitter:description": escapeAttribute(DESCRIPTION),
      "twitter:image": escapeAttribute(imageUrl),
    },
  };
};

const page = (filename, seo) => new HtmlWebpackPlugin({
  favicon: "./src/favicon.ico",
  filename,
  template: "./src/index.html",
  ...seoMeta(seo),
});

module.exports = {
  entry: "./src/index.tsx",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: '[name].bundle.js', 
    chunkFilename: '[name].chunk.js',
    clean: true,
    publicPath: "/",
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/, // Apply this rule to .css files
        use: ["style-loader", "css-loader"], // Use css-loader then style-loader
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i, // Match common image file types
        type: "asset/resource", // Tells Webpack to emit the file and return the URL
      },
      {
        test: /\.(woff2?|eot|ttf|otf)$/i, // Icon fonts (bootstrap-icons)
        type: "asset/resource",
        generator: { filename: "assets/fonts/[name][ext]" },
      },
      {
        // Swaps the placeholder in src/data/imageSizes.ts for the real size of every image
        // under assets/images. Listed after ts-loader so it runs first.
        test: /src[\\/]data[\\/]imageSizes\.ts$/,
        use: path.resolve(__dirname, "loaders/image-sizes-loader.js"),
      },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
    plugins: [
      new TsconfigPathsPlugin({
        configFile: "./tsconfig.json"
      }),
    ]
  },
  devServer: {
    static: path.join(__dirname, "dist"),
    compress: true,
    port: 4000,
    historyApiFallback: true, // serve index.html for /album/<id> during development
  },
  plugins: [
    page("index.html", { title: SITE_NAME, urlPath: "/", image: homeImage }),
    // GitHub Pages serves 404.html for unknown paths; the app then shows its 404 page.
    page("404.html", { title: SITE_NAME, urlPath: "/", image: homeImage, noindex: true }),
    ...albums.map(album => page(`album/${album.id}/index.html`, {
      title: `${album.name} · ${SITE_NAME}`,
      urlPath: `/album/${album.id}`,
      image: album.image,
    })),
    new CopyWebpackPlugin({
      patterns: [
        { from: "assets/images", to: "assets/images" }, // Copy all files from src/assets to dist/assets
        { from: "assets/css", to: "assets/css" }, // Copy all files from src/assets to dist/assets
      ],
    }),
    // new BundleAnalyzerPlugin({
    //   analyzerMode: "static",
    //   reportFilename: path.resolve(__dirname, "reports/report.html"),
    //   generateStatsFile: true,
    //   statsFilename: path.resolve(__dirname, "reports/stats.json"),
    // }),
  ],
  optimization: {
    splitChunks: {
      chunks: 'all',
    },
  },
  devtool: 'source-map'
};
