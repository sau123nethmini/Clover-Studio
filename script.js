/* =========================================
   Clover Studio — Portfolio 2026 website · script.js
   ========================================= */

/* 👉 Edit the team, services and projects here */
const TEAM = [
  { name: "Saumya", role: "Web Developer", about: "Builds fast, responsive websites with HTML, CSS, JavaScript and WordPress." },
  { name: "Gayani", role: "UI/UX Designer", about: "Designs app screens, user flows and prototypes in Figma." },
  { name: "Thirandi", role: "Social Media Designer", about: "Creates posts, stories and brand visuals that stop the scroll." },
  { name: "Kulani", role: "Client Care & Developer", about: "Looks after every client and helps build each project." }
];

/* The 3 projects shown on the home page, by id. Change these when you finish a new project */
const LATEST = ["nutora", "suvanda", "rebel"];

const SERVICES = [
  // opens: where the arrow goes. Use a project group ("Websites") to show that group on the projects page,
  // or a project title ("Mistvale Bubble Tea") to open that one. "" = go to Contact
  { title: "Websites", text: "Custom-coded or WordPress sites, fast and responsive.", opens: "Websites" },
  { title: "Mobile Apps", text: "Mobile apps designed and built for your business.", opens: "Mobile Apps" },
  { title: "Social Media Design", text: "Posts, stories and templates that match your brand.", opens: "Doucé Cake Studio" },
  { title: "Digital Invitations", text: "Invites and greetings for weddings, birthdays and events.", opens: "Digital Invitations" },
  { title: "Branding", text: "Logos, colour palettes and friendly mascots.", opens: "Mistvale Bubble Tea" }
];

