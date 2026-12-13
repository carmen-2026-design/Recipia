import type { IData } from "../../services/apiService";
import type { SyntheticEvent } from "react";
import defaultImage from "../../assets/images/recipe-default.avif";
import styles from "./RecipeDetailCard.module.css";
import RecipeDetailInfo from "./RecipeDetailInfo";
import RecipeIngredients from "./RecipeIngredients";

interface RecipeDetailCardProps {
    recipe: IData;
}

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

                <RecipeDetailInfo recipe={recipe} />
            </section>

            {/* Ingredientes y preparación */}
            <div className={styles.detail__recipeContent}>
                {/* Ingredientes */}
                <RecipeIngredients recipe={recipe} />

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