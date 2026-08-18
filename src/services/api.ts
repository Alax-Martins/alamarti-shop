import axios from "axios";


//Criamos uma instância personalizada.

//Isso evita repetir a URL base em todas
//as chamadas da aplicação.

export const api = axios.create({
    baseURL: "https://fakestoreapi.com",
    timeout: 10000,
});


