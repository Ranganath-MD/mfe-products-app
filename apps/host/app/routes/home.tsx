import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Shell" },
		{ name: "description", content: "Host application renders remotes" },
	];
}

export default function Home() {
	return (
		<div>
			<h1>Host application</h1>
		</div>
	);
}
