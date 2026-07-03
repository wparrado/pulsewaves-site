import { SITE_URL, PLAY_URL, YOUTUBE_ID, LANG_ORDER, LANG_NAMES, urlFor } from "./site.mjs";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function hreflangLinks(currentPath) {
  const links = LANG_ORDER.map((code) => {
    return `<link rel="alternate" hreflang="${code}" href="${urlFor(code === "en" ? "" : `${code}/`)}">`;
  });
  links.push(`<link rel="alternate" hreflang="x-default" href="${urlFor("")}">`);
  return links.join("\n");
}

function langSwitcherOptions(current, currentPath) {
  const prefix = currentPath ? "../" : "";
  return LANG_ORDER
    .map((code) => {
      const target = code === "en" ? "" : `${code}/`;
      const href = `${prefix}${target}` || "./";
      const selected = code === current ? " selected" : "";
      return `<option value="${href}"${selected}>${LANG_NAMES[code]}</option>`;
    })
    .join("");
}

function jsonLd(data) {
  const canonical = urlFor(data.path);
  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PulseWaves",
    applicationCategory: "HealthApplication",
    applicationSubCategory: "Wellness",
    operatingSystem: "Android",
    url: canonical,
    inLanguage: data.lang,
    description: data.meta.description,
    image: `${SITE_URL}/assets/feature.png`,
    offers: [
      { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
      { "@type": "Offer", name: "Pro", price: "1.99", priceCurrency: "USD" },
      { "@type": "Offer", name: "Premium+", price: "4.99", priceCurrency: "USD" },
    ],
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(softwareApp)}</script>\n<script type="application/ld+json">${JSON.stringify(faqPage)}</script>`;
}

export function renderPage(data) {
  const canonical = urlFor(data.path);
  const badgeSrc = `${data.path ? "../" : ""}assets/badges/${data.lang}.png`;
  const assetPrefix = data.path ? "../" : "";
  const shotFiles = ["shot1.png", "shot2.png", "shot3.png", "shot4.png"];

  return `<!doctype html>
<html lang="${data.lang}" dir="${data.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(data.meta.title)}</title>
<meta name="description" content="${esc(data.meta.description)}">
<meta name="theme-color" content="#070b14">
<link rel="canonical" href="${canonical}">
${hreflangLinks(data.path)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="PulseWaves">
<meta property="og:locale" content="${data.lang}">
<meta property="og:title" content="${esc(data.meta.title)}">
<meta property="og:description" content="${esc(data.meta.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE_URL}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(data.meta.title)}">
<meta name="twitter:description" content="${esc(data.meta.description)}">
<meta name="twitter:image" content="${SITE_URL}/assets/og-image.png">
<link rel="icon" href="${assetPrefix}assets/icon.png">
<link rel="apple-touch-icon" href="${assetPrefix}assets/icon.png">
<link rel="preconnect" href="https://www.youtube.com">
<link rel="stylesheet" href="${assetPrefix}styles.css">
${jsonLd(data)}
</head>
<body>
<a class="skip-link" href="#main">${esc(data.skipToContent)}</a>
<div class="bg-orb orb-a"></div>
<div class="bg-orb orb-b"></div>

<div class="hero">
  <div class="topbar">
    <a class="brand" href="${assetPrefix}${data.path}">
      <span class="brand-mark"><img src="${assetPrefix}assets/icon.png" alt="" width="44" height="44"></span>
      <span><strong>PulseWaves</strong><small>${esc(data.hero.eyebrow)}</small></span>
    </a>
    <nav class="topbar-links">
      <a href="#como-funciona">${esc(data.nav.how)}</a>
      <a href="#planes">${esc(data.nav.pricing)}</a>
      <a href="#faq">${esc(data.nav.faq)}</a>
      <label class="lang-switch">
        <span class="visually-hidden">${esc(data.langSwitcherLabel)}</span>
        <select id="lang-switch" aria-label="${esc(data.langSwitcherLabel)}">${langSwitcherOptions(data.lang, data.path)}</select>
      </label>
    </nav>
  </div>

  <main id="main">
  <div class="hero-grid">
    <div>
      <p class="eyebrow">${esc(data.hero.eyebrow)}</p>
      <h1>${esc(data.hero.h1a)} <span>${esc(data.hero.h1b)}</span></h1>
      <p class="lead">${esc(data.hero.sub)}</p>
      <div class="cta-row">
        <a class="btn primary" href="${PLAY_URL}">${esc(data.hero.ctaPrimary)}</a>
        <a class="btn secondary" href="#como-funciona">${esc(data.hero.ctaSecondary)}</a>
      </div>
      <ul class="hero-points">
        ${data.hero.points.map((p) => `<li>${esc(p)}</li>`).join("\n        ")}
      </ul>
    </div>
    <div class="hero-visual">
      <div class="device-card">
        <div class="device-header"><span class="status-dot"></span> ${esc(data.device.mode)}</div>
        <div class="waveform">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="metrics">
          <article><strong>10</strong><span>${esc(data.features.cards[3].title)}</span></article>
          <article><strong>4</strong><span>${esc(data.features.cards[4].title)}</span></article>
          <article><strong>5</strong><span>${esc(data.features.cards[5].title)}</span></article>
        </div>
      </div>
    </div>
  </div>
  </main>
</div>

<section class="section"><div class="section">
  <div class="section-heading" style="text-align:center">
    <span>${esc(data.trust.eyebrow)}</span>
    <h2>${esc(data.trust.title)}</h2>
  </div>
  <div class="trust-strip">
    ${data.trust.items.map((it) => `<article><h3>${esc(it.title)}</h3><p>${esc(it.desc)}</p></article>`).join("\n    ")}
  </div>
</div></section>

<section id="como-funciona" class="section"><div class="section">
  <div class="section-heading" style="text-align:center">
    <span>${esc(data.features.eyebrow)}</span>
    <h2>${esc(data.features.title)}</h2>
  </div>
  <p class="lead" style="text-align:center;margin:0 auto 2rem;max-width:42rem">${esc(data.features.lead)}</p>
  <div class="feature-grid">
    ${data.features.cards.map((c) => `<div class="card"><h3>${c.icon} ${esc(c.title)}</h3><p>${esc(c.desc)}</p></div>`).join("\n    ")}
  </div>
</div></section>

<section class="section"><div class="section">
  <div class="section-heading" style="text-align:center">
    <span>${esc(data.video.eyebrow)}</span>
    <h2>${esc(data.video.title)}</h2>
  </div>
  <div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}" title="PulseWaves" allowfullscreen loading="lazy"></iframe></div>
</div></section>

<section class="section"><div class="section">
  <div class="section-heading" style="text-align:center">
    <span>${esc(data.shots.eyebrow)}</span>
    <h2>${esc(data.shots.title)}</h2>
  </div>
  <div class="shots-scroll">
    ${shotFiles
      .map(
        (f, i) => `<figure class="shot-card">
      <img src="${assetPrefix}assets/${f}" alt="${esc(data.shots.captions[i])}" width="1080" height="2400" loading="lazy">
      <figcaption>${esc(data.shots.captions[i])}</figcaption>
    </figure>`
      )
      .join("\n    ")}
  </div>
</div></section>

<section id="planes" class="section"><div class="section">
  <div class="section-heading" style="text-align:center">
    <span>${esc(data.pricing.eyebrow)}</span>
    <h2>${esc(data.pricing.title)}</h2>
  </div>
  <p class="lead" style="text-align:center;margin:0 auto 2rem;max-width:42rem">${esc(data.pricing.lead)}</p>
  <div class="pricing-grid">
    ${data.pricing.plans
      .map(
        (plan) => `<div class="plan-card${plan.featured ? " featured" : ""}">
      <span class="plan-tag">${esc(plan.tag)}</span>
      <div class="plan-head">
        <h3>${esc(plan.name)}</h3>
        <p class="plan-price">${esc(plan.price)}<span style="font-size:0.9rem;color:var(--muted)">${esc(plan.period)}</span></p>
      </div>
      <ul class="plan-features">
        ${plan.features.map((f) => `<li>${esc(f)}</li>`).join("\n        ")}
      </ul>
    </div>`
      )
      .join("\n    ")}
  </div>
  <p class="plan-note" style="text-align:center">${esc(data.pricing.note)}</p>
</div></section>

<section id="faq" class="section"><div class="section">
  <div class="section-heading" style="text-align:center">
    <span>${esc(data.faq.eyebrow)}</span>
    <h2>${esc(data.faq.title)}</h2>
  </div>
  <div class="faq-list">
    ${data.faq.items
      .map(
        (item) => `<details class="faq-item">
      <summary>${esc(item.q)}</summary>
      <p>${esc(item.a)}</p>
    </details>`
      )
      .join("\n    ")}
  </div>
</div></section>

<div class="hero">
  <div class="final-cta">
    <div>
      <h2>${esc(data.finalCta.title)}</h2>
      <p>${esc(data.finalCta.lead)}</p>
    </div>
    <a class="play-link" href="${PLAY_URL}"><img class="play-badge" src="${badgeSrc}" alt="${esc(data.finalCta.cta)}" width="200" height="60" style="height:60px;width:auto;display:block"></a>
  </div>

  <footer class="footer">
    <div>
      <strong>PulseWaves</strong> — ${esc(data.footer.tagline)}
      <p style="margin:.4rem 0 0;font-size:.82rem;max-width:38rem">${esc(data.footer.disclaimer)}</p>
    </div>
    <div>
      <a href="${assetPrefix}privacy-policy.html">${esc(data.footer.privacy)}</a>
    </div>
  </footer>
</div>

<script src="${assetPrefix}script.js"></script>
</body>
</html>
`;
}
