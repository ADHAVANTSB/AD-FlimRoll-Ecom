import tailwindcss from "@tailwindcss/vite"
import { repositoryName } from "./slicemachine.config.json"

// Set at build time for project sites served from a subpath (e.g. GitHub Pages).
const baseURL = process.env.NUXT_APP_BASE_URL || "/"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	app: {
		baseURL,
		head: {
			meta: [
				{ name: "apple-mobile-web-app-title", content: "Farbe" },
			],
			link: [
				{ rel: "icon", type: "image/png", href: `${baseURL}favicon-96x96.png`, sizes: "96x96" },
				{ rel: "icon", type: "image/svg+xml", href: `${baseURL}favicon.svg` },
				{ rel: "shortcut icon", href: `${baseURL}favicon.ico` },
				{ rel: "apple-touch-icon", href: `${baseURL}apple-touch-icon.png`, sizes: "180x180" },
				{ rel: "manifest", href: `${baseURL}site.webmanifest` },
			],
		},
	},
	css: ["~/assets/css/index.css"],
	modules: ["@tresjs/nuxt", "@nuxt/fonts", "@nuxtjs/prismic", "@unlok-co/nuxt-stripe"],

	runtimeConfig: {
		public: {
			demoCheckout: !process.env.NUXT_STRIPE_KEY,
		},
	},

	vite: {
		plugins: [
			tailwindcss(),
		],
	},

	nitro: {
		prerender: {
			routes: ["/thanks"],
		},
	},

	prismic: {
		endpoint: repositoryName,
		clientConfig: {
			routes: [
				{ uid: "home", type: "page", path: "/" },
				{ type: "page", path: "/:uid" },
			],
		},
	},
})
