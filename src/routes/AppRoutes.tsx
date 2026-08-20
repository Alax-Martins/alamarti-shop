import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import { PageLoader } from "../components/ui/PageLoader";

// Home carregada sob demanda
const Home = lazy(() => import("../pages/Home/Home"));

// Product Details carregada sob demanda
const ProductDetails = lazy(
    () => import("../pages/ProductDetails/ProductDetails")
);

export function AppRoutes() {
    return (
        <Suspense fallback={<PageLoader />}>
            <Routes>

                {/* Página inicial */}
                <Route
                    path="/"
                    element={<Home />}
                />

                {/* Página de detalhes */}
                <Route
                    path="/products/:id"
                    element={<ProductDetails />}
                />

            </Routes>
        </Suspense>
    );
}