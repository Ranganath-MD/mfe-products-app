export type Product = {
	id: number;
	title: string;
	price: number;
	thumbnail: string;
	rating: number;
};

type ProductCardProps = {
	product: Product;
	added: boolean;
	onAddToCart: (product: Product) => void;
};

export function ProductCard({ product, added, onAddToCart }: ProductCardProps) {
	return (
		<article className="product-card">
			<img
				className="product-card__image"
				src={product.thumbnail}
				alt=""
				width={400}
				height={400}
			/>
			<div className="product-card__body">
				<h2 className="product-card__title">{product.title}</h2>
				<p className="product-card__meta">★ {product.rating.toFixed(1)}</p>
				<p className="product-card__price">${product.price}</p>
				<button
					type="button"
					className="product-card__button"
					onClick={() => onAddToCart(product)}
					disabled={added}
				>
					{added ? "Added to cart" : "Add to cart"}
				</button>
			</div>
		</article>
	);
}
