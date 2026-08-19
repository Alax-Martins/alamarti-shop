export function ProductDetailsSkeleton() {

    return (
        <main className="mx-auto max-w-6xl p-10">

            {/* Botão voltar */}
            <div className="mb-8 h-10 w-36 animate-pulse rounded-lg bg-gray-300" />

            <div className="grid gap-10 rounded-2xl bg-white p-8 shadow md:grid-cols-2">

                {/* Imagem */}
                <div className="flex items-center justify-center">
                    <div className="h-96 w-full animate-pulse rounded-xl bg-gray-300" />
                </div>

                {/* Informações */}
                <div className="flex flex-col gap-5">

                    {/* Categoria */}
                    <div className="h-5 w-28 animate-pulse rounded bg-gray-300" />

                    {/* Título */}
                    <div className="h-10 w-4/5 animate-pulse rounded bg-gray-300" />

                    {/* Descrição */}
                    <div className="space-y-3">
                        <div className="h-4 w-full animate-pulse rounded bg-gray-300" />
                        <div className="h-4 w-full animate-pulse rounded bg-gray-300" />
                        <div className="h-4 w-5/6 animate-pulse rounded bg-gray-300" />
                        <div className="h-4 w-4/6 animate-pulse rounded bg-gray-300" />
                    </div>

                    {/* Preço */}
                    <div className="mt-6 h-10 w-40 animate-pulse rounded bg-gray-300" />

                    {/* Botão Comprar */}
                    <div className="mt-6 h-12 w-52 animate-pulse rounded-lg bg-gray-300" />
                </div>
            </div>
        </main>
    );
}








