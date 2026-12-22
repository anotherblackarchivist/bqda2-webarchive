require('dotenv').config();

const path = require('path');
const wrgConfigPath = path.resolve(
  process.env.ELEVENTY_ROOT,
  process.env.WRG_CONFIG_NAME || 'wrg-config.json'
);

module.exports = () => require(wrgConfigPath);

export default function(eleventyConfig) {
	eleventyConfig.setServerOptions({
		module: "@11ty/eleventy-server-browsersync",

		// Default Browsersync options shown:
		port: 8080,
		open: false,
		notify: false,
		ui: false,
		ghostMode: false,

		// Opt-out of the Browsersync snippet
		// snippet: false,
	});
};
