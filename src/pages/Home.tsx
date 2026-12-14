import { useSearchParams } from "react-router";

import FiltersPage from "./FiltersPage";
import RecipesPage from "./RecipesPage";

import type { IRecipeFilters } from "../services/apiService";

import backgroundImage from "../assets/images/background_recipes.jpeg";
import styles from "./Home.module.css";

function Home() {

    // Obtener los parámetros de búsqueda de la URL
    const [searchParams, setSearchParams] = useSearchParams();

    // Construir los filtros actuales
    const filters: IRecipeFilters = {
        name: searchParams.get("name") || "",
        category: searchParams.get("category") || ""
    };

    // Actualizar los filtros
    const handleFiltersChange = (newFilters: IRecipeFilters) => {

        const params = new URLSearchParams();

        if (newFilters.name?.trim()) {
            params.set("name", newFilters.name.trim());
        }

        if (newFilters.category) {
            params.set("category", newFilters.category);
        }

        setSearchParams(params);
    };

    return (
        <main 
            className={styles.home}
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className={styles.home__content}>

                <FiltersPage
                    filters={filters}
                    onFiltersChange={handleFiltersChange}
                />

                <RecipesPage filters={filters} />

            </div>
        </main>
    );
}

export default Home;