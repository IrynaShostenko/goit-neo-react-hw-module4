import styles from "./ImageCard.module.css";

function ImageCard({ image, onClick }) {
   const alt = image?.alt_description || "photo by Unsplash user";
  return (
    <div className={styles.card} >
      <img
        className={styles.img}
        src={image.urls.small}
        alt={alt}
        loading="lazy"
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onClick();
        }}
      />
    </div>
  );
}

export default ImageCard;