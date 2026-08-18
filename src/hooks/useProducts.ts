import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";

//Este Hook encapsula toda a lógica de busca dos produtos.

//Assim, qualquer componente da aplicação pode reutilizar
//essa lógica sem duplicar código.

export function useProducts() {

    return useQuery({
        //A queryKey identifica unicamente esta consulta.

        /*A "chave do cache".
 
         Sempre que alguém pedir essa chave,
         o React Query verifica se os dados
         já existem antes de chamar a API. */

        queryKey: ["products"],

        //queryFn é a função responsável por buscar os dados.
        //Ela deve retornar uma Promise.
        queryFn: getProducts,
    });
}