// group = category heading in the "Our projects" list. Keep projects of the same group together
// id = short name used in the link, e.g. projects.html#nutora
// group = the filter button it shows under. For two filters use a list: ["Websites", "Digital Greetings"]
// coverPosition = which part of the cover the card shows (left/right, up/down)
// focus = (optional) the part shown while a home page panel is closed
const PROJECTS = [
  {
    id: "nutora",
    title: "Nutora Nut Shop",
    coverPosition: "0% 0%",
    focus: "92% 50%",
    group: "Websites",
    category: "Website · 3D Animated · Food",
    tagline: "Healthy premium nuts and dried fruits.",
    cover: "images/nutora-cover.jpg",
    gallery: ["images/nutora-cover.jpg", "images/nutora-logo.jpg"],
    overview:
      "A bright 3D animated concept website for a nut and dried fruit shop. Nuts fall around the page as you scroll, and shoppers can save favourites, fill a cart and send the whole order on WhatsApp.",
    facts: { Type: "Concept project", Year: "2026", Tools: "HTML, CSS, JavaScript, Three.js, GSAP", Platform: "Website" },
    colors: [
      { name: "Sunny Yellow", hex: "#FFCF1F" },
      { name: "Fresh Green", hex: "#A6DC6C" },
      { name: "Pistachio", hex: "#5FAE2E" },
      { name: "Coral", hex: "#D9304C" },
      { name: "Ink", hex: "#17301F" }
    ],
    fonts: "Dela Gothic One (headings) · Figtree (body) · Fredoka",
    featuresTitle: "What the website has",
    features: [
      "3D nuts that move as you scroll",
      "Product sliders with pouch sizes",
      "Favourites and a shopping cart",
      "Cart that sends as one WhatsApp message",
      "Contact form that opens in WhatsApp"
    ],
    deliverables: ["3D animated website", "Logo", "Product shop", "Cart & favourites", "WhatsApp ordering"],
    live: "https://nutoranut.netlify.app/"
  },
  {
    id: "rebel",
    title: "Rebel Clothing",
    coverPosition: "50% 50%",
    group: "Websites",
    category: "Website · Streetwear",
    tagline: "Fashion for the fearless.",
    cover: "images/rebel-cover.jpg",
    gallery: ["images/rebel-cover.jpg", "images/rebel-shop.jpg", "images/rebel-about.jpg"],
    overview:
      "A bold, dark concept website for a Sri Lankan streetwear brand. It opens with an animated statue hero, then leads into a full shop, product pages, a size guide and quick ordering on WhatsApp.",
    facts: { Type: "Concept project", Year: "2026", Tools: "HTML, CSS, JavaScript", Platform: "Website" },
    colors: [
      { name: "Black", hex: "#0A0A0A" },
      { name: "Charcoal", hex: "#1A1A1A" },
      { name: "Bone", hex: "#F2F2F2" },
      { name: "Ash", hex: "#B5B5B5" },
      { name: "Rebel Red", hex: "#C8201A" }
    ],
    fonts: "Anton (headings) · Space Grotesk (body)",
    featuresTitle: "What the website has",
    features: [
      "Animated statue hero with a scrolling brand story",
      "Shop page with product categories",
      "Product page with six hoodie colourways",
      "Size guide with how-to-measure tips",
      "Order on WhatsApp buttons"
    ],
    deliverables: ["Home page", "Shop", "Product page", "Size guide", "WhatsApp ordering"],
    live: "https://rebel-clothing-dummy.netlify.app/"
  },
  {
    id: "mistvale",
    title: "Mistvale Bubble Tea",
    coverPosition: "50% 0%",
    group: "Websites",
    category: "Website · Branding · Mascot",
    tagline: "Sip with Misty.",
    cover: "images/mistvale-home.jpg",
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
    live: "https://himistvale.netlify.app/"
  },
  {
    id: "douce",
    title: "Doucé Cake Studio",
    coverPosition: "50% 0%",
    group: "Websites",
    category: "Website · Branding · Social Media",
    tagline: "Softness you can taste.",
    cover: "images/douce-home.jpg",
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
    live: "https://its-douce.netlify.app/"
  },
  {
    id: "suvanda",
    title: "Suvanda Spices",
    coverPosition: "50% 0%",
    group: "Websites",
    category: "Website · 3D Animated · Food",
    tagline: "Suvanda means fragrance in Sinhala.",
    cover: "images/suvanda-cover.jpg",
    gallery: ["images/suvanda-cover.jpg", "images/suvanda-products.jpg", "images/suvanda-fruits.jpg"],
    overview:
      "A colourful 3D animated concept website for a Sri Lankan brand of spices, dried fruits and dried vegetables. The jar spins and fills as you scroll, and visitors can pick their jars and send the list on WhatsApp.",
    facts: { Type: "Concept project", Year: "2026", Tools: "HTML, CSS, JavaScript", Platform: "Website" },
    colors: [
      { name: "Turmeric", hex: "#F7B80C" },
      { name: "Chili", hex: "#C81E2C" },
      { name: "Clove", hex: "#360A20" },
      { name: "Pink", hex: "#F9A9C6" },
      { name: "Leaf", hex: "#17603F" }
    ],
    fonts: "Gemunu Libre (headings) · Yaldevi (body)",
    featuresTitle: "What the website has",
    features: [
      "3D animated jar that fills as you scroll",
      "Spices, fruits and vegetables sections, each with its own look",
      "Drag slider that shows fruit drying from fresh to dried",
      "Product range with category filters",
      "Jar list that sends as one WhatsApp message",
      "Product names in English and Sinhala"
    ],
    deliverables: ["3D animated website", "Product range", "Drying slider", "WhatsApp ordering"],
    live: "https://spices-dummy.netlify.app/"
  },
  {
    id: "surprise",
    title: "Surprise Website",
    coverPosition: "50% 50%",
    group: ["Websites", "Digital Greetings"],
    category: "Website · Interactive · Gifts",
    tagline: "A little surprise, made just for you.",
    cover: "images/surprise-intro.jpg",
    gallery: ["images/surprise-intro.jpg", "images/surprise-cover.jpg", "images/surprise-mobile.jpg"],
    overview:
      "A minimal, animated surprise website for birthdays and anniversaries. It opens like a story in 7 short chapters: hold a heart to open it, drag polaroids around, play your song on a record, unwrap a gift, read a letter that appears word by word and scratch off love coupons.",
    facts: { Type: "Customisable template", Year: "2026", Tools: "HTML, CSS, JavaScript, Canvas, SVG", Platform: "Website (shared by link)" },
    colors: [
      { name: "Paper", hex: "#F6F2EC" },
      { name: "Ink", hex: "#1D1B1F" },
      { name: "Love Red", hex: "#E5484D" },
      { name: "Blush", hex: "#F4D9D4" },
      { name: "Soft Grey", hex: "#8A8288" }
    ],
    fonts: "Instrument Serif · DM Mono · DM Sans · Homemade Apple (handwriting)",
    featuresTitle: "What the website has",
    features: [
      "Press-and-hold heart to open, with a filling ring",
      "Draggable polaroid photos",
      "Record sleeve that slides out and plays your song",
      "Line-drawn gift and cake that draw themselves, plus a candle to blow out",
      "Letter that appears word by word",
      "Swipeable photo cards, a reasons list and scratch-off love coupons",
      "Circle reveal transitions, custom cursor and heart particles",
      "Easy to customise for every client from one settings block"
    ],
    deliverables: ["Interactive website", "7 animated chapters", "Custom text & photos", "Music player"],
    live: "https://surprise-website-minimal.netlify.app/"
  },
  {
    id: "birthday",
    title: "Birthday Surprise",
    coverPosition: "50% 0%",
    group: ["Websites", "Digital Greetings"],
    category: "Website · Interactive · Gifts",
    tagline: "Tap start to open your surprise.",
    cover: "images/birthday-home.jpg",
    gallery: ["images/birthday-home.jpg"],
    overview:
      "A playful birthday surprise that opens inside its own little browser window. Tap start to find taped-up photos, a record that plays your song, a gift box, a letter to open and love coupons to reveal.",
    facts: { Type: "Customisable template", Year: "2026", Platform: "Website (shared by link)" },
    colors: [
      { name: "Midnight Blue", hex: "#1D3170" },
      { name: "Royal Blue", hex: "#2E4FAF" },
      { name: "Sky", hex: "#D1E0F9" },
      { name: "Paper", hex: "#FBFAF6" },
      { name: "Heart Red", hex: "#E9516B" }
    ],
    featuresTitle: "What the website has",
    features: [
      "Start screen with a bear and a bunny",
      "Taped polaroid photos with confetti",
      "Record that plays your song",
      "Gift box to open",
      "Letter to open",
      "Photos, reasons and love coupons"
    ],
    deliverables: ["Interactive website", "Photo memories", "Music player", "Letter", "Love coupons"],
    live: "https://surprise-website-bday.netlify.app/"
  },
  {
    id: "library",
    title: "The Midnight Library",
    coverPosition: "50% 0%",
    group: "Digital Greetings",
    category: "Digital Greeting · Interactive · Birthday",
    tagline: "This library opens for one person tonight.",
    cover: "images/library-home.jpg",
    gallery: ["images/library-home.jpg"],
    overview:
      "A magical birthday card set in an old candlelit library. Light the candles with a wand, turn the clover lock to open the book, and watch a feather pen write the letter. Then uncork three birthday potions, blow out the cake candles and see the name appear in gold.",
    facts: { Type: "Customisable template", Year: "2026", Platform: "Website (shared by link)" },
    colors: [
      { name: "Midnight Brown", hex: "#0A0604" },
      { name: "Candle Gold", hex: "#F0C878" },
      { name: "Parchment", hex: "#FBEED6" },
      { name: "Old Brass", hex: "#C8913C" }
    ],
    featuresTitle: "What the card has",
    features: [
      "Wand that lights the candles",
      "Book with a clover lock and three photos",
      "Letter written by a feather pen",
      "Three potions, each with a birthday wish",
      "Cake with candles to blow out",
      "Lanterns, fireworks, music and sound effects"
    ],
    deliverables: ["Interactive birthday card", "Custom name & photos", "Animated letter", "Music & sounds"],
    previewLabel: "Preview card",
    live: "https://harry-porter-bday.netlify.app/"
  },
  {
    id: "wedding",
    title: "Amasha & Kasun",
    coverPosition: "50% 50%",
    group: "Digital Invitations",
    category: "Digital Invitation · Wedding",
    tagline: "A warm invitation for you.",
    cover: "images/wedding-cover.jpg",
    gallery: ["images/wedding-cover.jpg", "images/wedding-couple.jpg"],
    overview:
      "An animated Sinhala and English wedding invitation, shared by link. Guests tap to open it with music, follow the auspicious times on a moving clock, find the venue and send their reply on WhatsApp.",
    facts: { Type: "Sample invitation", Year: "2026", Tools: "HTML, CSS, JavaScript, GSAP", Platform: "Website (shared by link)" },
    colors: [
      { name: "Maroon", hex: "#7A1E2C" },
      { name: "Gold", hex: "#C49A45" },
      { name: "Light Gold", hex: "#ECD596" },
      { name: "Ivory", hex: "#FBF6EA" }
    ],
    fonts: "Abhaya Libre · Noto Serif Sinhala · Cinzel · Cormorant Garamond",
    featuresTitle: "What the invitation has",
    features: [
      "Tap-to-open cover with music",
      "Wedding countdown and Add to Google Calendar",
      "Auspicious times clock that moves as you scroll",
      "Venue section with a map link",
      "RSVP that opens in WhatsApp",
      "Sinhala and English text"
    ],
    deliverables: ["Animated invitation", "Countdown", "Auspicious times", "WhatsApp RSVP", "Music"],
    previewLabel: "Preview invitation",
    live: "https://gayanimanesha.github.io/Wedding_Invitations/kasun-amasha/"
  },
  {
    id: "driftly",
    title: "Driftly Sleep App",
    coverPosition: "50% 8%",
    group: "Mobile Apps",
    category: "Mobile App · UI Design · Branding",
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
  }
];

