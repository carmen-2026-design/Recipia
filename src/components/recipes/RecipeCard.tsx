import type { IData } from "../../services/apiService";

// Imagen genérica provisional
import defaultImage from "../../assets/images/recipe_default.webp"
import styles from "./RecipeCard.module.css"

interface RecipeCardProps {
    recipe: IData;
}

function RecipeCard({ recipe }: RecipeCardProps) {

    const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
        event.currentTarget.src = defaultImage;
    };

    return (
        <article className={styles.recipe}>

            <div className={styles.recipe__image}>
                <img
                    src={recipe.image || defaultImage}
                    alt={recipe.name}
                    onError={handleImageError}
                />
            </div>

            <div className={styles.recipe__content}>

                <h2 className={styles.recipe__title}>
                    {recipe.name}
                </h2>

                <p className={styles.recipe__description}>
                    {recipe.description}
                </p>

                <div className={styles.recipe__details}>

                    <div className={styles.recipe__detail}>
                        <span>⏱️</span>
                        <span>{recipe.preparationTime} min</span>
                    </div>

                    <div className={styles.recipe__detail}>
                        <span>🍳</span>
                        <span>{recipe.cookingTime} min</span>
                    </div>

                    <div className={styles.recipe__detail}>
                        <span>📊</span>
                        <span>{recipe.difficulty}</span>
                    </div>

                    <div className={styles.recipe__detail}>
                        <span>👥</span>
                        <span>{recipe.servings}</span>
                    </div>

                </div>

                <span className={styles.recipe__category}>
                    {recipe.category?.name}
                </span>
            </div>

        </article>
    );
}

export default RecipeCard;