import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticleThumbnail from "./ArticleThumbnail";
import { expect, it } from "vitest";

const article = {
  id: 1,
  title: "Mon premier article",
  categoryName: "React",
  content: "Ceci est le contenu de l'article",
  image: "image.jpg",
  likeCount: 10,
  createdAt: "2024-01-01",
};
it("affiche la catégorie de l'article", () => {
  render(
    <MemoryRouter>
      <ArticleThumbnail article={article} />
    </MemoryRouter>,
  );
  expect(screen.getByText("React")).toBeInTheDocument();
});
