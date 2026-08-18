import { useMemo, useState } from "react";
import { ProductCardSkeleton } from "../../components/ui/ProductCardSkeleton";
import { ProductFilters } from "../../components/product/ProductFilters";
import { ProductGrid } from "../../components/product/ProductGrid";
import { EmptyState } from "../../components/product/EmptyState";
import { useProducts } from "../../hooks/useProducts";

// Componente da página principal (Home).
// Ele cuida de gerenciar o estado dos filtros e renderizar o grid de produtos.
export default function Home() {
    // Estados para controle dos filtros da tela
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    // Buscando todos os produtos usando o nosso hook customizado com React Query
    const {
        data: products = [],
        isLoading,
        isError,
        error,
    } = useProducts();

    // Cria a lista de categorias únicas baseada nos produtos da API.
    // Usamos useMemo pra rodar de forma eficiente!
    const categories = useMemo(() => {
        if (!products) return [];
        return [...new Set(products.map((product) => product.category))];
    }, [products]);

    // Aplica os filtros de pesquisa, categoria e a ordenação de preço
    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Filtro por nome do produto
        if (search.trim()) {
            result = result.filter((product) =>
                product.title.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Filtro por categoria do produto
        if (category) {
            result = result.filter((product) => product.category === category);
        }

        // Ordenação por preço (crescente ou decrescente)
        result.sort((a, b) => {
            if (sortOrder === "asc") {
                return a.price - b.price;
            }
            return b.price - a.price;
        });

        return result;
    }, [products, search, category, sortOrder]);

    // Se estiver carregando, mostra o Skeleton animado na tela
    if (isLoading) {
        return (
            <main className="min-h-screen bg-gray-100">
                <section className="mx-auto grid max-w-7xl gap-6 p-8 md:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <ProductCardSkeleton key={index} />
                    ))}
                </section>
            </main>
        );
    }

    // Se deu erro na busca, mostra a mensagem de erro
    if (isError) {
        console.error(error);
        return (
            <main className="flex min-h-screen items-center justify-center">
                <h1 className="text-xl font-semibold text-red-600">
                    Ocorreu um erro ao carregar os produtos.
                </h1>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-100">
            <section className="mx-auto max-w-7xl p-8">
                <h1 className="mb-8 text-4xl font-bold text-gray-900">

                </h1>

                {/* Nossos inputs de filtragem */}
                <ProductFilters
                    search={search}
                    category={category}
                    sortOrder={sortOrder}
                    categories={categories}
                    onSearchChange={setSearch}
                    onCategoryChange={setCategory}
                    onSortChange={setSortOrder}
                />

                {/* Se a lista filtrada estiver vazia mostra o EmptyState, senão mostra o grid */}
                {filteredProducts.length === 0 ? (
                    <EmptyState />
                ) : (
                    <ProductGrid products={filteredProducts} />
                )}
            </section>
        </main>
    );
}
