import type { IData } from "../../services/apiService";
import FavoriteButton from "../favorites/FavoriteButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faClock,
    faFireBurner,
    faSignal,
    faUsers
} from "@fortawesome/free-solid-svg-icons";

import styles from "./RecipeDetailInfo.module.css";

interface RecipeDetailInfoProps {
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

function RecipeDetailInfo({ recipe }: RecipeDetailInfoProps) {

    return (
        <div className={styles.detail__info}>
            {/* Favoritos */}
            <div className={styles.detail__title}>
                <h1>{recipe.name}</h1>
                <FavoriteButton recipe={recipe} />
            </div>

            {/* Información */}
            <p className={styles.detail__description}>
                {recipe.description}
            </p>

            <span className={styles.detail__category}>
                {recipe.category?.name}
            </span>

            <div className={styles.detail__details}>

                <div>
                    <FontAwesomeIcon icon={faClock} />
                    <span>Preparación: {recipe.preparationTime} min</span>
                </div>

                <div>
                    <FontAwesomeIcon icon={faFireBurner} />
                    <span>Cocción: {recipe.cookingTime} min</span>
                </div>

                <div>
                    <FontAwesomeIcon icon={faSignal} />
                    <span>{getDifficultyLabel(recipe.difficulty)}</span>
                </div>

                <div>
                    <FontAwesomeIcon icon={faUsers} />
                    <span>{recipe.servings} raciones</span>
                </div>

            </div>

            {recipe.origin && (
                <p className={styles.detail__origin}>
                    <strong>Origen:</strong> {recipe.origin}
                </p>
            )}

            {/* Notas */}
            {recipe.notes && (
                <div className={styles.detail__notes}>
                    <h2>Notas</h2>
                    <p>{recipe.notes}</p>
                </div>
            )}

        </div>

    );
}

export default RecipeDetailInfo;