/* =========================================
   You don't need to change anything below
   ========================================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const isHome = !!$("#home"); // false on projects.html
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/* ---------- build team ---------- */
/* four cards around one clover: each person owns the leaf next to their card */
const LEAF_ANGLES = [315, 45, 225, 135]; // top-left, top-right, bottom-left, bottom-right
if (isHome) $("#teamGrid").innerHTML = TEAM.map((m, i) => `
  <div class="member-wrap reveal" style="--d:${i * 0.08}s">
    <article class="member" data-leaf="${i}">
      <svg class="member-leaf" viewBox="-30 -56 60 54" aria-hidden="true"><use href="#leaf"/></svg>
      <h3>${m.name}</h3>
      <p class="role">${m.role}</p>
      <p class="about">${m.about}</p>
    </article>
  </div>`).join("") + `
  <div class="team-clover" aria-hidden="true">
    <svg viewBox="-62 -62 124 124">${LEAF_ANGLES.map((a) => `<use href="#leaf" transform="rotate(${a})"/>`).join("")}</svg>
  </div>`;
const teamLeaves = $$(".team-clover use");
$$(".member").forEach((m) => {
  const leaf = teamLeaves[+m.dataset.leaf];
  m.addEventListener("pointerenter", () => { leaf.classList.add("on"); $("#teamGrid").classList.add("active"); });
  m.addEventListener("pointerleave", () => { leaf.classList.remove("on"); $("#teamGrid").classList.remove("active"); });
});

