import useFavorites from "../hooks/useFavorites";
import RecipeCard from "../components/recipes/RecipeCard";
import styles from "./Favorites.module.css";
import backgroundImage from "../assets/images/background_recipes.jpeg";

function Favorites() {
    const { favorites } = useFavorites();

    return (
        <div className={styles.favorites_gap}
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <h1>Mis recetas favoritas</h1>

            {favorites.length === 0 ? (
                <p>Aún no tienes recetas favoritas.</p>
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
    );
}

export default Favorites;