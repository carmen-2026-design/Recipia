import { useLoaderData, useSearchParams } from "react-router";
import FiltersPage from "./FiltersPage";
import RecipesPage from "./RecipesPage";
import type { IRecipeFilters, IRecipesResult } from "../services/apiService";
import backgroundImage from "../assets/images/background_recipes.jpeg";
import styles from "./Home.module.css";

function Home() {
    const initialResult = useLoaderData() as IRecipesResult;
    const [searchParams, setSearchParams] = useSearchParams();

    const filters: IRecipeFilters = {
        name: searchParams.get("name") ?? "",
        category: searchParams.get("category") ?? "",
    };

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

                <RecipesPage
                    initialResult={initialResult}
                    filters={filters}
                />
            </div>
        </main>
    );
}

export default Home;