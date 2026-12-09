import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
	plugins: [
		react(),
		babel({ presets: [reactCompilerPreset()] }),
		federation({
			name: "products",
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
		port: 3001,
		origin: "http://localhost:3001",
		strictPort: true,
	},
	preview: {
		port: 3001,
		strictPort: true,
	},
});
