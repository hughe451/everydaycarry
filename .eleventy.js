
// The export statement makes these settings available to other files in 11ty
module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("styles");
  
  // Shortcode for item image with caption
  eleventyConfig.addShortcode("itemImage", function(src, alt, width) {
    return `<img src="${src}" alt="${alt}" width="${width || 300}" class="item-image">`;
  });
};