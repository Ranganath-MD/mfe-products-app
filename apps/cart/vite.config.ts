import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		federation({
			name: "cart",
			filename: "remoteEntry.js",
			exposes: {
				"./App": "./src/App.tsx",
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
		port: 3002,
		origin: "http://localhost:3002",
		strictPort: true,
	},
	preview: {
		port: 3002,
		strictPort: true,
	},
});
