import React from "react";
import { useNavigate } from "react-router-dom";
import "./ListeArticles.css";

export default function ListeArticles({ articles, setArticles }) {
  const navigate = useNavigate();

  const supprimer = (id) => {
    setArticles(articles.filter((a) => a.id !== id));
  };

  return (
    <div>
      <h2>Liste des Articles</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prix</th>
            <th>Quantité</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((art) => (
            <tr key={art.id}>
              <td>{art.id}</td>
              <td>{art.nom}</td>
              <td>{art.prix}</td>
              <td>{art.quantite}</td>
              <td>
                <button onClick={() => navigate(`/modifier/${art.id}`)}>
                  Modifier
                </button>
                <button onClick={() => supprimer(art.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