/* ---------- build services ---------- */
const groupsOf = (p) => [].concat(p.group);
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const serviceLink = (opens) => {
  const p = PROJECTS.find((x) => x.title === opens);
  if (p) return `projects.html#${p.id}`;
  return PROJECTS.some((x) => groupsOf(x).includes(opens)) ? `projects.html#${slug(opens)}` : "#contact";
};
if (isHome) $("#serviceList").innerHTML = SERVICES.map((s, i) => {
  const href = serviceLink(s.opens);
  const label = href === "#contact" ? "Contact us" : `See ${s.opens}`;
  return `
  <li class="service reveal">
    <span class="n">0${i + 1}</span><h3>${s.title}</h3><p>${s.text}</p>
    <a class="arr" href="${href}" aria-label="${label}" title="${label}">→</a>
  </li>`;
}).join("");

/* ---------- project cards ---------- */
// preview button: opens p.live in a new tab. Websites without a link yet show "coming soon"
function previewButton(p) {
  if (p.live) return `<a class="big-btn preview-btn" href="${p.live}" target="_blank" rel="noopener" aria-label="Preview ${p.title} (opens in a new tab)">${p.previewLabel || "Preview website"} <span>↗</span></a>`;
  if (/website/i.test(p.category)) return `<button class="big-btn preview-btn" type="button" disabled>Preview coming soon</button>`;
  return "";
}
const projectCard = (p) => `
  <a class="project-card" href="${isHome ? "projects.html" : ""}#${p.id}" style="--pos:${p.coverPosition};--focus:${p.focus || "50% 50%"}">
    <img src="${p.cover}" alt="">
    <span class="pc-fade"></span>
    <span class="pc-side" aria-hidden="true">${p.title}</span>
    <span class="pc-body">
      <span><h3>${p.title}</h3><span class="pc-cat">${p.category.split(" · ")[0]}</span></span>
      <span class="pc-arrow" aria-hidden="true">→</span>
    </span>
  </a>`;

