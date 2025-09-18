import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import SearchBar from "./components/SearchBar/SearchBar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import ImageModal from "./components/ImageModal/ImageModal";

const API_KEY = "Vhax55WUmcWR1u6DKAjnKHHoXoxrHQqWa49PfyRq5tY";
const BASE_URL = "https://api.unsplash.com/search/photos";


function App() {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalData, setModalData] = useState(null);

  const anchorRef = useRef(null);
  const prevLenRef = useRef(0);

  useEffect(() => {
    if (!query) return;

    const fetchImages = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(BASE_URL, {
          params: { query, page, per_page: 12, client_id: API_KEY },
        });
        setImages(prev => (page === 1 ? data.results : [...prev, ...data.results]));
        setError(null);
      } catch (e) {
        console.error(e);
        setError("Сталася помилка під час завантаження.");
        toast.error("Щось пішло не так 😢");
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [query, page]);

  useEffect(() => {
    const grew = images.length > prevLenRef.current;
    if (page > 1 && !loading && grew) {
      anchorRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
    prevLenRef.current = images.length;
  }, [images, loading, page]);

  const handleSearch = (newQuery) => {
    setQuery(newQuery);
    setPage(1);
    setImages([]);
  };

  return (
    <div>
      <SearchBar onSubmit={handleSearch} />

      {error ? (
        <ErrorMessage message={error} />
      ) : (
        <>
          <ImageGallery images={images} onImageClick={setModalData} />
          <div ref={anchorRef} />
          {images.length > 0 && !loading && (
            <LoadMoreBtn onClick={() => setPage(p => p + 1)} />
          )}
        </>
      )}

      {loading && <Loader />}
      {modalData && <ImageModal data={modalData} onClose={() => setModalData(null)} />}
    </div>
  );
}

export default App;
