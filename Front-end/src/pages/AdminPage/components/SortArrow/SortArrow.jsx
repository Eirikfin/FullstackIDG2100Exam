import styles from "./SortArrow.module.scss";

const SortArrow = ({ order }) => {
    return (
        order === "asc" ? (
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var(--text-color)" className={styles.arrow}><path d="m280-400 200-200 200 200H280Z"/></svg>
        ) : (
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var(--text-color)" className={styles.arrow}><path d="M480-360 280-560h400L480-360Z"/></svg>
        )
    )
};

export default SortArrow;