import { NavLink } from "react-router";

import styles from "./Header.module.css";

function Header() {

    return (
        <header className={styles.header}>

            <div className={styles.header__content}>

                <NavLink to="/" className={styles.header__logo}>
                    Recipia
                </NavLink>

                <nav className={styles.header__nav}>

                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            isActive
                                ? `${styles.header__link} ${styles.active}`
                                : styles.header__link
                        }
                    >
                        Inicio
                    </NavLink>

                    <NavLink
                        to="/favorites"
                        className={({ isActive }) =>
                            isActive
                                ? `${styles.header__link} ${styles.active}`
                                : styles.header__link
                        }
                    >
                        Favoritos
                    </NavLink>

                </nav>

            </div>

        </header>
    );
}

export default Header;