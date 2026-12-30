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

const SERVICES = [
  // opens: where the arrow goes. Use a project group ("Websites") to open its first project,
  // or a project title ("Mistvale Bubble Tea") to open that one. "" = go to Contact
  { title: "Websites", text: "Custom-coded or WordPress sites, fast and responsive.", opens: "Websites" },
  { title: "Mobile Apps", text: "Mobile apps designed and built for your business.", opens: "Mobile Apps" },
  { title: "Social Media Design", text: "Posts, stories and templates that match your brand.", opens: "Doucé Cake Studio" },
  { title: "Digital Invitations", text: "Invites and greetings for weddings, birthdays and events.", opens: "Digital Invitations" },
  { title: "Branding", text: "Logos, colour palettes and friendly mascots.", opens: "Mistvale Bubble Tea" }
];

// group = category heading in the "Our projects" list. Keep projects of the same group together
const PROJECTS = [
  {
    title: "Nutora Nut Shop",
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
    title: "Rebel Clothing",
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
    title: "Mistvale Bubble Tea",
    group: "Websites",
    category: "Website · Branding · Mascot",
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
    live: "https://himistvale.netlify.app/"
  },
  {
    title: "Doucé Cake Studio",
    group: "Websites",
    category: "Website · Branding · Social Media",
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
    live: "https://its-douce.netlify.app/"
  },
  {
    title: "Suvanda Spices",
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
    title: "Surprise Website",
    group: "Websites",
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
    title: "Amasha & Kasun",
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
    title: "Driftly Sleep App",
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
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/* ---------- build team ---------- */
/* four cards around one clover: each person owns the leaf next to their card */
const LEAF_ANGLES = [315, 45, 225, 135]; // top-left, top-right, bottom-left, bottom-right
$("#teamGrid").innerHTML = TEAM.map((m, i) => `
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
const projectFor = (name) => PROJECTS.findIndex((p) => p.group === name || p.title === name);
$("#serviceList").innerHTML = SERVICES.map((s, i) => {
  const to = projectFor(s.opens);
  const target = to < 0 ? "Contact us" : `See ${s.opens}`;
  return `
  <li class="service reveal">
    <span class="n">0${i + 1}</span><h3>${s.title}</h3><p>${s.text}</p>
    <button class="arr" data-project="${to < 0 ? "" : to}" aria-label="${target}" title="${target}">→</button>
  </li>`;
}).join("");

/* clicking an arrow scrolls to that project in Our projects */
function goToProject(i) {
  const work = $("#work"), panels = $$(".panel");
  if (innerWidth <= 820) { panels[i].scrollIntoView({ behavior: "smooth" }); return; }
  const track = $("#workTrack");
  const move = track.scrollWidth - innerWidth;
  const p = ((i + 1) * innerWidth) / move;
  const y = work.offsetTop + p * (work.offsetHeight - innerHeight);
  scrollTo({ top: y + 2, behavior: "smooth" });
}
$("#serviceList").addEventListener("click", (e) => {
  const btn = e.target.closest(".arr");
  if (!btn) return;
  if (btn.dataset.project === "") $("#contact").scrollIntoView({ behavior: "smooth" });
  else goToProject(+btn.dataset.project);
});

/* ---------- build project panels ---------- */
// preview button: opens p.live in a new tab. Websites without a link yet show "coming soon"
function previewButton(p) {
  if (p.live) return `<a class="big-btn preview-btn" href="${p.live}" target="_blank" rel="noopener" aria-label="Preview ${p.title} (opens in a new tab)">${p.previewLabel || "Preview website"} <span>↗</span></a>`;
  if (/website/i.test(p.category)) return `<button class="big-btn preview-btn" type="button" disabled>Preview coming soon</button>`;
  return "";
}
const groups = [...new Set(PROJECTS.map((p) => p.group))];
$("#workIndex").innerHTML = groups.map((g) => `
  <li><h3>${g}</h3><ul>${PROJECTS.map((p, i) => p.group === g ? `<li><span>0${i + 1}</span>${p.title}</li>` : "").join("")}</ul></li>`).join("");
$("#workTrack").insertAdjacentHTML("beforeend", PROJECTS.map((p, i) => `
  <article class="panel">
    <div class="panel-shots">
      <span class="panel-num">0${i + 1}</span>
      <img class="main" src="${p.gallery[0]}" alt="${p.title}" loading="lazy">
      <img class="sub" src="${p.gallery[1] || p.gallery[0]}" alt="" loading="lazy">
    </div>
    <div class="panel-info">
      <p class="eyebrow" style="margin:0">Project 0${i + 1} · ${p.category}</p>
      <h3>${p.title}</h3>
      <p class="tagline">“${p.tagline.replace(/[.]$/, "")}.”</p>
      <p class="desc">${p.overview}</p>
      <p class="label">Colours</p>
      <div class="swatches">${p.colors.slice(0, 5).map((c) => `<span class="sw"><i style="background:${c.hex}"></i>${c.name}</span>`).join("")}</div>
      <p class="label">What we delivered</p>
      <div class="chips">${p.deliverables.map((d) => `<span>${d}</span>`).join("")}</div>
      ${previewButton(p)}
    </div>
  </article>`).join(""));
document.documentElement.style.setProperty("--panels", PROJECTS.length + 1);

/* ---------- scrub text: split into words ---------- */
const scrub = $("#scrub");
scrub.innerHTML = scrub.textContent.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ");
const words = $$("#scrub .w");

/* ---------- loader ---------- */
addEventListener("load", () => {
  setTimeout(() => {
    $("#loader").classList.add("done");
    document.body.classList.remove("loading");
    document.body.classList.add("ready");
  }, 2200);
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
const work = $("#work"), track = $("#workTrack");
const steps = $$(".step");
const mobile = () => innerWidth <= 820;

function onScroll() {
  const y = scrollY, vh = innerHeight;

  // big clovers turn as you scroll
  $("#coverClover").style.transform = `rotate(${y * 0.12}deg) scale(${1 + y * 0.0003})`;
  const c = $("#contact").getBoundingClientRect();
  $("#contactClover").style.transform = `rotate(${(vh - c.top) * 0.08}deg)`;

  // chapter name in the top bar
  let current = sections[0];
  sections.forEach((s) => { if (s.getBoundingClientRect().top < vh * 0.5) current = s; });
  $("#chapterName").textContent = current.dataset.chapter;

  // progress clover: one leaf per quarter of the page
  const p = y / (document.documentElement.scrollHeight - vh || 1);
  leaves.forEach((l, i) => l.classList.toggle("on", p >= i * 0.25 + 0.05 || p > 0.98));
  $("#progressClover").classList.toggle("show", y > vh * 0.6);

  // words light up while reading
  const r = scrub.getBoundingClientRect();
  const sp = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
  const lit = Math.round(sp * words.length);
  words.forEach((w, i) => w.classList.toggle("lit", i < lit));

  // horizontal projects
  if (!mobile()) {
    const wr = work.getBoundingClientRect();
    const total = work.offsetHeight - vh;
    const wp = clamp(-wr.top / total);
    track.style.transform = `translateX(${-wp * (track.scrollWidth - innerWidth)}px)`;
    $("#workBar").style.transform = `scaleX(${wp})`;
  }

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