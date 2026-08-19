import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { ProductCard } from "../../components/product/ProductCard";
import { useWishlistStore } from "../../store/useWishlistStore";

export default function Wishlist() {

    // Estado global da Wishlist

    //Aqui acessamos somente os favoritos armazenados
    //globalmente pelo Zustand.

    const favorites = useWishlistStore(
        state => state.favorites
    );

    // Wishlist vazia

    //Se o usuário ainda não favoritou nenhum produto,
    //mostramos uma interface específica.

    if (favorites.length === 0) {
        return (

            <main className="min-h-screen bg-gray-100">
                <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
                    <Heart
                        className="mb-6 h-16 w-16 text-gray-400"
                    />
                    <h1 className="text-3xl font-bold text-gray-900">
                        Sua lista de favoritos está vazia
                    </h1>

                    <p className="mt-3 max-w-md text-gray-600">
                        Adicione produtos aos favoritos para
                        encontrá-los facilmente depois.
                    </p>

                    <Link
                        to="/"
                        className="mt-8 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                        Explorar produtos
                    </Link>
                </section>
            </main>

        );
    }

    // Wishlist com produtos
    return (
        <main className="min-h-screen bg-gray-100">
            <section className="mx-auto max-w-7xl px-6 py-10">
                {
                    //Cabeçalho
                }

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Meus favoritos
                    </h1>
                    <p className="mt-2 text-gray-600">

                        {favorites.length}{" "}
                        {favorites.length === 1
                            ? "produto salvo"
                            : "produtos salvos"}
                    </p>
                </div>

                {
                    //Grid de produtos
                }

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {favorites.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            </section>
        </main>
    );
}






































