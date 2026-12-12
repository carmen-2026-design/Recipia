import { Outlet } from "react-router";

import Header from "../components/header/Header";

function Root() {

    return (
        <>
            <Header />
            {/* indica dónde se mostrará la página correspondiente a la ruta seleccionada */}
            <Outlet />
        </>
    );
}

export default Root;