import { createBrowserRouter } from "react-router";
import Root from "./pages/Root";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import ErrorPage from "./pages/ErrorPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import { fetchRecipes, fetchRecipeById } from "./services/apiService";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        errorElement: <ErrorPage />,
        HydrateFallback: () => <p>Cargando aplicación...</p>,
        children: [
            {
                index: true,
                element: <Home />,
                loader: async ({ request }) => {
                    const url = new URL(request.url);

                    const filters = {
                        name: url.searchParams.get("name") || "",
                        category: url.searchParams.get("category") || ""
                    };

                    return await fetchRecipes(request.signal, filters);
                },
                HydrateFallback: () => <p>Cargando recetas...</p>,
                // Los cambios en los filtros los gestionará RecipesPage
                shouldRevalidate: ({ currentUrl, nextUrl, defaultShouldRevalidate }) => {
                    if (
                        currentUrl.pathname === nextUrl.pathname &&
                        currentUrl.search !== nextUrl.search
                    ) {
                        return false;
                    }

                    return defaultShouldRevalidate;
                }
            },
            {
                path: "favorites",
                element: <Favorites />
            },
            {
                path: "recipe/:id",
                element: <RecipeDetailPage />,
                loader: async ({ params, request }) => {
                    if (!params.id) {
                        throw new Response("No se ha indicado una receta.", {
                            status: 400,
                        });
                    }

                    return await fetchRecipeById(params.id, request.signal);
                },
                HydrateFallback: () => <p>Cargando receta...</p>,
            }
        ]
    }
]);

export default router;