/* home: three panels, the one you point at opens wide */
if (isHome) {
  const box = $("#latestProjects");
  box.innerHTML = LATEST.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean).map(projectCard).join("");
  const panels = [...box.children];
  const open = (panel) => panels.forEach((p) => p.classList.toggle("open", p === panel));
  open(panels[0]);
  panels.forEach((panel) => {
    panel.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") open(panel); });
    panel.addEventListener("focus", () => { if (panel.matches(":focus-visible")) open(panel); });
    // touch screens: first tap opens the panel, second tap goes to the project
    panel.addEventListener("click", (e) => {
      if (!panel.classList.contains("open") && innerWidth > 700) { e.preventDefault(); open(panel); }
    });
  });
  $("#work .see-all").firstChild.textContent = `See all ${PROJECTS.length} projects `;
}

/* ---------- projects.html: filters + details ---------- */
if (!isHome) {
  const grid = $("#allProjects"), filters = $("#filters"), dialog = $("#projectDialog");
  const cats = ["All", ...new Set(PROJECTS.flatMap(groupsOf))];
  const count = (c) => (c === "All" ? PROJECTS : PROJECTS.filter((p) => groupsOf(p).includes(c))).length;
  filters.innerHTML = cats.map((c, i) => `<button type="button" data-cat="${c}" aria-pressed="${i === 0}">${c} <small>${count(c)}</small></button>`).join("");
  grid.innerHTML = PROJECTS.map(projectCard).join("");
  const cards = [...grid.children];

  function filterBy(btn) {
    [...filters.children].forEach((b) => b.setAttribute("aria-pressed", b === btn));
    let n = 0;
    cards.forEach((card, i) => {
      card.hidden = btn.dataset.cat !== "All" && !groupsOf(PROJECTS[i]).includes(btn.dataset.cat);
      if (!card.hidden) card.className = "project-card " + (n++ % 4 === 0 || n % 4 === 0 ? "is-wide" : "is-narrow");
    });
    // odd number of projects: the last three share one row, so there is no gap
    const shown = cards.filter((c) => !c.hidden);
    if (n === 1) shown[0].className = "project-card is-wide";
    else if (n % 2) shown.slice(-3).forEach((c) => (c.className = "project-card is-third"));
  }
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) filterBy(btn);
  });

  // step 1 = next, -1 = previous. After the last project it goes back to the first one
  const nearby = (p, step) => PROJECTS[(PROJECTS.indexOf(p) + step + PROJECTS.length) % PROJECTS.length];
  const details = (p) => `
    <svg class="pd-mark outline" aria-hidden="true"><use href="#clover"/></svg>
    <svg class="pd-mark solid" aria-hidden="true"><use href="#clover"/></svg>
    <div class="pd-bar">
      <button type="button" class="pd-close">← All projects</button>
      <button type="button" class="pd-close pd-x" aria-label="Close project">✕</button>
    </div>
    <div class="pd-layout">
      <img class="pd-img main" src="${p.cover}" alt="${p.title}">
      <div class="pd-info">
        <p class="eyebrow">Project ${String(PROJECTS.indexOf(p) + 1).padStart(2, "0")} · ${p.category}</p>
        <h2 id="dialogTitle" tabindex="-1" autofocus>${p.title}</h2>
        <p class="tagline">“${p.tagline.replace(/[.]$/, "")}.”</p>
        <p class="desc">${p.overview}</p>
        <p class="label">Colours</p>
        <div class="swatches">${p.colors.map((c) => `<span class="sw"><i style="background:${c.hex}"></i>${c.name}</span>`).join("")}</div>
        <p class="label">What we delivered</p>
        <div class="chips">${p.deliverables.map((d) => `<span>${d}</span>`).join("")}</div>
        <div class="pd-actions">
          ${previewButton(p)}
        </div>
      </div>
    </div>
    <nav class="pd-nav" aria-label="More projects">
      <a class="side-btn prev" href="#${nearby(p, -1).id}" aria-label="Previous project: ${nearby(p, -1).title}"><i>←</i><span>Previous</span></a>
      <a class="side-btn next" href="#${nearby(p, 1).id}" aria-label="Next project: ${nearby(p, 1).title}"><span>Next</span><i>→</i></a>
    </nav>`;

  // the card picture grows into the project picture (browsers without this feature just switch)
  let openId = "";
  const cardImg = (p) => {
    const card = p && cards[PROJECTS.indexOf(p)];
    if (!card || card.hidden) return null;
    const r = card.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight ? card.querySelector("img") : null;
  };
  function morph(from, change) {
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { change(); return; }
    if (from) from.style.viewTransitionName = "project-picture";
    let to = null;
    const t = document.startViewTransition(() => {
      if (from) from.style.viewTransitionName = "";
      to = change();
      if (to) to.style.viewTransitionName = "project-picture";
    });
    t.finished.finally(() => { if (to) to.style.viewTransitionName = ""; });
  }

  // the link decides what shows: #douce opens a project, #websites filters by group
  const openFromLink = () => {
    const btn = [...filters.children].find((b) => slug(b.dataset.cat) === location.hash.slice(1));
    if (btn) filterBy(btn);
    const p = PROJECTS.find((x) => x.id === location.hash.slice(1));
    if (!p) { if (dialog.open) closeDialog(); return; }
    const from = dialog.open ? null : cardImg(p);
    morph(from, () => {
      dialog.innerHTML = details(p);
      if (!dialog.open) dialog.showModal();
      else $("#dialogTitle").focus();
      dialog.scrollTop = 0;
      document.body.classList.add("dialog-open");
      openId = p.id;
      return from && dialog.querySelector(".main");
    });
  };
  const closeDialog = () => {
    const to = cardImg(PROJECTS.find((x) => x.id === openId));
    morph(to && dialog.querySelector(".main"), () => { dialog.close(); return to; });
  };
  // left and right arrow keys work too
  dialog.addEventListener("keydown", (e) => {
    const btn = { ArrowLeft: ".side-btn.prev", ArrowRight: ".side-btn.next" }[e.key];
    if (btn) dialog.querySelector(btn).click();
  });
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); closeDialog(); });
  dialog.addEventListener("click", (e) => { if (e.target.closest(".pd-close")) closeDialog(); });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    if (PROJECTS.some((x) => x.id === location.hash.slice(1))) history.replaceState(null, "", location.pathname + location.search);
  });
  addEventListener("hashchange", openFromLink);
  filterBy(filters.children[0]);
  openFromLink();
}

