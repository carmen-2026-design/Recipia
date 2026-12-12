import type { IRecipeFilters } from "../services/apiService";

import styles from "./FiltersPage.module.css";

interface FiltersPageProps {
    filters: IRecipeFilters;
    onFiltersChange: (filters: IRecipeFilters) => void;
}

function FiltersPage({ filters, onFiltersChange }: FiltersPageProps) {

    const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        onFiltersChange({
            ...filters,
            name: event.target.value
        });
    };

    const handleCategoryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        onFiltersChange({
            ...filters,
            category: event.target.value
        });
    };

    const handleClearFilters = () => {
        onFiltersChange({
            name: "",
            category: ""
        });
    };

    return (
        <form className={styles.recipes__filters} onSubmit={(event) => event.preventDefault()}>

            <input
                type="text"
                name="name"
                placeholder="Buscar receta..."
                value={filters.name || ""}
                onChange={handleNameChange}
            />

            <select
                name="category"
                value={filters.category || ""}
                onChange={handleCategoryChange}
            >
                <option value="">Todas las categorías</option>
                <option value="entrantes">Entrantes</option>
                <option value="ensaladas">Ensaladas</option>
                <option value="carnes">Carnes</option>
                <option value="pescados">Pescados</option>
                <option value="pasta">Pasta</option>
                <option value="postres">Postres</option>
            </select>

            <button
                type="button"
                onClick={handleClearFilters}
            >
                Limpiar filtros
            </button>

        </form>
    );
}

export default FiltersPage;