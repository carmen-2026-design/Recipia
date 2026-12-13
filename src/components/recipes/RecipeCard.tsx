import type { IData } from "../../services/apiService";
import type { CSSProperties, SyntheticEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

import defaultImage from "../../assets/images/recipe-default.avif";
import styles from "./RecipeCard.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faClock,
    faFireBurner,
    faSignal,
    faUsers
} from "@fortawesome/free-solid-svg-icons";

import FavoriteButton from "../favorites/FavoriteButton";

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

    const navigate = useNavigate();

    // Referencias para comprobar si el nombre excede el ancho disponible
    const titleContainerRef = useRef<HTMLDivElement>(null);
    const titleTextRef = useRef<HTMLHeadingElement>(null);

    const [scrollDistance, setScrollDistance] = useState(0);

    // Calcular cuánto debe desplazarse el nombre
    useEffect(() => {

        const checkOverflow = () => {
            if (titleContainerRef.current && titleTextRef.current) {

                const distance =
                    titleTextRef.current.scrollWidth -
                    titleContainerRef.current.clientWidth;

                setScrollDistance(Math.max(0, distance));
            }
        };

        checkOverflow();

        const observer = new ResizeObserver(checkOverflow);

        if (titleContainerRef.current) {
            observer.observe(titleContainerRef.current);
        }

        if (titleTextRef.current) {
            observer.observe(titleTextRef.current);
        }

        return () => observer.disconnect();

    }, [recipe.name]);

    // Imagen alternativa si no existe o no carga la imagen de la receta
    const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
        event.currentTarget.src = defaultImage;
    };

    // Navegar al detalle de la receta
    const handleViewRecipe = () => {
        navigate(`/recipe/${recipe._id}`);
    };

    return (
        <article className={styles.recipe}>

            {/* Imagen */}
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

            {/* Contenido */}
            <div className={styles.recipe__content}>

                {/* Nombre con desplazamiento automático */}
                <div
                    ref={titleContainerRef}
                    className={styles.recipe__titleContainer}
                >
                    <h2
                        ref={titleTextRef}
                        className={`${styles.recipe__title} ${
                            scrollDistance > 0
                                ? styles.recipe__title_overflow
                                : ""
                        }`}
                        style={{
                            "--scroll-distance": `${scrollDistance}px`
                        } as CSSProperties}
                    >
                        {recipe.name}
                    </h2>
                </div>

                {/* Descripción */}
                <p className={styles.recipe__description}>
                    {recipe.description}
                </p>

                {/* Detalles */}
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

                {/* Categoría */}
                <span className={styles.recipe__category}>
                    {recipe.category?.name}
                </span>

            </div>

            {/* Botón */}
            <div className={styles.recipe__view}>
                <button
                    type="button"
                    className={styles.recipe__button}
                    onClick={handleViewRecipe}
                >
                    Ver receta
                </button>
            </div>

        </article>
    );
}

export default RecipeCard;