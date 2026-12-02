/* =========================================
   Clover Studio — script.js
   Our Work: project cards, "See more" and details popup
   ========================================= */

/* 👉 To add a new project, copy one block below and change the details.
      The first 3 projects show on the page, the rest appear after "See more". */
const PROJECTS = [
  {
    title: "Doucé Cake Studio",
    category: "Branding · Social Media · Website",
    tagline: "Softness you can taste.",
    cover: "images/douce-cover.jpg",
    gallery: ["images/douce-cover.jpg", "images/douce-instagram.jpg", "images/douce-brand.jpg"],
    overview:
      "A complete brand for a soft and sweet cake studio. We designed the logo, a minimal Instagram feed, an animated brand film and a fully responsive website with a one-cake-at-a-time menu slider.",
    facts: { Type: "Concept project", Year: "2026", Tools: "HTML, CSS, JavaScript, Canva", Platform: "Website + Instagram" },
    colors: [
      { name: "Doucé Blue", hex: "#5D8BD6" },
      { name: "Deep Blue", hex: "#3F67B0" },
      { name: "Cream", hex: "#FFF9F0" },
      { name: "Chocolate", hex: "#4B2A22" }
    ],
    fonts: "Archivo Black (headings) · Montserrat (body)",
    featuresTitle: "What the website has",
    features: [
      "Bouncing cherry loader that matches the logo",
      "Hero with falling sprinkles and a gentle parallax cake",
      "Menu slider showing one cake at a time, with arrows and swipe",
      "Custom order form with confetti feedback",
      "Outlined, easy-to-read headings on coloured backgrounds",
      "Smart header that hides on scroll, plus a mobile menu",
      "Fully responsive on mobile, tablet and desktop"
    ],
    deliverables: ["Logo & icon", "9 Instagram posts", "Brand film", "Website", "Case study PDF"],
    live: "" // paste the live link here, e.g. "https://username.github.io/douce-cake-studio/"
  },
  {
    title: "Driftly Sleep App",
    category: "Mobile App UI · Branding",
    tagline: "Sleep better, starting tonight.",
    cover: "images/driftly-cover.jpg",
    gallery: ["images/driftly-cover.jpg", "images/driftly-screens-2.jpg", "images/driftly-screens-3.jpg"],
    overview:
      "A calm, cosy sleep app designed in Figma. It has its own brand, a sleepy little moon mascot called Dozy and 14 screens, from first launch to the morning sleep report. Every screen is dark and simple, so it's easy to use in bed with the lights off.",
    facts: { Type: "Concept project", Year: "2026", Tools: "Figma", Platform: "iOS & Android" },
    colors: [
      { name: "Night", hex: "#15123A" },
      { name: "Twilight", hex: "#3B2E8F" },
      { name: "Lilac", hex: "#B9A8FF" },
      { name: "Moon Cream", hex: "#F4E4C1" },
      { name: "Calm Mint", hex: "#7FE0C3" }
    ],
    fonts: "Poppins (rounded and easy to read on dark screens)",
    featuresTitle: "What the app has",
    features: [
      "Onboarding with sign up and a sleep setup (goals, bedtime, wake time)",
      "Tonight home screen with a bedtime countdown",
      "Soundscape mixer with volume sliders and a sleep timer",
      "Sleep stories library and story player",
      "Guided wind-down with 4-7-8 breathing",
      "Smart alarm with a gentle wake window",
      "Sleep report, weekly insights, reminders, premium plans and profile"
    ],
    deliverables: ["14 app screens", "Mascot: Dozy", "Style guide", "User flow", "Case study PDF"],
    live: ""
  },
  {
    title: "Mistvale Bubble Tea",
    category: "Branding · Mascot · Website",
    tagline: "Sip with Misty.",
    cover: "images/mistvale-cover.jpg",
    gallery: ["images/mistvale-cover.jpg", "images/mistvale-mobile.jpg", "images/mistvale-brand.jpg"],
    overview:
      "A cute pastel brand for a bubble tea shop, with a fluffy cloud mascot called Misty. We designed the logo and colour palette, then built a playful one-page website with sliders, a drink carousel and a shop finder.",
    facts: { Type: "Concept project", Year: "2026", Tools: "HTML, CSS, JavaScript", Platform: "Website" },
    colors: [
      { name: "Baby Pink", hex: "#FFD6E2" },
      { name: "Pink", hex: "#F7A8C2" },
      { name: "Deep Pink", hex: "#D9668F" },
      { name: "Matcha", hex: "#A8DDB0" },
      { name: "Deep Green", hex: "#4E9460" },
      { name: "Cocoa", hex: "#5A3A47" }
    ],
    fonts: "Fredoka (headings) · Nunito (body)",
    featuresTitle: "What the website has",
    features: [
      "Auto-rotating hero slider with falling leaves",
      "Featured drink + carousel (\"Misty's Pick\")",
      "Our Story section with an illustrated menu board",
      "Shop finder slider with an animated map pin",
      "Friends' Picks gallery",
      "Header that hides on scroll down and shows on scroll up",
      "Fully responsive, designed mobile-first"
    ],
    deliverables: ["Logo", "Mascot: Misty", "Colour palette", "Website", "Case study PDF"],
    live: ""
  },
  {
    title: "Surprise Website",
    category: "Interactive Website · Gifts",
    tagline: "A little surprise, made just for you.",
    cover: "images/surprise-cover.jpg",
    gallery: ["images/surprise-cover.jpg", "images/surprise-mobile.jpg"],
    overview:
      "An interactive surprise website for birthdays and anniversaries, styled like a cute retro browser window. The person opens it step by step: a scrapbook of photos, a vinyl record that plays their song, a gift to unwrap, a letter that types itself and a folder full of memories.",
    facts: { Type: "Customisable template", Year: "2026", Tools: "HTML, CSS, JavaScript, SVG", Platform: "Website (shared by link)" },
    colors: [
      { name: "Royal Blue", hex: "#2E4FAE" },
      { name: "Night Blue", hex: "#1D3270" },
      { name: "Sky", hex: "#7FA3E8" },
      { name: "Powder Blue", hex: "#CFE0F7" },
      { name: "Paper", hex: "#FBFAF6" },
      { name: "Rose Red", hex: "#D63C55" }
    ],
    fonts: "Pinyon Script · Cormorant Garamond · Special Elite (typewriter)",
    featuresTitle: "What the website has",
    features: [
      "Start screen with cute original illustrations",
      "Scrapbook page with taped polaroid photos",
      "Vinyl record that spins and plays your song",
      "Gift box to unwrap and a cake candle to blow out, with confetti",
      "Wax-sealed envelope with a letter that types itself",
      "Memories folder: 3D photo carousel, \"reasons\" list and flip coupons",
      "Easy to customise for every client from one settings block"
    ],
    deliverables: ["Interactive website", "Original SVG art", "Custom text & photos", "Music player"],
    live: ""
  }
];

