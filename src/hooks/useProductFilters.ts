import { useMemo } from "react";
import type { Product } from "../types/product";

interface UseProductFiltersProps {
    products: Product[];
    search: string;
    category: string;
    sortOrder: "asc" | "desc";
}

// Hook para organizar os filtros de busca, categoria e ordenação.
// Deixa a lógica separada dos componentes visuais!
export function useProductFilters({
    products,
    search,
    category,
    sortOrder,
}: UseProductFiltersProps) {
    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (search.trim()) {
            result = result.filter((product) =>
                product.title.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (category) {
            result = result.filter((product) => product.category === category);
        }

        result.sort((a, b) => {
            if (sortOrder === "asc") {
                return a.price - b.price;
            }
            return b.price - a.price;
        });

        return result;
    }, [products, search, category, sortOrder]);

    const categories = useMemo(() => {
        return [...new Set(products.map((product) => product.category))];
    }, [products]);

    return { filteredProducts, categories };
}
