import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./ModifierArticle.css";

export default function ModifierArticle({ articles, setArticles }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const article = articles.find((a) => a.id === Number(id));

  const [nom, setNom] = useState("");
  const [prix, setPrix] = useState("");
  const [quantite, setQuantite] = useState("");

  useEffect(() => {
    if (article) {
      setNom(article.nom);
      setPrix(article.prix);
      setQuantite(article.quantite);
    }
  }, [article]);

  const modifier = (e) => {
    e.preventDefault();
    const newArticles = articles.map((a) =>
      a.id === Number(id) ? { ...a, nom, prix, quantite } : a
    );
    setArticles(newArticles);
    navigate("/");
  };

  if (!article) return <p>Article introuvable.</p>;

  return (
    <div>
      <h3>Modifier l’article</h3>
      <form onSubmit={modifier}>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <input
          type="number"
          value={prix}
          onChange={(e) => setPrix(e.target.value)}
          required
        />
        <input
          type="number"
          value={quantite}
          onChange={(e) => setQuantite(e.target.value)}
          required
        />
        <button type="submit">Mettre à jour</button>
      </form>
    </div>
  );
}
