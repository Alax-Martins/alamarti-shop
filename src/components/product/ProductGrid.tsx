import type { Product } from "../../types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
    products: Product[];
}

// Grade de produtos pra mostrar todos os cards alinhados de forma responsiva.
export function ProductGrid({ products }: ProductGridProps) {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
