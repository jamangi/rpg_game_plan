export function createApp(root, design) {
  const state = {
    layerId: design.layers[0].id,
    subtabByLayer: Object.fromEntries(
      design.layers.map(layer => [layer.id, layer.tabs[0].id])
    )
  };

  const esc = (value = "") =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  function renderBlock(block) {
    if (block.type === "callout") {
      return `<div class="callout"><strong>${esc(block.title)}</strong> ${esc(block.text)}</div>`;
    }

    if (block.type === "flow") {
      return `
        <section class="card wide">
          <h3>${esc(block.title)}</h3>
          ${block.text ? `<p>${esc(block.text)}</p>` : ""}
          <div class="flow">
            ${block.steps.map((step, i) => `
              ${i ? `<span class="arrow">→</span>` : ""}
              <span class="flow-step">${esc(step)}</span>
            `).join("")}
          </div>
        </section>
      `;
    }

    if (block.type === "modes") {
      return `
        <section class="card wide">
          <h3>${esc(block.title)}</h3>
          ${block.text ? `<p>${esc(block.text)}</p>` : ""}
          <div class="mode-grid">
            ${block.items.map(item => `
              <div class="mode">
                <b>${esc(item.name)}</b>
                <small>${esc(item.text)}</small>
              </div>
            `).join("")}
          </div>
        </section>
      `;
    }

    if (block.type === "stats") {
      return `
        <section class="card wide">
          <h3>${esc(block.title)}</h3>
          ${block.text ? `<p>${esc(block.text)}</p>` : ""}
          <div class="stat-row">
            ${block.items.map(item => `
              <div class="stat">
                <strong>${esc(item.name)}</strong>
                <span>${esc(item.text)}</span>
              </div>
            `).join("")}
          </div>
        </section>
      `;
    }

    const className = block.width === "wide" ? "card wide" :
                      block.width === "third" ? "card third" : "card";

    return `
      <section class="${className}">
        <h3>${esc(block.title)}</h3>
        ${block.paragraphs?.map(p => `<p>${esc(p)}</p>`).join("") || ""}
        ${block.bullets?.length ? `
          <ul>${block.bullets.map(item => `<li>${esc(item)}</li>`).join("")}</ul>
        ` : ""}
        ${block.numbered?.length ? `
          <ol>${block.numbered.map(item => `<li>${esc(item)}</li>`).join("")}</ol>
        ` : ""}
        ${block.example ? `<div class="example-box">${esc(block.example)}</div>` : ""}
      </section>
    `;
  }

  function render() {
    const layer = design.layers.find(x => x.id === state.layerId);
    const tabId = state.subtabByLayer[layer.id];
    const tab = layer.tabs.find(x => x.id === tabId) || layer.tabs[0];

    root.innerHTML = `
      <div class="shell">
        <header class="hero">
          <div class="eyebrow">Design Reference</div>
          <h1>${esc(design.title)}</h1>
          <p>${esc(design.subtitle)}</p>
        </header>

        <nav class="top-tabs">
          ${design.layers.map(item => `
            <button
              class="tab-btn ${item.id === layer.id ? "active" : ""}"
              data-layer="${esc(item.id)}"
            >${esc(item.label)}</button>
          `).join("")}
        </nav>

        <section class="panel">
          <header class="panel-header">
            <h2>${esc(layer.label)}</h2>
            <p>${esc(layer.summary)}</p>
          </header>

          <nav class="sub-tabs">
            ${layer.tabs.map(item => `
              <button
                class="subtab-btn ${item.id === tab.id ? "active" : ""}"
                data-subtab="${esc(item.id)}"
              >${esc(item.label)}</button>
            `).join("")}
          </nav>

          <div class="content">
            ${tab.intro ? `<div class="callout"><strong>${esc(tab.intro.title)}</strong> ${esc(tab.intro.text)}</div>` : ""}
            <div class="content-grid">
              ${tab.blocks.map(renderBlock).join("")}
            </div>
          </div>
        </section>

        <div class="footer-note">
          This file contains almost no product logic. Add or replace imported modules to evolve the design app.
        </div>
      </div>
    `;

    root.querySelectorAll("[data-layer]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.layerId = btn.dataset.layer;
        render();
      });
    });

    root.querySelectorAll("[data-subtab]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.subtabByLayer[layer.id] = btn.dataset.subtab;
        render();
      });
    });
  }

  render();
}
