import "./ArticleCreatePage.css";
import { useFetch } from "../hooks/useFetch";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function ArticleCreatePage() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const { apiFetch } = useFetch();

  async function handleSubmitForm(data) {
    try {
      const result = await apiFetch( import.meta.env.VITE_API_URL + "/articles", {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (result?.validationErrors) {
        result.validationErrors.forEach(({ path, msg }) => {
          setError(path, { message: msg });
        });
        return;
      }

      toast.success("Article créé avec succès !");
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  }

  return (
    <div className="page-container">
      <h1>Créer un article</h1>

      <form onSubmit={handleSubmit(handleSubmitForm)} className="article-form">
        <fieldset>
          <label htmlFor="title">Titre</label>
          <input
            id="title"
            type="text"
            placeholder="Titre"
            {...register("title", {
              //required: "Le titre est obligatoire.",
              // minLength: {
              //   value: 3,
              //   message: "Le titre doit faire au moins 3 caractères.",
              // },
              maxLength: {
                value: 30,
                message:
                  "Le titre ne doit pas comporter plus de 30 caractères.",
              },
            })}
          />
          {errors.title && <p>{errors.title.message}</p>}
        </fieldset>

        <fieldset>
          <label htmlFor="content">Contenu</label>
          <textarea
            id="content"
            placeholder="Contenu"
            {...register("content", {
              required: "Le contenu est obligatoire.",
              minLength: {
                value: 10,
                message: "Le contenu doit faire au moins 10 caractères.",
              },
              maxLength: {
                value: 255,
                message:
                  "Le titre ne doit pas comporter plus de 255 caractères.",
              },
            })}
          />
          {errors.content && <p>{errors.content.message}</p>}
        </fieldset>

        <button type="submit">Créer l'article</button>
      </form>
    </div>
  );
}
