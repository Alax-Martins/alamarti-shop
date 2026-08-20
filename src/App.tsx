import Wishlist from "./pages/Wishlist/Wishlist";
import { AppRoutes } from "./routes/AppRoutes";
import { Header } from "./components/layout/Header";

export default function App() {
    return (

        //aplicação principal
        <>
            <Header />
            <AppRoutes />
            <Wishlist />
        </>
    );
}