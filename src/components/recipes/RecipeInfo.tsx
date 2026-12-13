import type { IData } from "../../services/apiService";
import styles from "./RecipeInfo.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faClock,
    faFireBurner,
    faSignal,
    faUsers
} from "@fortawesome/free-solid-svg-icons";

interface RecipeInfoProps {
    recipe: IData;
}

const getDifficultyLabel = (difficulty: string) => {
    const difficulties: Record<string, string> = {
        easy: "Fácil",
        medium: "Media",
        hard: "Difícil"
    };

    return difficulties[difficulty.toLowerCase()] || difficulty;
};

function RecipeInfo({ recipe }: RecipeInfoProps) {
    return (
        <>
            {/* Descripción */}
            <p className={styles.recipe__description}>
                {recipe.description}
            </p>

            {/* Detalles */}
            <div className={styles.recipe__details}>

                <div className={styles.recipe__detail}>
                    <FontAwesomeIcon icon={faClock} />
                    <span>{recipe.preparationTime} min</span>
                </div>

                <div className={styles.recipe__detail}>
                    <FontAwesomeIcon icon={faFireBurner} />
                    <span>{recipe.cookingTime} min</span>
                </div>

                <div className={styles.recipe__detail}>
                    <FontAwesomeIcon icon={faSignal} />
                    <span>{getDifficultyLabel(recipe.difficulty)}</span>
                </div>

                <div className={styles.recipe__detail}>
                    <FontAwesomeIcon icon={faUsers} />
                    <span>{recipe.servings}</span>
                </div>

            </div>

            {/* Categoría */}
            <span className={styles.recipe__category}>
                {recipe.category?.name}
            </span>
        </>

    );
}

export default RecipeInfo;