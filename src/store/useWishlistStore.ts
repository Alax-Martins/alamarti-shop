import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Product } from "../types/product";

/*
 * ============================================================
 * TIPAGEM DA STORE
 * ============================================================
 *
 * Aqui descrevemos tudo que nossa Store global possui.
 *
 * Isso é muito importante no TypeScript porque permite que
 * o parâmetro "state" seja automaticamente reconhecido.
 */
type WishlistState = {

    /*
     * Lista de produtos que o usuário favoritou.
     */
    favorites: Product[];

    /*
     * Adiciona um produto aos favoritos.
     */
    addFavorite: (product: Product) => void;

    /*
     * Remove um produto pelo ID.
     */
    removeFavorite: (productId: number) => void;

    /*
     * Alterna entre favorito e não favorito.
     */
    toggleFavorite: (product: Product) => void;

    /*
     * Verifica se um produto está favoritado.
     */
    isFavorite: (productId: number) => boolean;
};


/*
 * ============================================================
 * STORE
 * ============================================================
 *
 * create<WishlistState>() informa ao Zustand:
 *
 * "Esta Store seguirá exatamente a estrutura definida
 * em WishlistState."
 *
 * Por isso, quando utilizarmos:
 *
 * state => state.toggleFavorite
 *
 * o TypeScript saberá exatamente o que é "state".
 */
export const useWishlistStore = create<WishlistState>()(

    /*
     * persist permite salvar o estado no localStorage.
     */
    persist(

        /*
         * "set" altera o estado.
         *
         * "get" permite consultar o estado atual.
         */
        (set, get) => ({

            /*
             * Estado inicial.
             */
            favorites: [],


            /*
             * ==================================================
             * ADICIONAR FAVORITO
             * ==================================================
             */
            addFavorite: (product) => {

                set((state) => {

                    /*
                     * Verifica se o produto já existe.
                     *
                     * O método some() retorna true quando
                     * encontra pelo menos um produto correspondente.
                     */
                    const alreadyExists = state.favorites.some(
                        favorite => favorite.id === product.id
                    );

                    /*
                     * Se já estiver favoritado,
                     * não fazemos absolutamente nada.
                     *
                     * Isso evita produtos duplicados.
                     */
                    if (alreadyExists) {

                        return state;

                    }

                    /*
                     * Criamos um novo array.
                     *
                     * Não fazemos:
                     *
                     * state.favorites.push(product)
                     *
                     * porque isso mutaria diretamente o estado.
                     *
                     * Em React/Zustand, preferimos trabalhar
                     * de maneira imutável.
                     */
                    return {

                        favorites: [
                            ...state.favorites,
                            product,
                        ],

                    };

                });

            },


            /*
             * ==================================================
             * REMOVER FAVORITO
             * ==================================================
             */
            removeFavorite: (productId) => {

                set((state) => ({

                    /*
                     * filter cria um NOVO array contendo
                     * somente os produtos que NÃO possuem
                     * o ID informado.
                     */
                    favorites: state.favorites.filter(
                        product => product.id !== productId
                    ),

                }));

            },


            /*
             * ==================================================
             * ALTERNAR FAVORITO
             * ==================================================
             */
            toggleFavorite: (product) => {

                /*
                 * Primeiro verificamos o estado atual.
                 */
                const alreadyExists = get().favorites.some(
                    favorite => favorite.id === product.id
                );


                /*
                 * Se já existe:
                 *
                 * remove.
                 */
                if (alreadyExists) {

                    get().removeFavorite(product.id);

                    return;

                }


                /*
                 * Caso contrário:
                 *
                 * adiciona.
                 */
                get().addFavorite(product);

            },


            /*
             * ==================================================
             * VERIFICAR FAVORITO
             * ==================================================
             */
            isFavorite: (productId) => {

                /*
                 * Retorna:
                 *
                 * true  -> produto favoritado
                 * false -> produto não favoritado
                 */
                return get().favorites.some(
                    product => product.id === productId
                );

            },

        }),

        /*
         * ======================================================
         * CONFIGURAÇÃO DO PERSIST
         * ======================================================
         *
         * "name" é o nome da chave criada no localStorage.
         */
        {
            name: "alamarti-shopping-wishlist",
        }

    )

);