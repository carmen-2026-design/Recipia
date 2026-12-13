import type { IData } from "../../services/apiService";
import styles from "./RecipeIngredients.module.css";

interface RecipeIngredientsProps {
    recipe: IData;
}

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

function RecipeIngredients({ recipe }: RecipeIngredientsProps) {

    return (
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
    );
}

export default RecipeIngredients;