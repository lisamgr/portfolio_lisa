export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("*.png");
  eleventyConfig.addPassthroughCopy("site.webmanifest");
  eleventyConfig.addPassthroughCopy("CNAME");

  // Projects sorted by "order" (lowest first), then newest first
  eleventyConfig.addCollection("projectsOrdered", (api) =>
    api
      .getFilteredByTag("projects")
      .sort(
        (a, b) =>
          (a.data.order ?? 999) - (b.data.order ?? 999) || b.date - a.date,
      ),
  );
}
