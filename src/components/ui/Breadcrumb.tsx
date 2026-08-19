import { Link } from "react-router-dom";

type BreadcrumbProps = {
    currentPage: string;
};

export function Breadcrumb({
    currentPage,
}: BreadcrumbProps) {

    return (

        <nav
            className="mb-6 text-sm text-gray-500"
            aria-label="Breadcrumb"
        >
            <Link
                to="/"
                className="hover:text-blue-600"
            >
                Home
            </Link>
            <span className="mx-2">/</span>
            <span>Produtos</span>
            <span className="mx-2">/</span>
            <span className="font-semibold text-gray-900">
                {currentPage}
            </span>
        </nav>
    );
}