const VISIBLE = 3; // how many cards show before "See more"

/* ---------- Build the cards ---------- */
const grid = document.getElementById("workGrid");
const seeMore = document.getElementById("seeMore");

grid.innerHTML = PROJECTS.map((p, i) => `
  <button class="work-card ${i >= VISIBLE ? "extra" : ""}" data-index="${i}" aria-label="View details of ${p.title}">
    <div class="work-img" style="background-image:url('${p.cover}')">
      <span class="work-view">View details →</span>
    </div>
    <div class="work-info">
      <p class="work-type">${p.category}</p>
      <h3>${p.title}</h3>
      <p>${p.tagline}</p>
      <div class="work-dots">${p.colors.slice(0, 5).map(c => `<i style="background:${c.hex}"></i>`).join("")}</div>
    </div>
  </button>`).join("");

if (PROJECTS.length <= VISIBLE) seeMore.parentElement.style.display = "none";

seeMore.addEventListener("click", () => {
  const open = grid.classList.toggle("show-all");
  seeMore.textContent = open ? "Show less" : "See more projects";
  seeMore.setAttribute("aria-expanded", open);
  if (!open) document.getElementById("work").scrollIntoView({ behavior: "smooth" });
});

/* ---------- Details popup ---------- */
const modal = document.getElementById("projectModal");
const $ = (id) => document.getElementById(id);
let current = 0;
let lastFocus = null;

function fillModal(i) {
  const p = PROJECTS[i];
  current = i;

  $("mCategory").textContent = p.category;
  $("mTitle").textContent = p.title;
  $("mTagline").textContent = p.tagline;
  $("mOverview").textContent = p.overview;

  $("mMainImg").src = p.gallery[0];
  $("mMainImg").alt = p.title;
  $("mThumbs").innerHTML = p.gallery.map((src, k) =>
    `<button class="${k === 0 ? "active" : ""}" data-src="${src}" aria-label="Image ${k + 1}"><img src="${src}" alt=""></button>`).join("");

  $("mFacts").innerHTML = Object.entries(p.facts).map(([k, v]) =>
    `<div><span>${k}</span><strong>${v}</strong></div>`).join("");

  $("mColors").innerHTML = p.colors.map(c => `
    <div class="swatch">
      <i style="background:${c.hex}"></i>
      <strong>${c.name}</strong><small>${c.hex}</small>
    </div>`).join("");

  $("mFonts").textContent = p.fonts;
  $("mFeaturesHead").textContent = p.featuresTitle || "Features";
  $("mFeatures").innerHTML = p.features.map(f => `<li>${f}</li>`).join("");
  $("mDeliverables").innerHTML = p.deliverables.map(d => `<span>${d}</span>`).join("");

  const live = $("mLive");
  live.style.display = p.live ? "inline-block" : "none";
  live.href = p.live || "#";

  modal.querySelector(".modal-box").scrollTop = 0;
  modal.querySelector(".m-content").scrollTop = 0;
}

function openModal(i) {
  lastFocus = document.activeElement;
  fillModal(i);
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("open"));
  document.body.classList.add("no-scroll");
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.classList.remove("open");
  document.body.classList.remove("no-scroll");
  setTimeout(() => { modal.hidden = true; }, 300);
  if (lastFocus) lastFocus.focus();
}

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".work-card");
  if (card) openModal(+card.dataset.index);
});

modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
  const thumb = e.target.closest(".m-thumbs button");
  if (thumb) {
    $("mMainImg").src = thumb.dataset.src;
    modal.querySelectorAll(".m-thumbs button").forEach(b => b.classList.toggle("active", b === thumb));
  }
});

$("mPrev").addEventListener("click", () => fillModal((current - 1 + PROJECTS.length) % PROJECTS.length));
$("mNext").addEventListener("click", () => fillModal((current + 1) % PROJECTS.length));

document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") $("mNext").click();
  if (e.key === "ArrowLeft") $("mPrev").click();
});
