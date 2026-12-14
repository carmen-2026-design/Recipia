import useFavorites from "../hooks/useFavorites";
import RecipeCard from "../components/recipes/RecipeCard";
import styles from "./Favorites.module.css";
import backgroundImage from "../assets/images/background_recipes.jpeg";

function Favorites() {
    const { favorites } = useFavorites();

    return (
        <div
            className={styles.favorites}
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className={styles.favorites_gap}>
                <div className={styles.favorites__header}>
                    <div className={styles.favorites__title}>
                        <h1>Mis recetas favoritas</h1>
                    </div>
                </div>

                {favorites.length === 0 ? (
                    <div className={styles.favorites__emptyWrapper}>
                        <p className={styles.favorites__empty}>
                            Aún no tienes recetas favoritas.
                        </p>
                    </div>
                ) : (
                    <div className={styles.favorites__grid}>
                        {favorites.map((recipe) => (
                            <RecipeCard
                                key={recipe._id}
                                recipe={recipe}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Favorites;