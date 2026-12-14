import { useNavigate, useLoaderData } from "react-router";
import styles from "./RecipeDetailPage.module.css";
import RecipeDetailCard from "../components/recipes/RecipeDetailCard";
import type { IRecipeResult } from "../services/apiService";
import backgroundImage from "../assets/images/background_recipes.jpeg";

function RecipeDetailPage() {
    const navigate = useNavigate();

    // Obtener los datos de la receta del loader
    const result = useLoaderData() as IRecipeResult;

    //Volver a la página desde la que se viene
    const handleBack = () => {
        navigate(-1);
    };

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

            {result.error && (
                <p>{result.error.message}</p>
            )}

            {result.data && (
                <RecipeDetailCard recipe={result.data} />
            )}
        </div>
    );
}

export default RecipeDetailPage;