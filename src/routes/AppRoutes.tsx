import { Suspense, lazy } from "react";
import {
    Routes,
    Route,
} from "react-router-dom";

import { Header } from "../components/layout/Header";
import { PageLoader } from "../components/ui/PageLoader";

// Lazy Loading

const Home = lazy(
    () => import("../pages/Home/Home")
);

const ProductDetails = lazy(
    () => import("../pages/ProductDetails/ProductDetails")
);

const Wishlist = lazy(
    () => import("../pages/Wishlist/Wishlist")
);

// Rotas da aplicação

export function AppRoutes() {
    return (
        <Suspense fallback={<PageLoader />}>
            {/* Header fica fora de <Routes>.

                Dessa maneira ele permanece visível
                enquanto o usuário navega entre as páginas. */
            }
            <Header />
            <Routes>
                {
                    //Home
                }

                <Route
                    path="/"
                    element={<Home />}
                />
                {
                    //Detalhes do produto
                }
                <Route
                    path="/products/:id"
                    element={<ProductDetails />}
                />
                {
                    //Lista de favoritos
                }
                <Route
                    path="/wishlist"
                    element={<Wishlist />}
                />
            </Routes>
        </Suspense>
    );
}




















