export function PageLoader() {

    return (

        <main className="flex min-h-screen items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>

                <p className="text-gray-500">
                    Carregando página...
                </p>
            </div>
        </main>
    );
}