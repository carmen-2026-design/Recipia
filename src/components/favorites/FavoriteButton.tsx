import styles from "./FavoriteButton.module.css";
import type { IData } from "../../services/apiService";
import useFavorites from "../../hooks/useFavorites";
import imgNormal from "../../assets/images/recipe_normal.webp";
import imgFavorita from "../../assets/images/recipe_favorite.webp";

interface FavoriteButtonProps{
    recipe: IData;
}

function FavoriteButton({recipe}: FavoriteButtonProps){
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(recipe._id);

    return(
        <button
            type="button"
            className={`${styles.favorite__button} ${favorite ? styles.favorite__button_active : ""}`}
            onClick={() => toggleFavorite(recipe)}
            aria-pressed={favorite}
            aria-label={favorite ? "Quitar de favoritos" : "Añadir a favoritos"}
            title={favorite ? "Quitar de favoritos" : "Añadir a favoritos"}
        >
        <img
            className={styles.favorite__icon}
            src={favorite ? imgFavorita : imgNormal}
            alt=""
            aria-hidden="true"
        />
        </button>
    );
}

export default FavoriteButton;