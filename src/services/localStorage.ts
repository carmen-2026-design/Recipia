import { useState, useEffect, type Dispatch, type SetStateAction } from "react";
import { consoleError } from "./logService";


//parse (opcional): valida o limpia lo leído; si devuelve null se usa initialValue
function useLocalStorage<T>(key: string, initialValue: T, parse?: (datos: unknown) => T | null): [T, Dispatch<SetStateAction<T>>] {
    const [valor, setValor] = useState<T>(() => {
        try {
            const result = localStorage.getItem(key);
            if (result === null) {
                return initialValue;
            }
            const datos: unknown = JSON.parse(result);
            return parse ? (parse(datos) ?? initialValue) : (datos as T);
        } catch (e) {
            consoleError(e); //JSON corrupto o localStorage no disponible
            return initialValue;
        }
    });
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(valor));
        } catch (e) {
            consoleError(e); //sin espacio o localStorage no disponible
        }
    }, [key, valor]);
    return [valor, setValor];
}

export default useLocalStorage;