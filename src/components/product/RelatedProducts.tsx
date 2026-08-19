import { ProductCard } from "./ProductCard";
import { useRelatedProducts } from "../../hooks/useRelatedProducts";

type RelatedProductsProps = {
    category: string;
    currentProductId: number;
};

export function RelatedProducts({
    category,
    currentProductId,
}: RelatedProductsProps) {

    const {
        relatedProducts,
        isLoading,

    } = useRelatedProducts(
        category,
        currentProductId
    );

    if (isLoading) {
        return null;
    }

    if (relatedProducts.length === 0) {
        return null;
    }

    return (
        <section className="mt-16">
            <h2 className="mb-8 text-2xl font-bold">
                Produtos relacionados
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </section>
    );
}




















