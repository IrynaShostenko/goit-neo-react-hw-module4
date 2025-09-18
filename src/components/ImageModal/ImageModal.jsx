import ReactModal from "react-modal";
import styles from "./ImageModal.module.css";

ReactModal.setAppElement("#root");

function ImageModal({ data, onClose }) {
  return (
    <ReactModal
      isOpen={!!data}
      onRequestClose={onClose}
      className={styles.modal}
      overlayClassName={styles.overlay}
    >
      <img src={data.urls.regular} alt={data.alt_description} />
      <div className={styles.meta}>
        <p>Автор: {data.user.name}</p>
        <p>Лайки: {data.likes}</p>
        {data.description && <p>{data.description}</p>}
      </div>
    </ReactModal>
  );
}
export default ImageModal;
