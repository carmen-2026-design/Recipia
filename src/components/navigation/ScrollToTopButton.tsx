import styles from "./ScrollToTopButton.module.css";
import arrowUp from "../../assets/images/flecha_scroll_arriba.png";

function ScrollToTopButton() {

    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <button
            className={styles["scroll-to-top-button"]}
            type="button"
            onClick={handleScrollToTop}
            aria-label="Volver arriba"
            title="Volver arriba"
        >
            <img
                className={styles["scroll-to-top-button__icon"]}
                src={arrowUp}
                alt="imagen flecha hacia arriba"
                width={25}
                height={25}
            />
        </button>
    );
}

export default ScrollToTopButton;