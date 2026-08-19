type ProductPriceProps = {
    price: number;
};

export function ProductPrice({
    price,
}: ProductPriceProps) {

    return (
        <div className="mt-8">
            <span className="text-3xl font-extrabold text-gray-900">
                R$ {price.toFixed(2)}
            </span>
        </div>
    );
}






