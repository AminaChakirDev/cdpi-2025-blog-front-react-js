import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ArticlePage.css";
import OptimizedImage from "../components/OptimizedImage";

export default function ArticlePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoading(true);
    setError("");

    fetch(`${import.meta.env.VITE_API_URL}/articles/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Impossible de récupérer cet article.");
        }
        return response.json();
      })
      .then((data) => {
        setArticle(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Une erreur est survenue lors du chargement de l’article.");
        setIsLoading(false);
      });
  }, [id]);

  function deleteArticle() {
    fetch(`${import.meta.env.VITE_API_URL}/articles/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Impossible de supprimer l’article");
        }
        navigate("/articles");
      })
      .catch((err) => {
        console.error(err);
        setError(
          err.message || "Une erreur est survenue lors de la suppression"
        );
      });
  }

  if (isLoading) {
    return (
      <div className="article-page__status">Chargement de l’article...</div>
    );
  }

  if (error) {
    return (
      <div className="article-page__status article-page__status--error">
        <p>{error}</p>
        <button onClick={() => navigate("/articles")}>
          Retour à la liste des articles
        </button>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="article-page__status article-page__status--error">
        <p>Article introuvable.</p>
        <button onClick={() => navigate("/articles")}>
          Retour à la liste des articles
        </button>
      </div>
    );
  }

  const formattedDate = new Date(article.createdAt).toLocaleDateString(
    "fr-FR",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <main className="article-page">
      <article className="article-page__card">
        <button
          className="article-page__back"
          onClick={() => navigate("/articles")}
        >
          ← Retour aux articles
        </button>

        <OptimizedImage
          src={article.image}
          alt="Aperçu"
          width="300"
          height="300"
        />

        <div className="article-page__meta">
          <span className="article-page__category">{article.categoryName}</span>
          <span className="article-page__date">{formattedDate}</span>
          <span className="article-page__likes">❤️ {article.likeCount}</span>
        </div>

        <h1 className="article-page__title">{article.title}</h1>

        <p className="article-page__content">{article.content}</p>

        <button onClick={deleteArticle}>Supprimer l'article</button>

        {!article.isPublished && (
          <p className="article-page__badge article-page__badge--draft">
            Article non publié
          </p>
        )}
      </article>
    </main>
  );
}
