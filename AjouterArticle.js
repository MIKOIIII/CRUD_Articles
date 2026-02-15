import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AjouterArticle.css";

export default function AjouterArticle({ articles, setArticles }) {
  const [nom, setNom] = useState("");
  const [prix, setPrix] = useState("");
  const [quantite, setQuantite] = useState("");
  const navigate = useNavigate();

  const ajouter = (e) => {
    e.preventDefault();
    const newArticle = {
      id: articles.length + 1,
      nom,
      prix: Number(prix),
      quantite: Number(quantite),
    };
    setArticles([...articles, newArticle]);
    navigate("/"); // الرجوع إلى الصفحة الرئيسية
  };

  return (
    <div>
      <h3>Ajouter un article</h3>
      <form onSubmit={ajouter}>
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Prix"
          value={prix}
          onChange={(e) => setPrix(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Quantité"
          value={quantite}
          onChange={(e) => setQuantite(e.target.value)}
          required
        />
        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}
