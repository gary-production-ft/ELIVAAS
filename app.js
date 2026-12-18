(() => {
  const state = {
    activeMeal: "breakfast",
    dietFilter: "ALL",
    searchQuery: "",
    printView: false,
    // Separate trays per meal so guests can plan both Breakfast & Lunch/Dinner
    selections: {
      breakfast: [], // [{ id, name, diet, variant, qty: 1 }]
      lunchDinner: [] // [{ id, name, diet, variant, qty }]
    },
    selectedVariants: {
      "bf-paratha": "Aloo",
      "bf-eggs-to-order": "Sunny side up"
    },
    notes: {
      breakfast: "",
      lunchDinner: ""
    }
  };

  // DOM Elements
  const els = {
    mealTabs: document.querySelectorAll(".meal-tab"),
    dietPills: document.querySelectorAll(".diet-pill"),
    searchInput: document.getElementById("menu-search"),
    clearSearchBtn: document.getElementById("clear-search"),
    ruleTitle: document.getElementById("rule-title"),
    ruleDesc: document.getElementById("rule-desc"),
    categoryJump: document.getElementById("category-jump"),
    menuSections: document.getElementById("menu-sections"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    trayMealLabel: document.getElementById("tray-meal-label"),
    breakfastProgress: document.getElementById("breakfast-progress"),
    slot1: document.getElementById("slot-1"),
    slot2: document.getElementById("slot-2"),
    progressCaption: document.getElementById("progress-caption"),
    trayItems: document.getElementById("tray-items"),
    clearTrayBtn: document.getElementById("clear-tray-btn"),
    guestNote: document.getElementById("guest-note"),
    copyOrderBtn: document.getElementById("copy-order-btn"),
    trayFeedback: document.getElementById("tray-feedback"),
    togglePrintViewBtn: document.getElementById("toggle-print-view"),
    printMenuBtn: document.getElementById("print-menu-btn"),
    workspace: document.getElementById("interactive-workspace"),
    controlsBar: document.querySelector(".controls-bar"),
    printSheet: document.getElementById("print-sheet"),
    trayColumn: document.querySelector(".tray-column"),
    mobileTrayBar: document.getElementById("mobile-tray-bar"),
    mobileTrayCount: document.getElementById("mobile-tray-count"),
    mobileTraySub: document.getElementById("mobile-tray-sub"),
    openMobileTrayBtn: document.getElementById("open-mobile-tray"),
    mobileBackdrop: document.getElementById("mobile-backdrop")
  };

  function isVeg(diet) {
    return diet === "V";
  }

  function matchesDiet(item) {
    if (state.dietFilter === "ALL") return true;
    if (state.dietFilter === "V") return item.diet === "V";
    return item.diet.startsWith("N");
  }

  function matchesSearch(item) {
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      (item.description && item.description.toLowerCase().includes(q))
    );
  }

  function getMealConfig() {
    return MENU_DATA.meals[state.activeMeal];
  }

  function getTray() {
    return state.selections[state.activeMeal];
  }

  function getTotalCount(mealKey = state.activeMeal) {
    return state.selections[mealKey].reduce((sum, entry) => sum + entry.qty, 0);
  }

  function findItemById(mealKey, itemId) {
    for (const cat of MENU_DATA.meals[mealKey].categories) {
      const found = cat.items.find((i) => i.id === itemId);
      if (found) return found;
    }
    return null;
  }

  function addItem(itemId) {
    const mealKey = state.activeMeal;
    const meal = MENU_DATA.meals[mealKey];
    const item = findItemById(mealKey, itemId);
    if (!item) return;

    const tray = state.selections[mealKey];
    const variant = item.options ? state.selectedVariants[item.id] || item.options[0] : null;

    if (meal.maxItems !== null) {
      // Breakfast: toggle or enforce max 2 items
      const existingIdx = tray.findIndex((t) => t.id === itemId);
      if (existingIdx !== -1) {
        tray.splice(existingIdx, 1);
      } else if (getTotalCount(mealKey) < meal.maxItems) {
        tray.push({ id: item.id, name: item.name, diet: item.diet, variant, qty: 1 });
      }
    } else {
      // Lunch & Dinner: increment quantity
      const existing = tray.find((t) => t.id === itemId && t.variant === variant);
      if (existing) {
        existing.qty += 1;
      } else {
        tray.push({ id: item.id, name: item.name, diet: item.diet, variant, qty: 1 });
      }
    }

    renderAll();
  }

  function updateQty(itemId, delta) {
    const tray = getTray();
    const idx = tray.findIndex((t) => t.id === itemId);
    if (idx === -1) return;

    tray[idx].qty += delta;
    if (tray[idx].qty <= 0) {
      tray.splice(idx, 1);
    }
    renderAll();
  }

  function removeTrayIndex(index) {
    getTray().splice(index, 1);
    renderAll();
  }

  function setVariant(itemId, variant) {
    state.selectedVariants[itemId] = variant;
    const existing = getTray().find((t) => t.id === itemId);
    if (existing) {
      existing.variant = variant;
    }
    renderAll();
  }

  function renderDietMark(diet) {
    const cls = isVeg(diet) ? "veg" : "nonveg";
    const label = isVeg(diet) ? "Veg" : diet === "N(egg)" ? "Non-veg (contains egg)" : "Non-veg";
    return `<span class="diet-mark ${cls}" title="${label}" aria-label="${label}"></span>`;
  }

  function renderMenu() {
    const meal = getMealConfig();
    const tray = getTray();
    const totalSelected = getTotalCount();
    const isBreakfast = state.activeMeal === "breakfast";
    const atBreakfastLimit = isBreakfast && totalSelected >= meal.maxItems;

    els.ruleTitle.textContent = `${meal.label} Rule:`;
    els.ruleDesc.textContent = meal.rule;

    const filteredCategories = meal.categories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => matchesDiet(item) && matchesSearch(item))
      }))
      .filter((cat) => cat.items.length > 0);

    // Jump pills
    els.categoryJump.innerHTML = filteredCategories
      .map((cat) => `<a class="jump-pill" href="#cat-${cat.id}">${cat.name}</a>`)
      .join("");

    if (filteredCategories.length === 0) {
      els.menuSections.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;

    els.menuSections.innerHTML = filteredCategories
      .map((cat) => {
        const cardsHtml = cat.items
          .map((item) => {
            const trayEntry = tray.find((t) => t.id === item.id);
            const isSelected = Boolean(trayEntry);
            const activeVariant = item.options
              ? state.selectedVariants[item.id] || item.options[0]
              : null;

            const variantHtml = item.options
              ? `<div class="variant-row" role="group" aria-label="Choose style for ${item.name}">
                  ${item.options
                    .map(
                      (opt) => `
                    <button
                      type="button"
                      class="variant-chip ${activeVariant === opt ? "active" : ""}"
                      data-action="variant"
                      data-id="${item.id}"
                      data-variant="${opt}"
                    >${opt}</button>`
                    )
                    .join("")}
                </div>`
              : "";

            let actionHtml = "";
            if (isBreakfast) {
              const disabled = !isSelected && atBreakfastLimit ? "disabled" : "";
              const btnLabel = isSelected
                ? "Selected ✓"
                : atBreakfastLimit
                  ? "Limit 2 reached"
                  : "+ Add";
              actionHtml = `
                <button
                  type="button"
                  class="add-btn ${isSelected ? "is-selected" : ""}"
                  data-action="toggle"
                  data-id="${item.id}"
                  ${disabled}
                >${btnLabel}</button>`;
            } else if (isSelected) {
              actionHtml = `
                <div class="qty-stepper" aria-label="Quantity for ${item.name}">
                  <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">&minus;</button>
                  <span class="qty-val">${trayEntry.qty}</span>
                  <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
                </div>`;
            } else {
              actionHtml = `
                <button
                  type="button"
                  class="add-btn"
                  data-action="toggle"
                  data-id="${item.id}"
                >+ Add</button>`;
            }

            const eggBadge =
              item.diet === "N(egg)" ? `<span class="diet-tag-text">N (egg)</span>` : "";

            return `
              <article class="dish-card ${isSelected ? "selected" : ""}">
                <div>
                  <div class="dish-top">
                    <div class="dish-title-row">
                      ${renderDietMark(item.diet)}
                      <h3 class="dish-name">${item.name}</h3>
                    </div>
                    ${eggBadge}
                  </div>
                  ${item.description ? `<p class="dish-desc">${item.description}</p>` : ""}
                  ${variantHtml}
                </div>
                <div class="dish-footer">
                  ${actionHtml}
                </div>
              </article>`;
          })
          .join("");

        const badgeHtml = cat.badge ? `<span class="category-badge">${cat.badge}</span>` : "";

        return `
          <section class="menu-category" id="cat-${cat.id}">
            <div class="category-header">
              <h2 class="category-title">${cat.name}</h2>
              ${badgeHtml}
            </div>
            <div class="dish-grid">${cardsHtml}</div>
          </section>`;
      })
      .join("");
  }

  function renderTray() {
    const meal = getMealConfig();
    const tray = getTray();
    const totalCount = getTotalCount();
    const isBreakfast = state.activeMeal === "breakfast";

    els.trayMealLabel.textContent = `${meal.label} Selection`;
    els.guestNote.value = state.notes[state.activeMeal];

    // Breakfast 2-slot tracker
    els.breakfastProgress.hidden = !isBreakfast;
    if (isBreakfast) {
      els.slot1.classList.toggle("filled", totalCount >= 1);
      els.slot2.classList.toggle("filled", totalCount >= 2);
      els.progressCaption.textContent =
        totalCount === 2
          ? "2 of 2 breakfast items chosen — ready for the kitchen!"
          : `${totalCount} of 2 breakfast items chosen`;
    }

    // Mobile bar
    els.mobileTrayCount.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;
    els.mobileTraySub.textContent = isBreakfast
      ? `Breakfast · ${totalCount}/2 chosen`
      : "Lunch & Dinner · Free pick";

    els.clearTrayBtn.disabled = tray.length === 0;
    els.copyOrderBtn.disabled = tray.length === 0;

    if (tray.length === 0) {
      els.trayItems.innerHTML = `
        <div class="tray-empty">
          ${
            isBreakfast
              ? "Pick any 2 items from Indian Hot or Continental to build your breakfast."
              : "Tap + Add on any curry, rice, bread, salad, papad, or dessert to build your meal."
          }
        </div>`;
      return;
    }

    els.trayItems.innerHTML = tray
      .map((entry, idx) => {
        const metaParts = [];
        if (entry.variant) metaParts.push(entry.variant);
        if (!isBreakfast && entry.qty > 1) metaParts.push(`Qty: ${entry.qty}`);
        const metaHtml = metaParts.length
          ? `<div class="tray-item-meta">${metaParts.join(" · ")}</div>`
          : "";

        return `
          <div class="tray-item">
            <div class="tray-item-info">
              <div class="tray-item-name">
                ${renderDietMark(entry.diet)}
                <span>${entry.name}</span>
              </div>
              ${metaHtml}
            </div>
            <button
              type="button"
              class="tray-remove"
              data-action="remove-tray"
              data-index="${idx}"
              aria-label="Remove ${entry.name}"
            >&times;</button>
          </div>`;
      })
      .join("");
  }

  function renderPrintSheet() {
    const renderMealCol = (meal) => `
      <div>
        <h2 class="print-meal-heading">${meal.label}</h2>
        <p class="print-meal-rule">${meal.rule}</p>
        ${meal.categories
          .map(
            (cat) => `
          <div class="print-cat">
            <h3 class="print-cat-title">${cat.name}${cat.badge ? ` (${cat.badge})` : ""}</h3>
            <ul class="print-list">
              ${cat.items
                .map(
                  (item) => `
                <li>
                  <span class="print-item-name">${item.name}</span>
                  <span class="print-item-diet">[${item.diet}]</span>
                  ${item.description ? ` — ${item.description}` : ""}
                </li>`
                )
                .join("")}
            </ul>
          </div>`
          )
          .join("")}
      </div>`;

    els.printSheet.innerHTML = `
      <header class="print-header">
        <p class="print-eyebrow">${MENU_DATA.brand.name} · ${MENU_DATA.brand.location}</p>
        <h1 class="print-title">${MENU_DATA.brand.subtitle}</h1>
        <p class="print-sub">“${MENU_DATA.brand.tagline}” · ${MENU_DATA.brand.highlights.join(" · ")}</p>
      </header>
      <div class="print-columns">
        ${renderMealCol(MENU_DATA.meals.breakfast)}
        ${renderMealCol(MENU_DATA.meals.lunchDinner)}
      </div>
      <footer class="print-footer">
        <span><strong>Legend:</strong> ${MENU_DATA.brand.legend}</span>
        <span><strong>Note:</strong> ${MENU_DATA.brand.allergenNote}</span>
      </footer>`;
  }

  function renderAll() {
    renderMenu();
    renderTray();
  }

  function showFeedback(msg) {
    els.trayFeedback.textContent = msg;
    window.clearTimeout(showFeedback._timer);
    showFeedback._timer = window.setTimeout(() => {
      els.trayFeedback.textContent = "";
    }, 3000);
  }

  function toggleMobileTray(open) {
    els.trayColumn.classList.toggle("open", open);
    els.mobileBackdrop.hidden = !open;
  }

  // Event Listeners
  els.mealTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mealKey = tab.dataset.meal;
      if (mealKey === state.activeMeal) return;
      state.activeMeal = mealKey;
      els.mealTabs.forEach((t) => {
        const active = t.dataset.meal === mealKey;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderAll();
    });
  });

  els.dietPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      state.dietFilter = pill.dataset.diet;
      els.dietPills.forEach((p) => p.classList.toggle("active", p === pill));
      renderMenu();
    });
  });

  els.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    els.clearSearchBtn.hidden = !state.searchQuery;
    renderMenu();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    els.searchInput.value = "";
    els.clearSearchBtn.hidden = true;
    renderMenu();
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.dietFilter = "ALL";
    state.searchQuery = "";
    els.searchInput.value = "";
    els.clearSearchBtn.hidden = true;
    els.dietPills.forEach((p) => p.classList.toggle("active", p.dataset.diet === "ALL"));
    renderMenu();
  });

  els.menuSections.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const { action, id, variant } = btn.dataset;
    if (action === "toggle") addItem(id);
    if (action === "inc") updateQty(id, 1);
    if (action === "dec") updateQty(id, -1);
    if (action === "variant") setVariant(id, variant);
  });

  els.trayItems.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='remove-tray']");
    if (!btn) return;
    removeTrayIndex(Number(btn.dataset.index));
  });

  els.clearTrayBtn.addEventListener("click", () => {
    state.selections[state.activeMeal] = [];
    renderAll();
    showFeedback("Meal tray cleared.");
  });

  els.guestNote.addEventListener("input", (e) => {
    state.notes[state.activeMeal] = e.target.value;
  });

  els.copyOrderBtn.addEventListener("click", async () => {
    const meal = getMealConfig();
    const tray = getTray();
    const note = state.notes[state.activeMeal].trim();
    const lines = [
      `Elivaas · Igatpuri — ${meal.label} Selection`,
      ...tray.map((item) => {
        const variantStr = item.variant ? ` (${item.variant})` : "";
        const qtyStr = item.qty > 1 ? ` x${item.qty}` : "";
        return `• ${item.name}${variantStr} [${item.diet}]${qtyStr}`;
      })
    ];
    if (note) lines.push(`Notes: ${note}`);

    const text = lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showFeedback("Selection copied — ready to share with your server.");
    } catch {
      showFeedback("Could not access clipboard; please copy manually.");
    }
  });

  els.togglePrintViewBtn.addEventListener("click", () => {
    state.printView = !state.printView;
    els.togglePrintViewBtn.setAttribute("aria-pressed", String(state.printView));
    els.workspace.hidden = state.printView;
    els.controlsBar.hidden = state.printView;
    els.mobileTrayBar.hidden = state.printView;
    els.printSheet.hidden = !state.printView;
  });

  els.printMenuBtn.addEventListener("click", () => {
    window.print();
  });

  els.openMobileTrayBtn.addEventListener("click", () => toggleMobileTray(true));
  els.mobileBackdrop.addEventListener("click", () => toggleMobileTray(false));

  // Initial render
  renderPrintSheet();
  renderAll();
})();
