import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";

import styles from "./RecipeDetailPage.module.css";
import RecipeDetailCard from "../components/recipes/RecipeDetailCard";

import { fetchRecipeById, type IData } from "../services/apiService";

import backgroundImage from "../assets/images/background_recipes.jpeg";

function RecipeDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [recipe, setRecipe] = useState<IData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    //Volver a la página desde la que se viene
    const handleBack = () => {
        navigate(-1);
    };

    useEffect(() => {
        if (!id) {
            setError("No se ha indicado una receta.");
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        async function loadRecipe() {
            setLoading(true);
            setError(null);

            const result = await fetchRecipeById(id, controller.signal);

            if (controller.signal.aborted) {
                return;
            }

            if (result.error) {
                setError(result.error.message);
            } else {
                setRecipe(result.data);
            }

            setLoading(false);
        }

        loadRecipe();

        return () => {
            controller.abort();
        };

    }, [id]);

    return (
        <div className={styles.recipe__detail} 
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <button
                type="button"
                className={styles.detail__back}
                onClick={handleBack}
            >
                ← Volver
            </button>

            {loading && <p>Cargando receta...</p>}

            {error && <p>{error}</p>}

            {!loading && recipe && (
                <RecipeDetailCard recipe={recipe} />
            )}

        </div>
    );
}

export default RecipeDetailPage;