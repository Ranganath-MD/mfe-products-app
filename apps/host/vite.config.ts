import { federation } from "@module-federation/vite";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), "");
	const defaultProductsRemote = mode === "production"
		? "/remotes/products/remoteEntry.js"
		: "http://localhost:3001/remoteEntry.js";
	const defaultCartRemote = mode === "production"
		? "/remotes/cart/remoteEntry.js"
		: "http://localhost:3002/remoteEntry.js";

	return {
		plugins: [
		tailwindcss(),
		reactRouter(),
		federation({
			name: "host",

			remotes: {
				products: {
					type: "module",
					name: "products",
					entry: env.VITE_PRODUCTS_REMOTE_URL ?? defaultProductsRemote,
					entryGlobalName: "products",
					shareScope: "default",
				},
				cart: {
					type: "module",
					name: "cart",
					entry: env.VITE_CART_REMOTE_URL ?? defaultCartRemote,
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
	};
});
