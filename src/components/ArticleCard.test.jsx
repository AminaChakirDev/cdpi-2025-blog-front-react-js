import { render, screen } from "@testing-library/react";
import { ArticleCard } from "./ArticleCard";
import { expect, it } from "vitest";
import userEvent from "@testing-library/user-event";

it("affiche le titre de l'article", () => {
  render(<ArticleCard title="Mon premier article" author="Alice" />);

  expect(screen.getByText("Mon premier article")).toBeInTheDocument();
});

it("affiche l'auteur de l'article", () => {
  render(<ArticleCard title="Mon premier article" author="Alice" />);

  expect(screen.getByText("Alice")).toBeInTheDocument();
});

it("ajoute l'article aux favoris au clic", async () => {
  render(<ArticleCard title="Mon premier article" author="Alice" />);

  // Avant le clic : le bouton affiche le texte initial
  expect(screen.getByText("Ajouter aux favoris")).toBeInTheDocument();

  // On simule un clic utilisateur sur le bouton
  await userEvent.click(screen.getByRole("button"));

  // Après le clic : le texte du bouton a changé
  expect(screen.getByText("❤️ Ajouté aux favoris")).toBeInTheDocument();
});
