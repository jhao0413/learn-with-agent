const path = require("node:path");

module.exports = {
  entry: "./src/index.js",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true
  },
  devServer: {
    static: path.resolve(__dirname, "public"),
    hot: true,
    port: 8080,
    open: false
  }
};
