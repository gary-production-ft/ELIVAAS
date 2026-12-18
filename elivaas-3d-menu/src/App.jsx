import React, { useState } from "react";
import { BRAND } from "./data/menuData";
import Menu3DSection from "./components/Menu3DSection";

export default function App() {
  const [plate, setPlate] = useState([]);
  const [plateOpen, setPlateOpen] = useState(false);
  const [ticketMode, setTicketMode] = useState(false);
  const [villa, setVilla] = useState("");

  return (
    <div className="site-architecture">
      {/* 1. ARCHITECTURAL TOP NAVIGATION (Ballena-inspired) */}
      <header className="arch-nav">
        <a href="#home" className="arch-logo">ELIVAAS</a>
        <nav className="arch-links" aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#philosophy">About</a>
          <a href="#menu-module">Menu</a>
          <a href="#spaces">Gallery</a>
          <a href="#location">Location</a>
        </nav>
        <button
          type="button"
          className="plate-btn liquid-glass"
          onClick={() => {
            setTicketMode(false);
            setPlateOpen(true);
          }}
        >
          <span>Plate</span>
          <span className="plate-count">{plate.length}</span>
        </button>
      </header>

      {/* 2. HERO MODULE */}
      <section id="home" className="arch-hero">
        <div className="arch-hero-media">
          <img src="/assets/hero-thali.jpg" alt="Elivaas Igatpuri dining table" />
          <div className="arch-hero-scrim" />
        </div>
        <div className="arch-hero-content">
          <span className="arch-kicker">ELIVAAS · IGATPURI</span>
          <h1 className="arch-hero-title">Soulful flavours &amp; everyday classics</h1>
          <p className="arch-hero-sub">
            A quiet culinary reflection of the Sahyadri hills — freshly prepared, no shortcuts.
          </p>
          <a href="#menu-module" className="luxury-btn gold" style={{ textDecoration: "none" }}>
            Explore Menu
          </a>
        </div>
      </section>

      {/* 3. PHILOSOPHY / ABOUT MODULE (Asymmetric 2-Column) */}
      <section id="philosophy" className="arch-section arch-about">
        <div className="arch-container arch-split">
          <div className="arch-copy">
            <span className="arch-kicker">01 / THOUGHTFUL HOSPITALITY</span>
            <h2 className="arch-heading">From chai to dessert, every meal feels like home.</h2>
            <p className="arch-body">
              Rooted in homestyle Indian warmth and hillside calm, our kitchen moves gently with the
              rhythm of the day — from morning parathas and coastal idlis to slow-simmered curries
              and warm gulab jamun.
            </p>
            <div className="arch-metrics">
              <div>
                <strong>50+</strong>
                <span>Everyday dishes &amp; regional favourites</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Breakfast selections per guest</span>
              </div>
            </div>
          </div>
          <div className="arch-frame">
            <img src="/assets/cat-breakfast.jpg" alt="Wholesome morning platter" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 4. 3D MENU MODULE (UNTOUCHED 3D LIQUID GLASS CAROUSEL) */}
      <Menu3DSection
        plate={plate}
        setPlate={setPlate}
        plateOpen={plateOpen}
        setPlateOpen={setPlateOpen}
        ticketMode={ticketMode}
        setTicketMode={setTicketMode}
        villa={villa}
        setVilla={setVilla}
      />

      {/* 5. GALLERY / SPACES MODULE (3-Column Architectural Grid) */}
      <section id="spaces" className="arch-section arch-gallery">
        <div className="arch-container">
          <div className="arch-section-head">
            <span className="arch-kicker">03 / THE TABLE</span>
            <h2 className="arch-heading">Three Chapters of the Day</h2>
          </div>
          <div className="arch-grid-3">
            <article className="arch-tile">
              <div className="arch-tile-media">
                <img src="/assets/cat-breakfast.jpg" alt="Wholesome Breakfasts" loading="lazy" />
              </div>
              <span className="arch-kicker">I · MORNINGS</span>
              <h3>Wholesome Breakfasts</h3>
              <p>Indian hot classics and continental comforts — choose any two items.</p>
            </article>
            <article className="arch-tile">
              <div className="arch-tile-media">
                <img src="/assets/cat-lunch-dinner.jpg" alt="Lunch and Dinner" loading="lazy" />
              </div>
              <span className="arch-kicker">II · MIDDAY &amp; EVENING</span>
              <h3>Lunch &amp; Dinner</h3>
              <p>Homestyle curries, paneer, chicken, fragrant rice, and warm tawa breads.</p>
            </article>
            <article className="arch-tile">
              <div className="arch-tile-media">
                <img src="/assets/cat-desserts.jpg" alt="Desserts and Snacks" loading="lazy" />
              </div>
              <span className="arch-kicker">III · SWEET FINALE</span>
              <h3>Desserts &amp; Snacks</h3>
              <p>Crisp papads, garden salads, gulab jamun, and chef&apos;s daily dessert.</p>
            </article>
          </div>
        </div>
      </section>

      {/* 6. LOCATION, HOURS & FOOTER */}
      <footer id="location" className="arch-footer">
        <div className="arch-container arch-footer-grid">
          <div>
            <span className="arch-kicker">LOCATION</span>
            <h3 className="arch-footer-title">Elivaas · Igatpuri</h3>
            <p className="arch-body">Private Villa Dining · Igatpuri, Maharashtra</p>
          </div>
          <div>
            <span className="arch-kicker">DINING HOURS</span>
            <p className="arch-body">
              Breakfast · 08:00 – 10:30<br />
              Lunch · 13:00 – 15:30<br />
              Dinner · 19:30 – 22:30
            </p>
          </div>
          <div>
            <span className="arch-kicker">ALLERGEN NOTE</span>
            <p className="arch-body">{BRAND.allergenNote}</p>
          </div>
        </div>
        <div className="arch-wordmark">ELIVAAS</div>
      </footer>
    </div>
  );
}
