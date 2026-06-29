import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function ArticleEditPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data));
  }, [id]);

  function handleSubmit(event) {
    event.preventDefault();

    fetch(`${import.meta.env.VITE_API_URL}/articles/${article.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(article),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Erreur HTTP : ${res.status}`);
        navigate("/articles");
      })
      .catch((err) => setError(err.message));
  }

  if (error) return <p>Y a une erreur</p>;
  if (!article) return <p>Aucune donnée trouvée.</p>;

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        value={article.title}
        onChange={(e) => setArticle({ ...article, title: e.target.value })}
      />
    </form>
  );
}
