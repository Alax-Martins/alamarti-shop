import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

export function Header() {

    return (
        <header className="sticky top-0 z-50 border-b bg-white/95 shadow-sm backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center px-4 py-3 sm:px-6 sm:py-4">
                {/* Logo + nome da aplicação */}
                <Link
                    to="/"
                    className="flex items-center gap-2 transition-colors duration-200 hover:text-blue-600"
                    aria-label="Alamarti Product - Página inicial"
                >
                    {/* Ícone da sacola */}
                    <ShoppingBag
                        className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
                    />

                    {/* Nome */}
                    <span className="text-xl font-semibold tracking-tight sm:text-2xl">
                        Alamarti Product
                    </span>
                </Link>
            </div>
        </header>
    );
}





