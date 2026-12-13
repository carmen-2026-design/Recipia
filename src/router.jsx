import { createBrowserRouter } from "react-router";

import Root from "./pages/Root";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import ErrorPage from "./pages/ErrorPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "favorites",
                element: <Favorites />
            },
            {
                path: "recipe/:id",
                element: <RecipeDetailPage />
            }
        ]
    }
]);

export default router;