import { lazy, Suspense } from "react";

const CartApp = lazy(() => import("cart/App"));

export default function CartRoute() {
	return (
		<Suspense fallback={<p>Loading cart...</p>}>
			<CartApp />
		</Suspense>
	);
}
