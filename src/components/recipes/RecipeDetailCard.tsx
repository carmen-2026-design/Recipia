import type { IData } from "../../services/apiService";
import type { SyntheticEvent } from "react";

import defaultImage from "../../assets/images/recipe-default.avif";
import FavoriteButton from "../favorites/FavoriteButton";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faClock,
    faFireBurner,
    faSignal,
    faUsers
} from "@fortawesome/free-solid-svg-icons";

import styles from "./RecipeDetailCard.module.css";

interface RecipeDetailCardProps {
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

const getUnitLabel = (unit: string, quantity: number) => {
    const units: Record<string, { singular: string; plural: string }> = {
        tbsp: { singular: "cucharada", plural: "cucharadas" },
        tsp: { singular: "cucharadita", plural: "cucharaditas" },
        pinch: { singular: "pizca", plural: "pizcas" },
        unit: { singular: "unidad", plural: "unidades" }
    };

    const unitInfo = units[unit.toLowerCase()];

    if (!unitInfo) {
        return unit;
    }

    return quantity === 1 ? unitInfo.singular : unitInfo.plural;
};

function RecipeDetailCard({ recipe }: RecipeDetailCardProps) {

    const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
        event.currentTarget.src = defaultImage;
    };

    return (
        <article className={styles.detail}>

            {/* Cabecera: imagen e información */}
            <section className={styles.detail__header}>

                <div className={styles.detail__image}>
                    <img
                        src={recipe.image || defaultImage}
                        alt={recipe.name}
                        onError={handleImageError}
                    />
                </div>

                <div className={styles.detail__info}>

                    <div className={styles.detail__title}>
                        <h1>{recipe.name}</h1>
                        <FavoriteButton recipe={recipe} />
                    </div>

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
            </section>

            {/* Ingredientes y preparación */}
            <div className={styles.detail__recipeContent}>

                {/* Ingredientes */}
                <section className={styles.detail__section}>
                    <h2>Ingredientes</h2>

                    <ul className={styles.detail__ingredients}>
                        {recipe.ingredients.map((ingredient, index) => (
                            <li key={index}>
                                <div className={styles.detail__ingredientMain}>
                                    <span className={styles.detail__ingredientQuantity}>
                                        {ingredient.quantity}{" "}
                                        {getUnitLabel(ingredient.unit, ingredient.quantity)}
                                    </span>

                                    <span className={styles.detail__ingredientName}>
                                        {ingredient.name}
                                        {ingredient.optional && (
                                            <span className={styles.detail__optional}>
                                                (Opcional)
                                            </span>
                                        )}
                                    </span>
                                </div>

                                {ingredient.observations && (
                                    <p>{ingredient.observations}</p>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Preparación */}
                <section className={styles.detail__section}>
                    <h2>Preparación</h2>

                    <ol className={styles.detail__steps}>
                        {[...recipe.steps]
                            .sort((a, b) => a.order - b.order)
                            .map((step) => (
                                <li key={step.order}>
                                    {step.description}
                                </li>
                            ))}
                    </ol>
                </section>

            </div>

            

        </article>
    );
}

export default RecipeDetailCard;