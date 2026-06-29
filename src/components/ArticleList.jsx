import { useEffect, useState } from "react";
import ArticleThumbnail from "./ArticleThumbnail";
import { useNavigate } from "react-router-dom";
import "./ArticleList.css";
import { useFetch } from "../hooks/useFetch";

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [articlesFiltered, setArticlesFiltered] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();
  const { apiFetch } = useFetch();

  function handleClick() {
    navigate("/");
  }

  function handleChange(event) {
    const filteredArray = articles.filter((article) =>
      article.title.toLowerCase().includes(event.target.value.toLowerCase()),
    );
    setArticlesFiltered(filteredArray);
  }

  useEffect(() => {
    apiFetch( import.meta.env.VITE_API_URL + "/articles")
      .then((response) => {
        if (!response.ok) {
          return response.json().then((data) => {
            throw new Error(data.message);
          });
        }
        return response.json();
      })
      .then((data) => {
        setArticles(data);
        setArticlesFiltered(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;

  return (
    <div className="article-list">
      <div className="article-list__topbar">
        <h2 className="article-list__title">Liste des articles</h2>
        <input
          type="text"
          placeholder="Rechercher un article..."
          onChange={handleChange}
          className="article-list__search"
        />
      </div>
      <ul className="article-list__grid">
        {articlesFiltered &&
          articlesFiltered.map((article) => (
            <li key={article.id} className="article-list__item">
              <ArticleThumbnail article={article} />
            </li>
          ))}
      </ul>
      <button className="article-list__button" onClick={handleClick}>
        Retour à l'accueil
      </button>
    </div>
  );
}
