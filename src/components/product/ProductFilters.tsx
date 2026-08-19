import { SearchBar } from "../ui/SearchBar";
import { CategoryFilter } from "../ui/CategoryFilter";
import { SortSelect } from "../ui/SortSelect";

interface ProductFiltersProps {
    search: string;
    category: string;
    sortOrder: "asc" | "desc";
    categories: string[];
    onSearchChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    onSortChange: (value: "asc" | "desc") => void;
}

// Componente agregador que agrupa os filtros em uma única barra.
export function ProductFilters({
    search,
    category,
    sortOrder,
    categories,
    onSearchChange,
    onCategoryChange,
    onSortChange,
}: ProductFiltersProps) {
    return (
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
            <SearchBar value={search} onChange={onSearchChange} />
            <CategoryFilter value={category} categories={categories} onChange={onCategoryChange} />
            <SortSelect value={sortOrder} onChange={onSortChange} />
        </div>
    );
}
