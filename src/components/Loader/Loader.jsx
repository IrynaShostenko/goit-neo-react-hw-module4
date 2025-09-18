import { ClipLoader } from "react-spinners";
import styles from "./Loader.module.css";

function Loader() {
  return (
    <div className={styles.wrapper}>
      <ClipLoader size={50} color="#3f51b5" />
    </div>
  );
}
export default Loader;
