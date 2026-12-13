import { RouterProvider } from "react-router";
import router from "./router";
import { FavoriteProvider } from "./context/favoritesContext";
import ScrollToTopButton from "./components/navigation/ScrollToTopButton";

function App() {
    return (
        <FavoriteProvider>
            <RouterProvider router={router} />
            <ScrollToTopButton />
        </FavoriteProvider>
    );
}

export default App;
