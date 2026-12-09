import "./App.css";
import { apiFetch } from "@repo/shared/client/api-client";
import { useEffect, useState } from "react";
import { ProductCard, type Product } from "./ProductCard";

type ProductsResponse = {
	products: Product[];
};

const CART_STORAGE_KEY = "mfe-cart-items";

function addToCart(product: Product) {
	if (typeof window !== "undefined") {
		try {
			const storedCart = localStorage.getItem(CART_STORAGE_KEY);
			const items = storedCart
				? (JSON.parse(storedCart) as Array<Product & { quantity: number }>)
				: [];
			const existingItem = items.find((item) => item.id === product.id);
			const updatedItems = existingItem
				? items.map((item) =>
						item.id === product.id
							? { ...item, quantity: item.quantity + 1 }
							: item,
					)
				: [...items, { ...product, quantity: 1 }];
			localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedItems));
		} catch {
			// The cart can still receive the event when storage is unavailable.
		}
	}

	window.dispatchEvent(
		new CustomEvent("add-to-cart", {
			detail: product,
		}),
	);
}

function App() {
	const [products, setProducts] = useState<Product[]>([]);
	const [addedIds, setAddedIds] = useState<number[]>([]);

	useEffect(() => {
		void apiFetch<ProductsResponse>("/products").then((data) => {
			setProducts(
				data.products.map((product) => ({
					id: product.id,
					title: product.title,
					price: product.price,
					thumbnail: product.thumbnail,
					rating: product.rating,
				})),
			);
		});
	}, []);

	function handleAddToCart(product: Product) {
		addToCart(product);
		setAddedIds((current) =>
			current.includes(product.id) ? current : [...current, product.id],
		);
	}

	return (
		<section className="products">
			<header className="products__header">
				<h1>Products</h1>
				<p>Browse the catalog and add items to your cart.</p>
			</header>
			<ul className="products__grid">
				{products.map((product) => (
					<li key={product.id}>
						<ProductCard
							product={product}
							added={addedIds.includes(product.id)}
							onAddToCart={handleAddToCart}
						/>
					</li>
				))}
			</ul>
		</section>
	);
}

export default App;
