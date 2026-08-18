import { api } from "./api";
import type { Product } from "../types/product";


//Busca todos os produtos

export async function getProducts(): Promise<Product[]> {
    const response = await api.get<Product[]>("/products");
    return response.data;
}
//Busca um único produto pelo ID

export async function getProductById(
    id: string
): Promise<Product> {

    const response = await api.get<Product>(
        `/products/${id}`
    );
    return response.data;
}






