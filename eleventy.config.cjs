module.exports = function(config) {
 config.addPassthroughCopy('src/assets');
 config.addFilter('readableDate', value => new Date(value).toLocaleDateString('en-CA', {year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}));
 return {dir:{input:'src',output:'_site',includes:'_includes'},pathPrefix:process.env.PATH_PREFIX || '/', markdownTemplateEngine:'njk',htmlTemplateEngine:'njk'};
};
