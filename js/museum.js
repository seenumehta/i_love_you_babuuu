/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Our Little Relationship Museum (js/museum.js)
 * Polaroid scrapbook with click-to-expand lightbox & graceful placeholders.
 * ========================================================================== */

window.MuseumModule = (function () {
  function openLightbox(photo, hasImage) {
    const overlay = document.getElementById("photo-lightbox");
    const mediaEl = document.getElementById("lightbox-media");
    const captionEl = document.getElementById("lightbox-caption");
    const dateEl = document.getElementById("lightbox-date");
    if (!overlay || !mediaEl) return;

    mediaEl.innerHTML = "";
    if (hasImage && photo.image) {
      const img = document.createElement("img");
      img.src = photo.image;
      img.alt = photo.caption;
      mediaEl.appendChild(img);
    } else {
      const box = document.createElement("div");
      box.className = "polaroid-placeholder";
      box.style.padding = "2.5rem 1.25rem";
      box.innerHTML = `
        <span>📸💜</span>
        <strong>Your Real Photo Goes Here</strong>
        <small>${photo.placeholderHint || "Drop your photo in images/ and update js/config.js"}</small>
      `;
      mediaEl.appendChild(box);
    }

    if (captionEl) captionEl.textContent = photo.caption || "";
    if (dateEl) dateEl.textContent = photo.dateLabel || "";
    overlay.hidden = false;
  }

  function closeLightbox() {
    const overlay = document.getElementById("photo-lightbox");
    if (overlay) overlay.hidden = true;
  }

  function init() {
    const cfg = window.APP_CONFIG.museum;
    const headingEl = document.getElementById("museum-heading");
    const subEl = document.getElementById("museum-sub");
    const container = document.getElementById("museum-sections");
    if (!container || !cfg) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (subEl) subEl.textContent = cfg.subheading;

    container.innerHTML = "";

    cfg.sections.forEach((section) => {
      const chapter = document.createElement("section");
      chapter.className = "museum-chapter";
      chapter.innerHTML = `
        <div class="museum-chapter-header">
          <h3 class="serif-title">${section.title}</h3>
          <p class="muted-text small-note">${section.note}</p>
        </div>
        <div class="polaroid-grid"></div>
      `;

      const grid = chapter.querySelector(".polaroid-grid");

      section.photos.forEach((photo) => {
        const card = document.createElement("article");
        card.className = "polaroid-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Expand photo: ${photo.caption}`);

        const frame = document.createElement("div");
        frame.className = "polaroid-frame";

        let imageLoaded = false;

        function renderPlaceholder() {
          imageLoaded = false;
          frame.innerHTML = `
            <div class="polaroid-placeholder">
              <span>🌌📸</span>
              <small>${photo.placeholderHint || "Add your photo in images/"}</small>
            </div>
          `;
        }

        if (photo.image) {
          const img = document.createElement("img");
          img.src = photo.image;
          img.alt = photo.caption;
          img.loading = "lazy";
          img.addEventListener("load", () => { imageLoaded = true; });
          img.addEventListener("error", renderPlaceholder);
          frame.appendChild(img);
        } else {
          renderPlaceholder();
        }

        const caption = document.createElement("p");
        caption.className = "polaroid-caption";
        caption.textContent = photo.caption;

        const dateEl = document.createElement("p");
        dateEl.className = "polaroid-date";
        dateEl.textContent = photo.dateLabel || "";

        card.appendChild(frame);
        card.appendChild(caption);
        card.appendChild(dateEl);

        const expand = () => openLightbox(photo, imageLoaded);
        card.addEventListener("click", expand);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            expand();
          }
        });

        grid.appendChild(card);
      });

      container.appendChild(chapter);
    });

    const closeBtn = document.getElementById("close-lightbox-btn");
    const overlay = document.getElementById("photo-lightbox");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (overlay) {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeLightbox();
      });
    }
  }

  return { init, closeLightbox };
})();
