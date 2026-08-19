import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Lazy loading das páginas pra carregar os arquivos JS só quando o usuário acessar.
// Deixa a nossa aplicação bem rápida!
const Home = lazy(() => import("../pages/Home/Home"));
const ProductDetails = lazy(() => import("../pages/ProductDetails/ProductDetails"));

export function AppRoutes() {
    return (
        <Suspense fallback={<h1 className="text-center mt-10 text-xl font-semibold text-gray-600">Carregando página...</h1>}>
            <Routes>
                {/* Rota principal (Home) */}
                <Route path="/" element={<Home />} />

                {/* Rota pros detalhes de um produto específico */}
                <Route path="/products/:id" element={<ProductDetails />} />
            </Routes>
        </Suspense>
    );
}
