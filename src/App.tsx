import { RouterProvider } from "react-router";
import router from "./router";
import { FavoriteProvider } from "./context/favoritesContext";

function App() {
    return (
        <FavoriteProvider>
            <RouterProvider router={router} />;
        </FavoriteProvider>
    );
}

export default App;
