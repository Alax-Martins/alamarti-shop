import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../services/productService";

//Hook responsável por buscar apenas um produto.
export function useProduct(id: string) {

    return useQuery({

        // Cada produto possui um cache próprio.
        queryKey: ["product", id],

        // Função que busca o produto.
        queryFn: () => getProductById(id),

        // Só executa a requisição se existir um ID.
        enabled: Boolean(id),
    });
}



