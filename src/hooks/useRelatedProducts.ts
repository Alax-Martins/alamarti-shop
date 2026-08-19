import { useMemo } from "react";
import { useProducts } from "./useProducts";

export function useRelatedProducts(
    category: string,
    currentProductId: number
) {

    const {
        data: products = [],
        isLoading,
        isError,
    } = useProducts();

    const relatedProducts = useMemo(() => {

        return products
            .filter(product =>
                product.category === category &&
                product.id !== currentProductId
            )
            .slice(0, 4);

    }, [products, category, currentProductId]);

    return {
        relatedProducts,
        isLoading,
        isError,
    };
}





