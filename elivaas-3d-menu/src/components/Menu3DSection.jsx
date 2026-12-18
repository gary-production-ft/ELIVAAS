import React, { useEffect, useMemo, useRef, useState } from "react";
import { BRAND, MENU_ITEMS, SECTIONS } from "../data/menuData";
import Ambient3DScene from "./Ambient3DScene";

function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
}

function DishPhoto({ item }) {
  const [failed, setFailed] = useState(false);
  const src = `/assets/dishes/${item.slug || toSlug(item.name)}.jpg`;

  if (failed) {
    return (
      <div className="monogram-box">
        <div className="monogram-ring">{getInitials(item.name)}</div>
        <span className="monogram-cat">{item.cat}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={item.name}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default function Menu3DSection({
  plate,
  setPlate,
  plateOpen,
  setPlateOpen,
  ticketMode,
  setTicketMode,
  villa,
  setVilla
}) {
  const [section, setSection] = useState("breakfast");
  const [diet, setDiet] = useState("ALL");
  const [cat, setCat] = useState("ALL");
  const [search, setSearch] = useState("");
  const [variants, setVariants] = useState({
    "bf-paratha": "Aloo",
    "bf-eggs-to-order": "Sunny side up"
  });
  const [toast, setToast] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [inspectedItem, setInspectedItem] = useState(null);
  const [winWidth, setWinWidth] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1200));

  useEffect(() => {
    const onResize = () => setWinWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const reducedMotion = useMemo(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
    []
  );

  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const stageRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });
  const [tick, setTick] = useState(0);

  const sectionItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (section === "lunchDinner") return item.section === "lunchDinner" || item.alsoLunch;
      return item.section === section;
    });
  }, [section]);

  const categories = useMemo(
    () => ["ALL", ...new Set(sectionItems.map((i) => i.cat))],
    [sectionItems]
  );

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sectionItems.filter((item) => {
      if (diet === "V" && item.diet !== "V") return false;
      if (diet === "N" && !item.diet.startsWith("N")) return false;
      if (cat !== "ALL" && item.cat !== cat) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [sectionItems, diet, cat, search]);

  useEffect(() => {
    targetScrollRef.current = 0;
    setActiveIndex(0);
  }, [section, diet, cat, search]);

  useEffect(() => {
    let rafId = 0;
    const loop = () => {
      const diff = targetScrollRef.current - currentScrollRef.current;
      if (Math.abs(diff) > 0.001) {
        currentScrollRef.current += diff * (reducedMotion ? 1 : 0.11);
        setTick((t) => (t + 1) % 100000);
      }
      if (visibleItems.length > 0) {
        const raw = Math.round(currentScrollRef.current);
        const norm = ((raw % visibleItems.length) + visibleItems.length) % visibleItems.length;
        setActiveIndex((prev) => (prev !== norm ? norm : prev));
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [visibleItems.length, reducedMotion]);

  function showToast(msg) {
    setToast(msg);
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => setToast(""), 2400);
  }

  // Non-passive wheel listener so mouse-wheel over the 3D stage rotates cards smoothly
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (visibleItems.length === 0) return;
      e.preventDefault();
      const delta = (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * 0.004;
      targetScrollRef.current += delta;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [visibleItems.length]);

  function handlePointerDown(e) {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: targetScrollRef.current,
      moved: 0
    };
  }

  function handlePointerMove(e) {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.moved = Math.max(dragRef.current.moved, Math.abs(dx));
    targetScrollRef.current = dragRef.current.startScroll - dx * 0.008;
  }

  function handlePointerUp() {
    dragRef.current.active = false;
  }

  function addToPlate(item) {
    if (navigator.vibrate) try { navigator.vibrate(12); } catch {}
    const chosenVariant = item.options ? variants[item.id] || item.options[0] : null;
    setPlate((prev) => {
      const next = [...prev];
      const bfCount = next.filter((p) => p.section === "breakfast").length;
      if (item.section === "breakfast" && bfCount >= 2) {
        const idx = next.findIndex((p) => p.section === "breakfast");
        next.splice(idx, 1);
        showToast("Breakfast includes two items — updated selection");
      } else {
        showToast(`Added ${item.name}`);
      }
      next.push({ ...item, variant: chosenVariant, uid: `${item.id}-${Date.now()}` });
      return next;
    });
  }

  const count = visibleItems.length;
  const scrollPos = currentScrollRef.current;
  const cardSpacing = winWidth < 480 ? 236 : winWidth < 780 ? 265 : 335;
  const activeItem = visibleItems[activeIndex] || null;
  const breakfastCount = plate.filter((p) => p.section === "breakfast").length;

  return (
    <section id="menu-module" className="menu-3d-module">
      <Ambient3DScene orbitAngleRef={currentScrollRef} reducedMotion={reducedMotion} />

      <div className="top-bar">
        <div className="header-row">
          <div className="brand-lockup">
            <span className="brand-eyebrow">02 / CULINARY MENU</span>
            <h2 className="brand-name">{BRAND.title}</h2>
          </div>

          <nav className="section-tabs liquid-glass" aria-label="Menu sections">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`tab-pill ${section === s.id ? "active" : ""}`}
                onClick={() => {
                  setSection(s.id);
                  setCat("ALL");
                }}
              >
                {s.id === "breakfast" ? "Breakfast" : s.id === "lunchDinner" ? "Lunch & Dinner" : "Desserts"}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="plate-btn liquid-glass"
            onClick={() => {
              setTicketMode(false);
              setPlateOpen(true);
            }}
          >
            <span>My Plate</span>
            <span className="plate-count">
              {section === "breakfast" && breakfastCount > 0 ? `${breakfastCount}/2` : plate.length}
            </span>
          </button>
        </div>

        <div className="filter-row">
          <div className="subcat-scroll">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${cat === c ? "active" : ""}`}
                onClick={() => setCat(c)}
              >
                {c === "ALL" ? "All" : c}
              </button>
            ))}
          </div>

          <div className="right-filters">
            <div className="segmented" role="group" aria-label="Dietary filter">
              {[
                { id: "ALL", label: "All" },
                { id: "V", label: "Veg" },
                { id: "N", label: "Non-Veg" }
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`seg-btn ${diet === d.id ? "active" : ""}`}
                  onClick={() => setDiet(d.id)}
                >
                  {d.label}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="search-input"
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search dishes"
            />
          </div>
        </div>
      </div>

      {/* 3D Orbital Liquid Glass Stage (untouched 3D geometry) */}
      <div
        ref={stageRef}
        className="stage-3d"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {count === 0 ? (
          <div className="modal-panel liquid-glass" style={{ textAlign: "center" }}>
            <h3 style={{ margin: 0, fontFamily: "var(--font-serif)", fontWeight: 500 }}>No matching dishes</h3>
            <button
              type="button"
              className="luxury-btn gold"
              onClick={() => {
                setDiet("ALL");
                setCat("ALL");
                setSearch("");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="orbit-world" data-tick={tick}>
            {visibleItems.map((item, idx) => {
              let offset = idx - (scrollPos % count);
              if (offset > count / 2) offset -= count;
              if (offset < -count / 2) offset += count;

              const absOff = Math.abs(offset);
              if (absOff > 2.4) return null;

              const isFront = absOff < 0.45;
              const tx = offset * cardSpacing;
              const ty = absOff * 10;
              const tz = -absOff * 190;
              const rotY = -offset * 24;
              const sc = Math.max(0.76, 1 - absOff * 0.12);
              const transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${rotY}deg) scale(${sc})`;
              const opacity = Math.max(0.2, 1 - absOff * 0.28);

              return (
                <article
                  key={item.id}
                  className={`dish-card-3d liquid-glass ${isFront ? "is-front" : ""}`}
                  style={{
                    transform,
                    opacity,
                    zIndex: Math.round(100 - absOff * 10)
                  }}
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty("--sx", `${((e.clientX - r.left) / r.width) * 100}%`);
                    e.currentTarget.style.setProperty("--sy", `${((e.clientY - r.top) / r.height) * 100}%`);
                  }}
                  onClick={() => {
                    if (dragRef.current.moved > 10) return;
                    if (!isFront) {
                      targetScrollRef.current += offset;
                    } else {
                      setInspectedItem(item);
                    }
                  }}
                >
                  <div className="card-media">
                    <DishPhoto item={item} />
                  </div>
                  <div className="card-content">
                    <div className="card-meta-row">
                      <span className="card-cat-label">{item.cat}</span>
                      <span className={`diet-square ${item.diet === "V" ? "veg" : "nonveg"}`} />
                    </div>
                    <div>
                      <h3 className="card-dish-name">{item.name}</h3>
                      <p className="card-dish-desc">{item.desc}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {activeItem && (
        <div className="detail-footer">
          <div className="active-summary">
            <h3 className="active-title">{activeItem.name}</h3>
            <p className="active-desc">
              {activeItem.desc} · {section === "breakfast" ? "Breakfast includes 2 items" : "Free pick"}
            </p>
          </div>

          <div className="detail-controls">
            {activeItem.options &&
              activeItem.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`chip ${(variants[activeItem.id] || activeItem.options[0]) === opt ? "active" : ""}`}
                  onClick={() => setVariants((v) => ({ ...v, [activeItem.id]: opt }))}
                >
                  {opt}
                </button>
              ))}
            <button
              type="button"
              className="luxury-btn"
              onClick={() => (targetScrollRef.current = Math.round(targetScrollRef.current - 1))}
              aria-label="Previous dish"
            >
              Prev
            </button>
            <button
              type="button"
              className="luxury-btn"
              onClick={() => (targetScrollRef.current = Math.round(targetScrollRef.current + 1))}
              aria-label="Next dish"
            >
              Next
            </button>
            <button type="button" className="luxury-btn gold" onClick={() => addToPlate(activeItem)}>
              Add to Plate
            </button>
          </div>
        </div>
      )}

      {toast && <div className="toast-bar liquid-glass">{toast}</div>}

      {/* Dish Pop-Up Card */}
      {inspectedItem && (
        <div className="modal-backdrop" onClick={() => setInspectedItem(null)}>
          <div className="modal-panel pop-in liquid-glass" onClick={(e) => e.stopPropagation()}>
            <div className="card-media" style={{ height: "auto", aspectRatio: "16 / 10", borderRadius: 16, border: "1px solid var(--hairline)" }}>
              <DishPhoto item={inspectedItem} />
            </div>
            <div className="card-meta-row">
              <span className="card-cat-label">{inspectedItem.cat}</span>
              <span className={`diet-square ${inspectedItem.diet === "V" ? "veg" : "nonveg"}`} />
            </div>
            <h3 style={{ margin: 0, fontFamily: "var(--font-serif)", fontSize: 30, fontWeight: 600 }}>
              {inspectedItem.name}
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--ivory-muted)", lineHeight: 1.6 }}>
              {inspectedItem.desc}
            </p>
            {inspectedItem.options && (
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {inspectedItem.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`chip ${(variants[inspectedItem.id] || inspectedItem.options[0]) === opt ? "active" : ""}`}
                    onClick={() => setVariants((v) => ({ ...v, [inspectedItem.id]: opt }))}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                className="luxury-btn gold"
                style={{ flex: 1 }}
                onClick={() => {
                  addToPlate(inspectedItem);
                  setInspectedItem(null);
                }}
              >
                Add to Plate
              </button>
              <button type="button" className="luxury-btn" onClick={() => setInspectedItem(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {plateOpen && (
        <div className="modal-backdrop" onClick={() => setPlateOpen(false)}>
          <div
            className="modal-panel liquid-glass"
            style={ticketMode ? { background: "#F4EEE3", color: "#0B0A09" } : undefined}
            onClick={(e) => e.stopPropagation()}
          >
            {!ticketMode ? (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <h3 style={{ margin: 0, fontFamily: "var(--font-serif)", fontSize: 30, fontWeight: 500 }}>
                    My Plate
                  </h3>
                  <button type="button" className="chip" onClick={() => setPlate([])}>
                    Clear
                  </button>
                </div>
                {plate.length === 0 ? (
                  <p style={{ color: "var(--ivory-muted)", fontSize: 14, margin: "12px 0" }}>
                    Drag or click Prev/Next to explore and add dishes to your plate.
                  </p>
                ) : (
                  <ul className="plate-list">
                    {plate.map((p) => (
                      <li key={p.uid} className="plate-item">
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span className={`diet-square ${p.diet === "V" ? "veg" : "nonveg"}`} />
                          <span>
                            {p.name}
                            {p.variant ? ` (${p.variant})` : ""}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="chip"
                          onClick={() => setPlate((prev) => prev.filter((x) => x.uid !== p.uid))}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <p style={{ margin: 0, fontSize: 11.5, color: "var(--ivory-faint)" }}>{BRAND.allergenNote}</p>
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    type="button"
                    className="luxury-btn gold"
                    style={{ flex: 1 }}
                    disabled={plate.length === 0}
                    onClick={() => setTicketMode(true)}
                  >
                    Show to Server
                  </button>
                  <button type="button" className="luxury-btn" onClick={() => setPlateOpen(false)}>
                    Close
                  </button>
                </div>
              </>
            ) : (
              <>
                <div style={{ borderBottom: "1px solid rgba(11,10,9,0.18)", paddingBottom: 12 }}>
                  <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    Elivaas · Igatpuri
                  </div>
                  <h3 style={{ margin: "4px 0 0", fontFamily: "var(--font-serif)", fontSize: 32, fontWeight: 500 }}>
                    Table Selection
                  </h3>
                </div>
                <input
                  type="text"
                  placeholder="Villa / Room Number (Optional)"
                  value={villa}
                  onChange={(e) => setVilla(e.target.value)}
                  style={{
                    minHeight: 44,
                    padding: "0 14px",
                    borderRadius: 8,
                    border: "1px solid rgba(11,10,9,0.22)",
                    background: "transparent",
                    color: "#0B0A09"
                  }}
                />
                <ul className="plate-list">
                  {plate.map((p) => (
                    <li
                      key={p.uid}
                      className="plate-item"
                      style={{ borderBottomColor: "rgba(11,10,9,0.14)", fontFamily: "var(--font-serif)", fontSize: 20 }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span className={`diet-square ${p.diet === "V" ? "veg" : "nonveg"}`} />
                        <span>
                          {p.name}
                          {p.variant ? ` (${p.variant})` : ""}
                        </span>
                      </div>
                      <span style={{ fontSize: 13, fontFamily: "var(--font-sans)" }}>1</span>
                    </li>
                  ))}
                </ul>
                <p style={{ margin: 0, fontSize: 12, color: "rgba(11,10,9,0.7)" }}>{BRAND.allergenNote}</p>
                <button
                  type="button"
                  className="luxury-btn"
                  style={{ borderColor: "#0B0A09", color: "#0B0A09" }}
                  onClick={() => setTicketMode(false)}
                >
                  Back to Plate
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
