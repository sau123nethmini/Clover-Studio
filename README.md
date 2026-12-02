# 🍀 Clover Studio: Portfolio 2026 website

A scroll-story portfolio website for **Clover Studio**, a small web & design studio of four IT undergraduates in Colombo, Sri Lanka.
It's designed like our portfolio deck: every chapter is a full-screen "slide" in forest green, cream and mint.

![Clover Studio website](screenshots/preview.jpg)

🔗 **Live site:** https://sau123nethmini.github.io/Clover-Studio/

---

## ✨ Highlights
- **Clover loader**: four leaves fly in, join and spin, then the page opens with a circle reveal
- **Cover**: a huge "Port*folio*" title and a giant clover that turns as you scroll
- **Hello**: the story text lights up word by word as you read, next to a beating heart quote
- **Team**: 3D flip cards. Each member has their own highlighted clover leaf
- **Services**: big rows that fill with green on hover. Each arrow jumps to a matching project
- **Projects**: a pinned section that slides **sideways** through the 4 projects as you scroll down, with colours, deliverables and a progress bar
- **Process**: a timeline that draws itself while each step lights up
- **Contact**: "Let's work *together!*", a moving marquee, a rotating clover and a magnetic button
- **Progress clover**: a small clover in the corner that fills one leaf per quarter of the page
- **Full-screen menu**, a custom cursor and a chapter name in the top bar
- Fully responsive (projects stack on phones) and respects "reduce motion"

## 📂 Projects featured
| # | Project | Type |
|---|---|---|
| 01 | Doucé Cake Studio | Branding · social media · website |
| 02 | Driftly Sleep App | Mobile app UI · branding |
| 03 | Mistvale Bubble Tea | Branding · mascot · website |
| 04 | Surprise Website | Interactive website |

## ✏️ Editing
Everything is at the top of [`script.js`](script.js):
- `TEAM`: names, roles and the text on the back of each card
- `SERVICES`: titles, text and the preview image
- `PROJECTS`: add a new project by copying one block. Put its link in `live: ""` to show a **View live** button

## 🎨 Brand
| Colour | Hex |
|---|---|
| Forest | `#17382B` |
| Clover Green | `#1E6B4F` |
| Mint | `#9FE0BC` |
| Mint Soft | `#E3F4EA` |
| Cream | `#FAF8F3` |

Fonts: **Fraunces** (headings) and **Inter** (text), from Google Fonts

## 🛠 Built with
HTML5 · CSS3 (sticky, 3D transforms, clip-path) · Vanilla JavaScript (scroll-linked animation, IntersectionObserver). No frameworks.

## 📁 Structure
```
clover-studio/
├── index.html
├── style.css
├── script.js
├── images/
└── screenshots/
```

## 🚀 Run & deploy
Open `index.html` in your browser. To publish: **GitHub → Settings → Pages → Deploy from a branch → `main` / root**.

## 📸 All sections
![All sections](screenshots/all-sections.jpg)

---

## 👩‍💻 The team
| Name | Role |
|---|---|
| Saumya | Web Developer |
| Gayani | UI/UX Designer |
| Thirandi | Social Media Designer |
| Kulani | Client Care & Developer |

📬 Work with us on **Fiverr**: [fiverr.com/thirandipiyumad](https://www.fiverr.com/thirandipiyumad)

© 2026 Clover Studio. All rights reserved.