/* ---------- scrub text: split into words ---------- */
const scrub = $("#scrub");
if (scrub) scrub.innerHTML = scrub.textContent.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ");
const words = $$("#scrub .w");

/* ---------- loader ---------- */
/* skipped when a link goes straight to a section, e.g. index.html#contact */
if (isHome) addEventListener("load", () => {
  setTimeout(() => {
    $("#loader").classList.add("done");
    document.body.classList.remove("loading");
    document.body.classList.add("ready");
  }, location.hash && location.hash !== "#home" ? 0 : 2200);
});

/* ---------- menu ---------- */
const menuBtn = $("#menuBtn");
function toggleMenu(force) {
  const open = force ?? !document.body.classList.contains("menu-open");
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  $("#menu").setAttribute("aria-hidden", !open);
  menuBtn.querySelector(".mb-label").textContent = open ? "Close" : "Menu";
}
menuBtn.addEventListener("click", () => toggleMenu());
$$("#menu a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape") toggleMenu(false); });

/* ---------- reveal ---------- */
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.15 });
$$(".reveal").forEach((el) => io.observe(el));

/* ---------- everything tied to scroll ---------- */
const sections = $$("main section[data-chapter]");
const leaves = $$(".pl");
const steps = $$(".step");

function onScroll() {
  const y = scrollY, vh = innerHeight;

  // big clovers turn as you scroll
  if (isHome) {
    $("#coverClover").style.transform = `rotate(${y * 0.12}deg) scale(${1 + y * 0.0003})`;
    const c = $("#contact").getBoundingClientRect();
    $("#contactClover").style.transform = `rotate(${(vh - c.top) * 0.08}deg)`;
  } else {
    $("#pageClover").style.transform = `rotate(${y * 0.06}deg)`;
  }

  // chapter name in the top bar
  let current = sections[0];
  sections.forEach((s) => { if (s.getBoundingClientRect().top < vh * 0.5) current = s; });
  $("#chapterName").textContent = current.dataset.chapter;

  // light top bar text on dark sections, dark text on light ones
  const under = sections.filter((s) => s.getBoundingClientRect().top <= 46).pop() || sections[0];
  const bar = $("#topbar");
  bar.classList.toggle("on-light", !under.matches(".dark, .green-bg"));
  // the bar takes the colour of the section behind it, so text never shows through
  bar.style.setProperty("--bar", y > 10 ? getComputedStyle(under).backgroundColor : "transparent");

  // progress clover: one leaf per quarter of the page
  const p = y / (document.documentElement.scrollHeight - vh || 1);
  leaves.forEach((l, i) => l.classList.toggle("on", p >= i * 0.25 + 0.05 || p > 0.98));
  // hidden at the very top, and near the footer where it would cover the links
  const footerTop = $(".footer").getBoundingClientRect().top;
  $("#progressClover").classList.toggle("show", y > vh * 0.6 && footerTop > vh - 20);

  if (!isHome) return;

  // words light up while reading
  const r = scrub.getBoundingClientRect();
  const sp = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
  const lit = Math.round(sp * words.length);
  words.forEach((w, i) => w.classList.toggle("lit", i < lit));

  // process line + steps
  const st = $("#steps").getBoundingClientRect();
  const pp = clamp((vh * 0.6 - st.top) / st.height);
  $("#stepsLine").style.transform = `scaleY(${pp})`;
  steps.forEach((s) => s.classList.toggle("on", s.getBoundingClientRect().top < vh * 0.62));
}
addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
addEventListener("resize", onScroll);
onScroll();

/* ---------- cursor & magnetic button ---------- */
if (fine) {
  const cur = $("#cursor"), txt = $("#cursorText");
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    const t = e.target.closest("[data-cursor]");
    cur.classList.toggle("big", !!t);
    cur.classList.toggle("on-light", !e.target.closest(".dark, .green-bg, .menu, .topbar:not(.on-light)"));
    txt.textContent = t ? (t.dataset.cursor || "✦") : "";
  });
  (function loop() {
    x += (tx - x) * 0.2; y += (ty - y) * 0.2;
    cur.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(loop);
  })();

  $$(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
}
