import React from "react";
import "./ArticleThumbnail.css";
import { useNavigate } from "react-router-dom";
import OptimizedImage from "./OptimizedImage";

export default function ArticleThumbnail({ article }) {
  const navigate = useNavigate();
  const { id, title, categoryName, content, image, likeCount, createdAt } =
    article;

  const formattedDate = new Date(createdAt).toLocaleDateString("fr-FR");

  const excerpt =
    content && content.length > 100 ? content.slice(0, 100) + "…" : content;

  function handleClick() {
    navigate(`/articles/${id}`);
  }

  return (
    <article className="article-card" onClick={handleClick}>
      <div className="article-card__image-wrapper">
        <OptimizedImage
          src={image}
          alt="Aperçu"
          width="300"
          height="300"
        />
      </div>

      <div className="article-card__content">
        <p className="article-card__category">{categoryName}</p>

        <h3 className="article-card__title">{title}</h3>

        <p className="article-card__excerpt">{excerpt}</p>

        <div className="article-card__footer">
          <span className="article-card__meta">{formattedDate}</span>
          <span className="article-card__likes">❤️ {likeCount}</span>
        </div>
      </div>
    </article>
  );
}
