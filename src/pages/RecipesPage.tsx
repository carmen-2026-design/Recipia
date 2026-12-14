import { useEffect, useRef, useState } from "react";
import { consoleLog } from "../services/logService";
import { fetchRecipes, type IData, type IRecipeFilters, type IRecipesResult } from "../services/apiService";
import RecipeCard from "../components/recipes/RecipeCard";
import styles from "./RecipesPage.module.css";

interface RecipesPageProps {
    filters: IRecipeFilters;
    initialResult: IRecipesResult;
}

function sortByName(items: IData[]): IData[] {
    return [...items].sort((a, b) =>
        a.name.localeCompare(b.name, "es", { sensitivity: "base" })
    );
}

// function RecipesPage({ filters, initialResult }: RecipesPageProps) {

//     const [recipes, setRecipes] = useState<IData[]>(() =>
//         //Ordenar alfabéticamente las recetas que vienen del loader inicial
//         [...initialResult.data].sort((a, b) =>
//             a.name.localeCompare(b.name, "es", {
//                 sensitivity: "base"
//             })
//         )
//     );
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(initialResult.error?.message ?? null);

//     // Guardar los filtros anteriores
//     const previousFilters = useRef(filters);

//     useEffect(() => {
//         // Evitar una petición al cargar inicialmente el componente
//         if (
//             previousFilters.current.name === filters.name &&
//             previousFilters.current.category === filters.category
//         ) {
//             return;
//         }

//         previousFilters.current = filters;

//         const controller = new AbortController();

//         setLoading(true);
//         setError(null);

//         // Esperar 500 ms antes de consultar la API
//         const timeout = setTimeout(async () => {

//             const result = await fetchRecipes(controller.signal, filters);

//             // Comprobar si la petición ha sido cancelada
//             if (controller.signal.aborted) {
//                 return;
//             }

//             if (result.error) {
//                 consoleLog(result);
//                 setError(result.error.message);
//                 setRecipes([]);
//             } else {
//                 //Ordenar alfabéticamente las recetas
//                 setRecipes(
//                     [...result.data].sort((a, b) =>
//                         a.name.localeCompare(b.name, "es", { sensitivity: "base" })
//                     )
//                 );
//             }
//             setLoading(false);
//         }, 500);

//         // Limpiar temporizador y cancelar petición anterior
//         return () => {
//             clearTimeout(timeout);
//             controller.abort();
//         };

//     }, [filters.name, filters.category]);

//     if (loading) {
//         return <p>Cargando recetas...</p>;
//     }

//     if (error) {
//         return <p className="error">{error}</p>;
//     }

//     if (recipes.length === 0) {
//         return <p className="no_recipes">No hay recetas</p>;
//     }

//     return (
//         <section className={styles.recipes_list}>
//             {recipes.map(recipe => (
//                 <RecipeCard
//                     key={recipe._id}
//                     recipe={recipe}
//                 />
//             ))}
//         </section>
//     );
// }

function RecipesPage({ initialResult, filters }: RecipesPageProps) {
    const isFirstRender = useRef(true);

    const [recipes, setRecipes] = useState<IData[]>(() =>
        initialResult.error ? [] : sortByName(initialResult.data)
    );
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(() =>
        initialResult.error ? initialResult.error.message : null
    );

    useEffect(() => {
        // En el montaje inicial ya tenemos los datos del loader de Home
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const controller = new AbortController();

        const timeout = setTimeout(async () => {
            setLoading(true);
            setError(null);

            const result = await fetchRecipes(controller.signal, filters);

            if (controller.signal.aborted) {
                return;
            }

            if (result.error) {
                consoleLog(result);
                setError(result.error.message);
                setRecipes([]);
            } else {
                setRecipes(sortByName(result.data));
            }

            setLoading(false);
        }, 500);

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
            {recipes.map((recipe) => (
                <RecipeCard
                    key={recipe._id}
                    recipe={recipe}
                />
            ))}
        </section>
    );
}

export default RecipesPage;