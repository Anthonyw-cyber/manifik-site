import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDown, ArrowUpRight, Coffee, Gift, Heart, Sparkles } from "lucide-react";
import "./style.css";

function Confetti() {
  const pieces = Array.from({ length: 204 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    delay: `${(i % 9) * 0.11}s`,
    rotate: `${(i * 47) % 360}deg`,
    color: ["#fff4a8", "#ffffff", "#ff9eb5", "#9ee8db"][i % 4],
  }));
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece, i) => (
        <span key={i} style={{ left: piece.left, animationDelay: piece.delay, background: piece.color, rotate: piece.rotate }} />
      ))}
    </div>
  );
}

function App() {
  const [revealed, setRevealed] = useState(false);

  return (
    <main className={`page ${revealed ? "is-revealed" : ""}`}>
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#accueil" aria-label="Manifik, accueil">
          <span className="wordmark-icon">m</span>
          <span>manifik</span>
        </a>
        <span className="top-note">un cadeau à créer soi-même</span>
      </header>

      {!revealed ? (
        <section className="intro" id="accueil">
          <div className="decor decor-left">✳</div>
          <div className="decor decor-right">✳</div>
          <div className="intro-copy">
            <p className="eyebrow"><Sparkles size={15} /> Une petite surprise t'attend</p>
            <h1>Un cadeau<br /><em>à façonner</em><br />de tes mains.</h1>
            <p className="intro-text">Prends une pause, laisse parler ta créativité… et prépare-toi à passer un joli moment.</p>
            <button className="discover-button" onClick={() => setRevealed(true)}>
              Découvrir mon cadeau <ArrowUpRight size={19} />
            </button>
            <span className="micro-note">Promis, c'est une surprise créative ♡</span>
          </div>
          <div className="hero-art" aria-label="Illustration de tasse en céramique">
            <div className="sun-shape" />
            <div className="sparkle s1">✦</div>
            <div className="sparkle s2">✧</div>
            <div className="cup">
              <div className="cup-handle" />
              <div className="cup-body"><span className="cup-heart">♥</span></div>
              <div className="cup-base" />
            </div>
            <div className="art-caption">made with love<br />and a little clay</div>
          </div>
          <div className="scroll-hint"><ArrowDown size={15} /> fais défiler, la magie continue</div>
        </section>
      ) : (
        <section className="reveal-section">
          <Confetti />
          <div className="reveal-heading">
            <p className="eyebrow"><Heart size={15} fill="currentColor" /> Surprise !</p>
            <h1>Tu as reçu<br /><em>un moment</em><br />rien qu'à toi.</h1>
            <p>Et si on faisait place à la créativité ?</p>
          </div>

          <article className="voucher">
            <div className="voucher-top">
              <div className="seal"><span>♥</span><small>MANIFIK<br />CÉRAMIC CAFÉ</small></div>
              <div className="voucher-label">BON CADEAU <span>✳</span></div>
            </div>
            <div className="voucher-content">
              <div className="voucher-main">
                <p className="voucher-kicker">Une expérience créative</p>
                <h2>2h30 de<br /><em>bonheur à peindre.</em></h2>
                <p className="voucher-desc">Une session chez Manifik, le céramic café, pour choisir ta pièce, la décorer et profiter d'une pause gourmande.</p>
              </div>
              <div className="voucher-details">
                <div className="detail"><span className="detail-icon"><Coffee size={20} /></span><span><b>Boisson & gourmandises</b><small>comprises dans ton cadeau</small></span></div>
                <div className="detail"><span className="detail-icon"><Gift size={20} /></span><span><b>Choix de ta pièce</b><small>à personnaliser selon tes envies</small></span></div>
                <div className="detail"><span className="detail-icon"><Sparkles size={20} /></span><span><b>Quand tu veux</b><small>à Colmar ou Strasbourg</small></span></div>
              </div>
            </div>
            <div className="voucher-bottom">
              <span>un souvenir fait de tes mains ♡</span>
              <span className="voucher-stamp">MANIFIK</span>
            </div>
          </article>

          <p className="closing">À toi de jouer, artiste !</p>
          <button className="again-button" onClick={() => setRevealed(false)}>Revoir la surprise</button>
        </section>
      )}

      <footer className="footer">
        <span>MANIFIK · CÉRAMIC CAFÉ CRÈME</span>
        <span>un peu de couleur dans la journée <b>♥</b></span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
