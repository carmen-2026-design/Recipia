import type { IData } from "../../services/apiService";
// Imagen genérica provisional
import defaultImage from "../../assets/images/recipe_default.webp"
import styles from "./RecipeCard.module.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faFireBurner, faSignal, faUsers } from "@fortawesome/free-solid-svg-icons";
import FavoriteButton from "../favorites/FavoriteButton";
// import ErrorMessage from "../messages/ErrorMessage/ErrorMessage";

interface RecipeCardProps {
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

                <div className={styles.recipe__favorite}>
                    <FavoriteButton recipe={recipe} />
                </div>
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

                <span className={styles.recipe__category}>
                    {recipe.category?.name}
                </span>
            </div>

        </article>
    );
}

export default RecipeCard;