import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ListeArticles from "./components/ListeArticles";
import AjouterArticle from "./components/AjouterArticle";
import ModifierArticle from "./components/ModifierArticle";
import "./App.css";

export default function App() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const data = [
      { id: 1, nom: "PC Asus", prix: 25000, quantite: 24 },
      { id: 2, nom: "TV LG", prix: 3000, quantite: 210 },
      { id: 3, nom: "TV Samsung", prix: 17000, quantite: 460 },
    ];
    setArticles(data);
  }, []);

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-brand">
              <span className="brand-icon">📦</span>
              <span className="brand-name">Gestion Stock</span>
            </div>
            <div className="nav-links">
              <Link to="/" className="nav-link">
                <span className="nav-icon">🏠</span>
                Liste
              </Link>
              <Link to="/ajouter" className="nav-link">
                <span className="nav-icon">➕</span>
                Ajouter
              </Link>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<ListeArticles articles={articles} setArticles={setArticles} />}
            /> 
            <Route
              path="/ajouter"
              element={<AjouterArticle articles={articles} setArticles={setArticles} />}
            />
            <Route
              path="/modifier/:id"
              element={<ModifierArticle articles={articles} setArticles={setArticles} />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}