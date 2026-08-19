import { useNavigate } from "react-router-dom";

export function BackButton() {
    // Hook do React Router responsável pela navegação
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-white transition-colors hover:bg-blue-700"
        >
            ← Voltar
        </button>
    );
}





