import { Star } from "lucide-react";
import type { Product } from "../../types/product";

type ProductInfoProps = {
    product: Product;
};

export function ProductInfo({
    product,
}: ProductInfoProps) {

    return (
        <div className="flex flex-col justify-center">
            {/* Categoria */}

            <span
                className="
                mb-2
                w-fit
                rounded-full
                bg-blue-100
                px-3
                py-1
                text-sm
                font-semibold
                uppercase
                tracking-wider
                text-blue-700
                "
            >
                {product.category}
            </span>

            {/* Título */}
            <h1
                className="
                    mt-4
                    text-4xl
                    font-bold
                    leading-tight
                    text-gray-900
                "
            >
                {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex items-center gap-2">

                <Star
                    className="fill-yellow-400 text-yellow-400"
                    size={18}
                />

                <span className="font-semibold">
                    {product.rating.rate}
                </span>

                <span className="text-gray-500">
                    ({product.rating.count} avaliações)
                </span>
            </div>
            {/* Descrição */}
            <p
                className="
                    mt-6
                    leading-relaxed
                    text-gray-600
                    "
            >
                {product.description}
            </p>
        </div>
    );
}
















