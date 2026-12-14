import { useRouteError, isRouteErrorResponse, Link} from "react-router";


function ErrorPage() {
    const error = useRouteError();
    console.error(error);
    if (isRouteErrorResponse(error)) {
        return (
            <div>
                <h1>{error.status} {error.statusText}</h1>
                <p>{error.data}</p>
                <Link to="/">Volver al inicio</Link>
            </div>
        );
    }
    return (
        <div>
            <h1>Algo ha ido mal</h1>
            <p>
                {error instanceof Error
                    ? error.message
                    : "Error desconocido"}
            </p>
        </div>
    );
}

export default ErrorPage;