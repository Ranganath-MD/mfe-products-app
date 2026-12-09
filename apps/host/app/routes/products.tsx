import { lazy, Suspense } from "react";

const ProductApp = lazy(() => import("products/App"));

export default function ProductsRoute() {
	return (
		<Suspense fallback={<p>Loading products...</p>}>
			<ProductApp />
		</Suspense>
	);
}
