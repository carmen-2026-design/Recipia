import type { IData } from "../../services/apiService";

// Imagen genérica provisional
import defaultImage from "../../assets/images/recipe_default.webp"

interface RecipeCardProps {
    recipe: IData;
}

function RecipeCard({ recipe }: RecipeCardProps) {

    const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
        event.currentTarget.src = defaultImage;
    };

    return (
        <article className="recipe-card">

            <div className="recipe-card__image">
                <img
                    src={recipe.image || defaultImage}
                    alt={recipe.name}
                    onError={handleImageError}
                />
            </div>

            <div className="recipe-card__content">

                <h2 className="recipe-card__title">
                    {recipe.name}
                </h2>

                <p className="recipe-card__description">
                    {recipe.description}
                </p>

                <div className="recipe-card__details">

                    <div className="recipe-card__detail">
                        <span>Preparación</span>
                        <strong>{recipe.preparationTime} min</strong>
                    </div>

                    <div className="recipe-card__detail">
                        <span>Cocción</span>
                        <strong>{recipe.cookingTime} min</strong>
                    </div>

                    <div className="recipe-card__detail">
                        <span>Dificultad</span>
                        <strong>{recipe.difficulty}</strong>
                    </div>

                    <div className="recipe-card__detail">
                        <span>Raciones</span>
                        <strong>{recipe.servings}</strong>
                    </div>

                </div>

                <span className="recipe-card__category">
                    {recipe.category?.name}
                </span>

            </div>

        </article>
    );
}

export default RecipeCard;