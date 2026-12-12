import { createContext, type ReactNode, } from "react";
import useLocalStorage from "../services/localStorage";
import type { IData } from "../services/apiService";


interface IFavoriteProvider{
    children: ReactNode
}

interface IFavoritesContextType {
  favorites: IData[];
  isFavorite: (_id: IData['_id']) => boolean;
  addFavorite: (recipe: IData) => void;
  removeFavorite: (_id: IData['_id']) => void;
  toggleFavorite: (recipe: IData) => void;
}

const FavoriteContext = createContext<IFavoritesContextType | null>(null)


//Valida lo leído de localStorage: descarta lo que no sea receta y los duplicados por _id
function parseFavorites(datos: unknown): IData[] | null {
    if (!Array.isArray(datos)) {
        return null;
    }
    const vistos = new Set<string>();
    const result: IData[] = [];
    for (const item of datos) {
        if (
            item && typeof item === "object" &&
            typeof item._id === "string" && item._id !== "" &&
            typeof item.name === "string" &&
            !vistos.has(item._id)
        ) {
            vistos.add(item._id);
            result.push(item as IData);
        }
    }
    return result;
}


function FavoriteProvider({ children} : IFavoriteProvider) {
    const [favorites, setFavorites] = useLocalStorage<IData[]>("favorites", [], parseFavorites);

    function isFavorite(_id : IData['_id']) {
        return favorites.some(f => f._id === _id);
    }
    function addFavorite(element : IData) {
        setFavorites(old => old.some(f => f._id === element._id) ? old : [ ...old, element ])
    }
    function removeFavorite(_id : IData['_id']) {
        setFavorites(old => old.filter(f => f._id !== _id))
    }
    function toggleFavorite(element : IData) {
        if (isFavorite(element._id)) {
            removeFavorite(element._id)
        } else {
            addFavorite(element);
        }
    }

    return (
        <FavoriteContext.Provider 
            value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}>
            {children}
        </FavoriteContext.Provider>
    )
}

export {
    FavoriteContext,
    FavoriteProvider
}
