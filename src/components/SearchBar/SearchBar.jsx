import { useState } from "react";
import toast from "react-hot-toast";
import styles from "./SearchBar.module.css";

function SearchBar({ onSubmit }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) {
      toast.error("Введіть запит!");
      return;
    }
    onSubmit(value.trim());
    setValue("");
  };

  return (
    <header className={styles.header}>
  <form className={styles.form} onSubmit={handleSubmit}>
    <div className={styles.field}>
      <button
        type="submit"
        aria-label="Search"
        className={styles.iconBtn}
      />
      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search images and photos"
      />
    </div>
  </form>
</header>
  );
}

export default SearchBar;
