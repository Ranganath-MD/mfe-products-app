import { federation } from "@module-federation/vite";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		tailwindcss(),
		reactRouter(),
		federation({
			name: "host",

			remotes: {
				products: {
					type: "module",
					name: "products",
					entry: "http://localhost:3001/remoteEntry.js",
					entryGlobalName: "products",
					shareScope: "default",
				},
				cart: {
					type: "module",
					name: "cart",
					entry: "http://localhost:3002/remoteEntry.js",
					entryGlobalName: "cart",
					shareScope: "default",
				},
			},
			dts: false,
			shared: {
				react: {
					singleton: true,
				},
				"react-dom": { singleton: true },
			},
		}),
	],
	server: {
		port: 3000,
		strictPort: true,
	},
	preview: {
		port: 3000,
		strictPort: true,
	},
	resolve: {
		tsconfigPaths: true,
	},
});
