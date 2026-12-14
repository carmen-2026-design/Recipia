import {API_URL} from "../config/constants";
import { consoleError } from "./logService";

//Datos de las recetas
export interface ICategory {
    _id: string;
    name: string;
    slug: string;
    description: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface IIngredient {
    observations: string;
    name: string;
    quantity: number;
    unit: string;
    section: string;
    optional: boolean;
}

export interface IStep {
    order: number;
    description: string;
}

export interface IAuthorizedUser {
    userId: string;
    username: string;
}

export interface IReview {
    _id: string;
    userId: string;
    username: string;
    text: string;
    createdAt: string;
}

export interface IData {
    _id: string;
    image?: string;
    name: string;
    description: string;
    origin: string;
    url: string;
    category: ICategory;
    difficulty: string;
    preparationTime: number;
    cookingTime: number;
    servings: number;
    notes: string;
    visibility: string;
    authorizedUsers: IAuthorizedUser[];
    ingredients: IIngredient[];
    steps: IStep[];
    reviews: IReview[];
    createdAt: string;
    updatedAt: string;
}

// Filtros
export interface IRecipeFilters {
    name: string;
    category: string;
}

// Resultado de la petición de recetas
export interface IRecipesResult { 
    data: IData[]; 
    error: Error | null;
}

async function fetchRecipes(
    signal: AbortSignal, 
    filters: IRecipeFilters = { name: "", category: "" }
): Promise<IRecipesResult> {
    try {
        const params = new URLSearchParams();

        if (filters.name?.trim()) {
            params.append("name", filters.name.trim());
        }

        if (filters.category) {
            params.append("category", filters.category);
        }

        const query = params.toString();

        const url = `${API_URL}/recipe${query ? `?${query}` : ""}`;
        
        const result = await fetch(url, { signal });
        
        if(!result.ok){
            throw new Error("La respuesta ha sido fallida");
        }
        const datos: IData[] = await result.json();
        
        return {
            data: datos,
            error: null
        };

    } catch (e) {
        if (e instanceof Error) {
            if(e.name !== "AbortError"){
                consoleError(e);
            }

            return {
                data: [],
                error: {
                    name: e.name,
                    message: e.message
                }
            };
        }

        return {
            data: [],
            error: {
                name: "UnknownError",
                message: "Error desconocido en la API"
            }
        };
    }
}

//Resultado de la petición de una receta concreta
export interface IRecipeResult {
    data: IData | null;
    error: Error | null;
}

// Devuelve los datos de una receta dado su id
async function fetchRecipeById(
    id: string, 
    signal: AbortSignal 
): Promise<IRecipeResult> {
    try {
        const result = await fetch(`${API_URL}/recipe/${id}`, { signal });

        if (!result.ok) {
            throw new Error("No se ha podido recuperar la receta");
        }

        const datos: IData = await result.json();

        return {
            data: datos,
            error: null
        };

    } catch (e) {
        if (e instanceof Error) {
            if (e.name !== "AbortError") {
                consoleError(e);
            }

            return {
                data: null,
                error: e
            };
        }

        return {
            data: null,
            error: new Error("Error desconocido en la API")
        };
    }
}

export {
    fetchRecipes,
    fetchRecipeById
}