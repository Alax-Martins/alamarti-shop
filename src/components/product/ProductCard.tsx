import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import type { Product } from "../../types/product";
import { useWishlistStore } from "../../store/useWishlistStore";

interface ProductCardProps {
    product: Product;
}

// Card responsável por apresentar um produto.

// Além de mostrar as informações,
// agora ele também permite favoritar/desfavoritar
// o produto através do Zustand.
export function ProductCard({ product }: ProductCardProps) {

    /* Zustand

      Pegamos diretamente da Store apenas as funções
      que precisamos neste componente.
     
      Isso permite que o ProductCard altere o estado
      global sem precisar receber callbacks da Home. */
    const toggleFavorite = useWishlistStore(
        state => state.toggleFavorite
    );

    const isFavorite = useWishlistStore(
        state => state.isFavorite(product.id)
    );

    // Interface

    return (
        <article className="relative flex h-full flex-col justify-between rounded-xl bg-white p-4 shadow-md transition-transform duration-200 hover:scale-105">
            {
                //Botão de favorito
            }

            <button
                type="button"
                aria-label={
                    isFavorite
                        ? "Remover dos favoritos"
                        : "Adicionar aos favoritos"
                }
                aria-pressed={isFavorite}
                onClick={(event) => {

                    /* O ProductCard possui um Link.
                     
                     O botão está dentro do card.
                     
                     stopPropagation() impede que o clique
                     continue para outros elementos. */

                    event.stopPropagation();
                    toggleFavorite(product);
                }}
                className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 shadow-md transition-colors hover:bg-gray-100"

            >
                <Heart
                    className={`h-5 w-5 transition-colors ${isFavorite
                        ? "fill-red-500 text-red-500"
                        : "text-gray-500"
                        }`}
                />
            </button>
            {
                //Área clicável do produto
            }
            <Link
                to={`/products/${product.id}`}
                className="block"
            >
                <div>
                    <img
                        src={product.image}
                        alt={product.title}
                        className="h-48 w-full object-contain"
                    />

                    <h2 className="mt-4 line-clamp-2 font-semibold text-gray-800">
                        {product.title}
                    </h2>

                </div>
                <p className="mt-4 text-xl font-bold text-blue-600">
                    R$ {product.price.toFixed(2)}
                </p>
            </Link>
        </article>
    );
}






















