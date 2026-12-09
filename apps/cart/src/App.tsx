import "./App.css";
import { useEffect, useState } from "react";

type CartProduct = {
	id: number;
	title: string;
	price: number;
	thumbnail: string;
	rating: number;
};

type CartItem = CartProduct & {
	quantity: number;
};

const CART_STORAGE_KEY = "mfe-cart-items";

function readCart(): CartItem[] {
	if (typeof window === "undefined") return [];
	try {
		const storedCart = localStorage.getItem(CART_STORAGE_KEY);
		return storedCart ? (JSON.parse(storedCart) as CartItem[]) : [];
	} catch {
		return [];
	}
}

function App() {
	const [items, setItems] = useState<CartItem[]>(readCart);

	useEffect(() => {
		const handleAddToCart = (event: Event) => {
			const product = (event as CustomEvent<CartProduct>).detail;
			if (!product) return;

			setItems((currentItems) => {
				const existingItem = currentItems?.find((item) => item.id === product.id);
				if (existingItem) {
					return currentItems.map((item) =>
						item.id === product.id
							? { ...item, quantity: item.quantity + 1 }
							: item,
					);
				}
				return [...currentItems, { ...product, quantity: 1 }];
			});
		};

		window.addEventListener("add-to-cart", handleAddToCart);
		return () => window.removeEventListener("add-to-cart", handleAddToCart);
	}, []);

	useEffect(() => {
		localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
		window.dispatchEvent(new CustomEvent("cart-updated"));
	}, [items]);

	const changeQuantity = (id: number, change: number) => {
		setItems((currentItems) =>
			currentItems
				.map((item) =>
					item.id === id
						? { ...item, quantity: item.quantity + change }
						: item,
				)
				.filter((item) => item.quantity > 0),
		);
	};

	const removeItem = (id: number) => {
		setItems((currentItems) => currentItems.filter((item) => item.id !== id));
	};

	const itemCount = items.reduce((total, item) => total + item.quantity, 0);
	const subtotal = items.reduce(
		(total, item) => total + item.price * item.quantity,
		0,
	);
	const tax = subtotal * 0.08;
	const total = subtotal + tax;

	return (
		<main className="cart-page">
			<header className="cart-header">
				<div>
					<p className="cart-eyebrow">Your selection</p>
					<h1>Shopping cart</h1>
				</div>
				<p className="cart-count">
					{itemCount} {itemCount === 1 ? "item" : "items"}
				</p>
			</header>

			{items.length === 0 ? (
				<section className="cart-empty">
					<div className="cart-empty__icon" aria-hidden="true">
						<svg viewBox="0 0 24 24">
							<path d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 7H6.2M9.5 20h.01M17.5 20h.01" />
						</svg>
					</div>
					<h2>Your cart is empty</h2>
					<p>Looks like you haven't added anything yet.</p>
					<a className="cart-empty__button" href="/products">
						Browse products
					</a>
				</section>
			) : (
				<div className="cart-layout">
					<section className="cart-items" aria-label="Cart items">
						{items.map((item) => (
							<article className="cart-item" key={item.id}>
								<img
									className="cart-item__image"
									src={item.thumbnail}
									alt={item.title}
									width={180}
									height={180}
								/>
								<div className="cart-item__details">
									<div className="cart-item__heading">
										<div>
											<p className="cart-item__category">Essentials</p>
											<h2>{item.title}</h2>
										</div>
										<button
											type="button"
											className="cart-item__remove"
											onClick={() => removeItem(item.id)}
											aria-label={`Remove ${item.title}`}
										>
											<svg viewBox="0 0 24 24" aria-hidden="true">
												<path d="M18 6 6 18M6 6l12 12" />
											</svg>
										</button>
									</div>
									<div className="cart-item__footer">
										<div className="quantity" aria-label={`Quantity for ${item.title}`}>
											<button
												type="button"
												onClick={() => changeQuantity(item.id, -1)}
												aria-label="Decrease quantity"
											>
												−
											</button>
											<span>{item.quantity}</span>
											<button
												type="button"
												onClick={() => changeQuantity(item.id, 1)}
												aria-label="Increase quantity"
											>
												+
											</button>
										</div>
										<p className="cart-item__price">
											${(item.price * item.quantity).toFixed(2)}
										</p>
									</div>
								</div>
							</article>
						))}
					</section>

					<aside className="cart-summary">
						<h2>Order summary</h2>
						<dl>
							<div>
								<dt>Subtotal</dt>
								<dd>${subtotal.toFixed(2)}</dd>
							</div>
							<div>
								<dt>Shipping</dt>
								<dd className="cart-summary__free">Free</dd>
							</div>
							<div>
								<dt>Estimated tax</dt>
								<dd>${tax.toFixed(2)}</dd>
							</div>
						</dl>
						<div className="cart-summary__total">
							<span>Total</span>
							<strong>${total.toFixed(2)}</strong>
						</div>
						<button type="button" className="cart-summary__checkout">
							Proceed to checkout
							<span aria-hidden="true">→</span>
						</button>
						<p className="cart-summary__secure">
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5z" />
							</svg>
							Secure checkout
						</p>
					</aside>
				</div>
			)}
		</main>
	);
}

export default App;
