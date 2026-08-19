interface SortSelectProps {
    value: "asc" | "desc";
    onChange: (value: "asc" | "desc") => void;
}

// Seletor de ordenação de preço (crescente e decrescente).
export function SortSelect({ value, onChange }: SortSelectProps) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value as "asc" | "desc")}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
            <option value="asc">Menor preço</option>
            <option value="desc">Maior preço</option>
        </select>
    );
}
