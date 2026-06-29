import { useState } from "react"

export function ArticleCard({ title, author }) {
  const [isFavorite, setIsFavorite] = useState(false)
  return (
    <div className="article-card">
      <h2>{title}</h2>
      <p>{author}</p>
      <button onClick={() => setIsFavorite(!isFavorite)}>
         {isFavorite ? "❤️ Ajouté aux favoris" : "Ajouter aux favoris"}
      </button>
    </div>
  )
}
