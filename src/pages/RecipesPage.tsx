import { useEffect, useState } from "react";

import { consoleLog } from "../services/logService";
import { fetchRecipes, type IData, type IRecipeFilters } from "../services/apiService";

import RecipeCard from "../components/recipes/RecipeCard";
import styles from "./RecipesPage.module.css";

interface RecipesPageProps {
    filters: IRecipeFilters;
}

function RecipesPage({ filters }: RecipesPageProps) {

    const [recipes, setRecipes] = useState<IData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        const controller = new AbortController();

        setLoading(true);
        setError(null);

        // Esperar 500 ms antes de consultar la API
        const timeout = setTimeout(async () => {

            const result = await fetchRecipes(controller.signal, filters);

            // Comprobar si la petición ha sido cancelada
            if (controller.signal.aborted) {
                return;
            }

            if (result.error) {
                consoleLog(result);
                setError(result.error.message);
                setRecipes([]);
            } else {
                //Ordenar alfabéticamente las recetas
                setRecipes(
                    [...result.data].sort((a, b) =>
                        a.name.localeCompare(b.name, "es", { sensitivity: "base" })
                    )
                );
            }

            setLoading(false);

        }, 500);

        // Limpiar temporizador y cancelar petición anterior
        return () => {
            clearTimeout(timeout);
            controller.abort();
        };

    }, [filters.name, filters.category]);

    if (loading) {
        return <p>Cargando recetas...</p>;
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    if (recipes.length === 0) {
        return <p className="no_recipes">No hay recetas</p>;
    }

    return (
        <section className={styles.recipes_list}>
            {recipes.map(recipe => (
                <RecipeCard
                    key={recipe._id}
                    recipe={recipe}
                />
            ))}
        </section>
    );
}

export default RecipesPage;