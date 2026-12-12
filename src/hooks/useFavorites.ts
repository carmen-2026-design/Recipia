import { useContext } from "react";
import { FavoriteContext } from "../context/favoritesContext";

function useFavorites() {
    const context = useContext(FavoriteContext);

    if (!context) {
        throw new Error(
            "useFavorites debe utilizarse dentro de FavoriteProvider"
        );
    }

    return context;
}

export default useFavorites;