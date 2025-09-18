import styles from "./LoadMoreBtn.module.css";

function LoadMoreBtn({ onClick }) {
  return <button className={styles.btn} onClick={onClick}>Load more</button>;
}

export default LoadMoreBtn;