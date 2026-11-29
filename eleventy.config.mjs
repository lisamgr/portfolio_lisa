export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("*.png");
  eleventyConfig.addPassthroughCopy("site.webmanifest");
  eleventyConfig.addPassthroughCopy({
    "node_modules/justified-gallery/dist/justified-gallery.js":
      "vendor/justified-gallery.js",
  });
  eleventyConfig.addPassthroughCopy({
    "node_modules/justified-gallery/dist/assets": "vendor/assets",
  });
}
