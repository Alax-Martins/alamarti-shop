export function ProductCardSkeleton() {
    return (
        <div className="animate-pulse rounded-xl bg-white p-4 shadow">
            <div className="mb-4 h-48 rounded bg-gray-300" />

            <div className="mb-2 h-5 rounded bg-gray-300" />

            <div className="h-5 w-20 rounded bg-gray-300" />
        </div>
    );
}