import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

// Query Client

/* Criamos UMA única instância do QueryClient.
 
  Ela será responsável por gerenciar:
 
 * - cache das requisições
 * - loading
 * - erros
 * - refetch
 * - invalidação das queries
 
 * IMPORTANTE:
 
 Não devemos criar o QueryClient dentro
 de componentes React. */

const queryClient = new QueryClient();

// Renderização da aplicação

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);












