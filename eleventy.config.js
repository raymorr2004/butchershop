export default function (eleventyConfig) {

    // Copy static assets into the build directory
    eleventyConfig.addPassthroughCopy("src/css");
    eleventyConfig.addPassthroughCopy("src/js");
    eleventyConfig.addPassthroughCopy("src/img");

    // Watch static assets for changes
    eleventyConfig.addWatchTarget("src/css");
    eleventyConfig.addWatchTarget("src/js");
    eleventyConfig.addWatchTarget("src/img");

    // Local development server
    eleventyConfig.setServerOptions({
        port: 8080
    });

    // Project configuration
    return {
        dir: {
            input: "src",
            output: "_site",
            includes: "_includes",
            data: "_data"
        },

        templateFormats: ["njk", "html", "md"],
        htmlTemplateEngine: "njk",
        markdownTemplateEngine: "njk"
    };
}