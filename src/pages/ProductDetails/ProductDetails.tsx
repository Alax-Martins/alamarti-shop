import { useNavigate, useParams } from "react-router-dom";
import { useProduct } from "../../hooks/useProduct";
import { ProductDetailsSkeleton } from "../../components/ui/ProductDetailsSkeleton";
import { BackButton } from "../../components/ui/BackButton";
import { ProductInfo } from "../../components/product/ProductInfo";
import { ProductPrice } from "../../components/product/ProductPrice";
import { Breadcrumb } from "../../components/ui/Breadcrumb";
import { RelatedProducts } from "../../components/product/RelatedProducts";


// Página de detalhes do produto. Busca o ID da URL e traz as informações específicas.
export default function ProductDetails() {
    // useParams serve pra pegar o ID que está na URL (/products/:id)
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    // Hook customizado com React Query para carregar o produto
    const {
        data: product,
        isLoading,
        isError,
    } = useProduct(id ?? "");

    // Mostra mensagem de carregando enquanto busca
    if (isLoading) {
        return <ProductDetailsSkeleton />;
    }

    // Se der erro ou se a API retornar nulo, exibe o aviso
    if (isError || !product) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-semibold text-red-600">Produto não encontrado.</h1>
                <button
                    onClick={() => navigate("/")}
                    className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors"
                >
                    Voltar para a Home
                </button>
            </div>
        );
    }

    return (
        <main className="mx-auto max-w-6xl p-10">
            {/* O navigate(-1) faz a tela voltar para a página anterior */}
            <Breadcrumb
                currentPage={product.title}
            />
            <BackButton />


            <div className="grid gap-10 md:grid-cols-2 bg-white p-8 rounded-2xl shadow">
                <div className="flex justify-center items-center">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-96 object-contain rounded"
                    />
                </div>

                <RelatedProducts
                    category={product.category}
                    currentProductId={product.id}
                />

                <div className="flex flex-col justify-center">

                    <ProductInfo
                        product={product}
                    />

                    <ProductPrice
                        price={product.price}
                    />

                </div>
            </div>
        </main>
    );
}
