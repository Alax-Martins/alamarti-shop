interface CategoryFilterProps {
    value: string;
    categories: string[];
    onChange: (value: string) => void;
}

// Filtro select de categorias do produto.
// Ele faz um map nas categorias que vêm da API e deixa a primeira letra maiúscula!
export function CategoryFilter({ value, categories, onChange }: CategoryFilterProps) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 capitalize"
        >
            <option value="">Todas as categorias</option>
            {categories.map((category) => (
                <option key={category} value={category}>
                    {category}
                </option>
            ))}
        </select>
    );
}
