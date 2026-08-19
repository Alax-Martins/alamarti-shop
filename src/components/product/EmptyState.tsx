import { SearchX } from "lucide-react";

export function EmptyState() {

    return (

        <div className="flex flex-col items-center justify-center py-20">

            <SearchX
                size={60}
                className="text-gray-400"
            />

            <h2 className="mt-4 text-2xl font-bold">
                Nenhum produto encontrado
            </h2>

            <p className="mt-2 text-gray-500">
                Tente alterar os filtros.
            </p>
        </div>
    );
}






