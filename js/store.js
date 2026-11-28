/* Renders the home hat strip, the shop grid, the product page and the contact form. */
(function () {
  const S = window.SITE;
  const P = window.PRODUCTS;
  const esc = window.esc;
  const isPlaceholder = window.isPlaceholder;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);

  const CATEGORIES = { hats: "Hats", hoodies: "Hoodies", outerwear: "Outerwear" };

  const img = (name, small) => `img/products/${name}${small ? "-sm" : ""}.jpg`;
  const money = (n) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: S.currency,
      minimumFractionDigits: n % 1 ? 2 : 0,
    }).format(n);
  const isSoldOut = (p) => (p.sizes ? Object.values(p.sizes).every((s) => s.soldOut) : !!p.soldOut);
  // Only real https links count as a working checkout.
  const isLiveLink = (url) => !isPlaceholder(url) && /^https:\/\//.test(url);
  // Available pieces first, sold ones after, otherwise keep catalog order.
  const availableFirst = (list) => [...list].sort((a, b) => isSoldOut(a) - isSoldOut(b));
  const productUrl = (p) => `product.html?id=${encodeURIComponent(p.id)}`;

  function card(p) {
    const sold = isSoldOut(p);
    const alt = p.images[1];
    const badge = sold ? "Sold out" : p.oneOfOne ? "1 of 1" : "";
    return `
      <a class="card${sold ? " is-sold" : ""}" href="${productUrl(p)}">
        <div class="card-media">
          <img src="${img(p.images[0], true)}" alt="${esc(p.name)}" loading="lazy" width="600" height="800">
          ${alt ? `<img class="card-alt" src="${img(alt, true)}" alt="" loading="lazy" width="600" height="800">` : ""}
          ${badge ? `<span class="card-badge">${badge}</span>` : ""}
        </div>
        <div class="card-body">
          <span class="card-name">${esc(p.name)}</span>
          <span class="card-price">${sold ? "Sold out" : money(p.price)}</span>
        </div>
      </a>`;
  }

  /* ---------- Home ---------- */
  if (page === "home") {
    const strip = document.getElementById("hat-strip");
    const hats = P.filter((p) => p.category === "hats");
    if (strip) {
      strip.innerHTML = hats
        .map((p) => {
          const sold = isSoldOut(p);
          return `
          <a class="strip-tile${sold ? " is-sold" : ""}" href="${productUrl(p)}">
            <div class="strip-media"><img src="${img(p.images[0], true)}" alt="${esc(p.name)}" loading="lazy" width="600" height="800"></div>
            <div class="strip-meta"><span>${esc(p.color)}</span><span>${sold ? "Sold" : money(p.price)}</span></div>
          </a>`;
        })
        .join("");
    }
    const left = document.getElementById("hats-left");
    if (left) {
      const n = hats.filter((p) => !isSoldOut(p)).length;
      left.textContent = n === 0 ? "All sold. Follow along for the next drop." : `${n} of ${hats.length} available now.`;
    }
  }

  /* ---------- Shop ---------- */
  if (page === "shop") {
    const cat = CATEGORIES[params.get("cat")] ? params.get("cat") : null;
    const title = cat ? CATEGORIES[cat] : "Shop all";
    const list = availableFirst(cat ? P.filter((p) => p.category === cat) : P);
    document.title = `${S.titleName} | ${title}`;

    document.getElementById("shop-title").textContent = title;
    document.getElementById("shop-count").textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;

    const chips = [{ key: null, label: "All" }, ...Object.entries(CATEGORIES).map(([key, label]) => ({ key, label }))];
    document.getElementById("shop-filters").innerHTML = chips
      .map((c) => {
        const active = c.key === cat;
        const href = c.key ? `shop.html?cat=${c.key}` : "shop.html";
        return `<a class="chip${active ? " is-active" : ""}" href="${href}"${active ? ' aria-current="page"' : ""}>${c.label}</a>`;
      })
      .join("");

    // Puffers (outerwear) go last, under a "Limited Edition" heading that spans the grid.
    const puffers = list.filter((p) => p.category === "outerwear");
    const rest = list.filter((p) => p.category !== "outerwear");
    document.getElementById("shop-grid").innerHTML = list.length
      ? rest.map(card).join("") +
        (puffers.length ? `<h2 class="grid-heading">Limited Edition</h2>${puffers.map(card).join("")}` : "")
      : `<p class="empty">Nothing here right now. <a class="text-link" href="shop.html">See everything in the shop</a></p>`;
  }

  /* ---------- Product ---------- */
  if (page === "product") {
    const root = document.getElementById("product");
    const p = P.find((x) => x.id === params.get("id"));

    if (!p) {
      document.title = `${S.titleName} | Product not found`;
      root.innerHTML = `
        <div class="not-found">
          <h1>That product isn't here</h1>
          <p>The link may be old, or the piece may have been taken down.</p>
          <a class="btn" href="shop.html">Back to the shop</a>
        </div>`;
      return;
    }

    const sold = isSoldOut(p);
    document.title = `${S.titleName} | ${p.name}`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", p.summary);

    const total = p.images.length;
    const gallery = p.images
      .map(
        (n, i) =>
          `<img src="${img(n)}" alt="${esc(p.name)}, photo ${i + 1} of ${total}" width="1200" height="1600"${i ? ' loading="lazy"' : ""}>`
      )
      .join("");
    const arrow = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    const galleryControls =
      total > 1
        ? `<button class="gallery-btn prev" type="button" aria-label="Previous photo">${arrow("M15 5l-7 7 7 7")}</button>
           <button class="gallery-btn next" type="button" aria-label="Next photo">${arrow("M9 5l7 7-7 7")}</button>
           <div class="gallery-dots">${p.images
             .map((_, i) => `<button type="button" aria-label="Show photo ${i + 1} of ${total}"></button>`)
             .join("")}</div>`
        : "";

    const sizes = p.sizes
      ? `<fieldset class="sizes">
          <legend>Size</legend>
          <div class="size-grid">
            ${Object.entries(p.sizes)
              .map(
                ([size, s]) => `
              <label class="size${s.soldOut ? " is-sold" : ""}">
                <input type="radio" name="size" value="${esc(size)}"${s.soldOut ? " disabled" : ""}>
                <span>${esc(size)}${s.soldOut ? '<span class="sr-only"> (sold out)</span>' : ""}</span>
              </label>`
              )
              .join("")}
          </div>
        </fieldset>`
      : `<p class="size-note">Size: ${esc(p.sizeNote || "One size")}</p>`;

    root.innerHTML = `
      <div class="pdp">
        <div class="gallery-wrap">
          <div class="gallery" tabindex="0" role="region" aria-label="Photos of ${esc(p.name)}">${gallery}</div>
          ${galleryControls}
        </div>
        <div class="pdp-info">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="shop.html">Shop all</a><span aria-hidden="true">/</span><a href="shop.html?cat=${p.category}">${CATEGORIES[p.category]}</a>
          </nav>
          <h1 class="pdp-name">${esc(p.name)}</h1>
          <p class="pdp-price">${sold ? "Sold out" : money(p.price)}</p>
          ${p.oneOfOne ? `<p class="pdp-tag">${sold ? "This one-of-one has sold." : "One of one. Airbrushed by hand, never repeated."}</p>` : ""}
          <p class="pdp-summary">${esc(p.summary)}</p>
          ${sold ? "" : sizes}
          <button class="btn btn-block" id="buy" type="button" disabled>Buy now</button>
          <p class="pdp-fine" id="buy-note"></p>
          <div class="accordion">
            <details open>
              <summary>Details<span class="acc-icon" aria-hidden="true"></span></summary>
              <ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
            </details>
            <details>
              <summary>Shipping<span class="acc-icon" aria-hidden="true"></span></summary>
              <p>${esc(S.shipping)}</p>
            </details>
            <details>
              <summary>Returns<span class="acc-icon" aria-hidden="true"></span></summary>
              <p>${esc(S.returns)}</p>
            </details>
          </div>
        </div>
      </div>
      <section class="related" aria-labelledby="related-title">
        <div class="section-head"><h2 id="related-title">You may also like</h2></div>
        <div class="grid" id="related-grid"></div>
      </section>`;

    // Photo carousel: arrows and dots scroll to a photo; scrolling (swipe, trackpad, keys) updates them
    const track = root.querySelector(".gallery");
    const slides = [...track.querySelectorAll("img")];
    const dots = [...root.querySelectorAll(".gallery-dots button")];
    const prevBtn = root.querySelector(".gallery-btn.prev");
    const nextBtn = root.querySelector(".gallery-btn.next");
    let current = 0;
    let target = null; // photo an arrow/dot is scrolling to; holds the dots steady mid-animation
    let targetTimer;
    const maxScroll = () => track.scrollWidth - track.clientWidth;
    const slideX = (i) => Math.min(slides[i].offsetLeft - track.offsetLeft, maxScroll());
    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      current = target = i;
      clearTimeout(targetTimer);
      targetTimer = setTimeout(() => ((target = null), syncGallery()), 700);
      track.scrollTo({ left: slideX(i) });
      syncGallery();
    }
    function syncGallery() {
      if (target !== null) {
        current = target;
      } else if (track.scrollLeft >= maxScroll() - 2) {
        // At the far end the last photo may never reach the left edge (desktop peek), so count it as current
        current = slides.length - 1;
      } else {
        let best = Infinity;
        slides.forEach((s, i) => {
          const d = Math.abs(slideX(i) - track.scrollLeft);
          if (d < best) (best = d), (current = i);
        });
      }
      dots.forEach((d, i) => d.setAttribute("aria-current", String(i === current)));
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === slides.length - 1;
    }
    if (slides.length > 1) {
      prevBtn.addEventListener("click", () => goTo(current - 1));
      nextBtn.addEventListener("click", () => goTo(current + 1));
      dots.forEach((d, i) => d.addEventListener("click", () => goTo(i)));
      track.addEventListener("scroll", syncGallery, { passive: true });
      track.addEventListener("scrollend", () => {
        target = null;
        syncGallery();
      });
      // A finger or trackpad takes over from any arrow/dot animation
      ["pointerdown", "wheel", "touchstart"].forEach((ev) =>
        track.addEventListener(ev, () => (target = null), { passive: true })
      );
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") (e.preventDefault(), goTo(current + 1));
        if (e.key === "ArrowLeft") (e.preventDefault(), goTo(current - 1));
      });
      window.addEventListener("resize", syncGallery);
      syncGallery();
    }

    // Buy button state
    const btn = document.getElementById("buy");
    const note = document.getElementById("buy-note");
    let size = null;
    const currentLink = () => (p.sizes ? size && p.sizes[size].link : p.checkout);

    function update() {
      btn.disabled = true;
      note.textContent = "";
      if (sold) {
        btn.textContent = "Sold out";
        return;
      }
      if (p.sizes && !size) {
        btn.textContent = "Select a size";
        return;
      }
      if (!isLiveLink(currentLink())) {
        btn.textContent = "Checkout opens soon";
        note.textContent = "This piece isn't on sale online yet.";
        return;
      }
      btn.disabled = false;
      btn.textContent = p.sizes ? `Buy now, size ${size}` : "Buy now";
      note.textContent = "Secure checkout with Stripe. Shipping and tax are shown before you pay.";
    }
    root.querySelectorAll('input[name="size"]').forEach((r) =>
      r.addEventListener("change", () => {
        size = r.value;
        update();
      })
    );
    btn.addEventListener("click", () => {
      const url = currentLink();
      if (isLiveLink(url)) location.href = url;
    });
    update();

    // Related: same category first, then the rest, available pieces only
    const others = P.filter((x) => x.id !== p.id && !isSoldOut(x));
    const related = [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 4);
    const relatedSection = root.querySelector(".related");
    if (related.length) document.getElementById("related-grid").innerHTML = related.map(card).join("");
    else relatedSection.remove();
  }

  /* ---------- Contact ---------- */
  if (page === "contact") {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.className = "form-status";
      if (isPlaceholder(S.formEndpoint)) {
        status.textContent = "The contact form isn't connected yet. Email us instead.";
        status.classList.add("is-error");
        return;
      }
      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      btn.textContent = "Sending";
      const data = new FormData(form);
      data.append("page", location.href);
      fetch(S.formEndpoint, { method: "POST", body: data })
        .then((res) => {
          if (!res.ok) throw new Error(res.status);
          form.reset();
          status.textContent = "Message sent. We'll reply by email.";
          status.classList.add("is-ok");
        })
        .catch(() => {
          status.textContent = "Your message didn't send. Check your connection and try again, or email us.";
          status.classList.add("is-error");
        })
        .finally(() => {
          btn.disabled = false;
          btn.textContent = "Send message";
        });
    });
  }
})();
