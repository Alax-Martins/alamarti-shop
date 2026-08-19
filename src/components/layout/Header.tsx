import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

export function Header() {

    return (
        <header className="sticky top-0 z-50 border-b bg-white/95 shadow-sm backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center px-6 py-4">

                {/*Link é utilizado no lugar de uma tag <a>.
            Isso permite que o React Router faça a navegação
            internamente sem recarregar toda a aplicação. */}

                <Link
                    to="/"
                    className="
                        flex
                        items-center
                        gap-3
                        transition-colors
                        duration-200
                        hover:text-blue-600
                    "
                >
                    {/* Ícone da sacola */}

                    <ShoppingBag
                        className="h-7 w-7"
                        aria-hidden="true"
                    />

                    {/* Nome da aplicação */}

                    <span className="text-xl font-semibold tracking-tight">
                        Alamarti Products
                    </span>
                </Link>
            </div>
        </header>
    );
}







