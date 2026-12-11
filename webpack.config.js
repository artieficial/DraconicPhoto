const path = require("path");
const BundleAnalyzerPlugin = require("webpack-bundle-analyzer").BundleAnalyzerPlugin;
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const TsconfigPathsPlugin = require("tsconfig-paths-webpack-plugin");
const fs = require("fs");

// Album ids from src/data/albums.ts (each album's `id: '...'`). Every album gets its own copy
// of index.html at album/<id>/index.html, so /album/<id> is a real page on static hosting.
const albumIds = [...fs.readFileSync(path.resolve(__dirname, "src/data/albums.ts"), "utf8")
  .matchAll(/\bid:\s*['"`]([^'"`]+)['"`]/g)].map(match => match[1]);
if (albumIds.length === 0) {
  throw new Error("webpack.config.js: found no album ids in src/data/albums.ts, so no album pages would be built.");
}
const page = filename => new HtmlWebpackPlugin({
  favicon: "./src/favicon.ico",
  filename,
  template: "./src/index.html",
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
    page("index.html"),
    // GitHub Pages serves 404.html for unknown paths; the app then shows its 404 page.
    page("404.html"),
    ...albumIds.map(id => page(`album/${id}/index.html`)),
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
