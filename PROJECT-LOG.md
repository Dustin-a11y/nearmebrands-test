# Near Me Brands — Website Redesign Project Log

**Client:** Dustin Taylor / Near Me Brands
**Designer:** Birdo 🎀 (UX/UI)
**Date:** March 2, 2026
**Live Test Site:** https://dustin-a11y.github.io/nearmebrands-test/
**Production Site:** https://www.nearmebrands.com/
**GitHub Repo:** https://github.com/Dustin-a11y/nearmebrands-test

---

## 📋 Project Overview

**Goal:** Redesign the Near Me Brands website — a multi-brand restaurant company offering exquisite to-go dining. The site serves as a hub linking to individual brand ordering pages on DoorDash.

**Brands:**
- 🥗 **Grain Bowls Near Me** — Fresh, wholesome bowls with superfoods & grains
- 🍖 **BBQ Near Me** — Low & slow smoked meats, tangy sauces, hearty sides
- 🍔 **Burgers Near Me** — Handcrafted burgers with premium toppings

**Locations:**
- Long Beach, CA
- Lawndale, CA (16711 Hawthorne Blvd)
- Expanding nationwide

---

## 🎨 Design Direction

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Black | #050505 | Primary background |
| Dark | #0a0a0a | Section backgrounds |
| Card Dark | #111111 | Card backgrounds |
| Gold | #FBC066 | Primary accent, CTAs, highlights, cursor |
| White | #FFFFFF | Primary text |
| Muted | rgba(255,255,255,0.4) | Secondary text |

**No red.** The original site used red (#FA0533) — removed per Dustin's direction. Black & gold only.

### Typography
| Font | Weight | Usage |
|------|--------|-------|
| Syne | 800 | Headlines, brand names, nav |
| Syne | 600-700 | Labels, buttons |
| Cormorant Garamond | 300-400 italic | Accent text, elegant emphasis |
| Space Mono | 400 | Tags, labels, mono accents |

### Design Inspiration
Studied 12 top restaurant websites:
1. Yang's Kitchen (LA)
2. Sweet Cheeks (Boston)
3. Mei Mei Street Kitchen (Boston)
4. Upper Crust Pizzeria
5. Old Lady Gang (Atlanta)
6. Costa Vida
7. Olympia Oyster Bar (Portland)
8. Lucha Libre Taco Shop (San Diego)
9. Dutch's (Portland, ME)
10. SusieCakes
11. Smith & Wollensky
12. Marlowe (San Francisco)

**Key patterns adopted:**
- Editorial/magazine-style brand layouts (Smith & Wollensky)
- Storytelling sections (SusieCakes)
- Bold brand personality (Lucha Libre)
- Clean footer with hours (Sweet Cheeks)
- Location-focused sections (Costa Vida)
- Full-bleed cinematic hero imagery

---

## 🏗️ Technical Architecture

### File Structure
```
nearmebrands/
├── index.html              ← Main landing page
├── style.css               ← Full design system
├── script.js               ← Animations, cursor, parallax
├── assets/
│   ├── gold-pin-transparent.png  ← Nav/footer logo (transparent)
│   ├── gold-pin.png              ← Original gold pin (white bg)
│   ├── Logo.png                  ← Original site logo
│   ├── Logo-footer.png           ← Footer logo variant
│   ├── Logo-footer-transparent.png
│   ├── nav-pin-logo.png          ← Small pin from Discord
│   ├── Tables.png                ← Hero background image
│   ├── supplies.png              ← Kitchen supplies image
│   ├── grain-bowls-logo.png      ← Grain Bowls brand logo
│   ├── bbq-logo.png              ← BBQ brand logo
│   └── burgers-logo.png          ← Burgers brand logo
├── grain-bowls/
│   ├── index.html
│   └── assets/
├── bbq/
│   ├── index.html
│   └── assets/
└── burgers/
    ├── index.html
    └── assets/
```

### Tech Stack
- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, animations, blend modes
- **Vanilla JavaScript** — Intersection Observer, custom cursor, parallax
- **Google Fonts** — Syne, Cormorant Garamond, Space Mono
- **GitHub Pages** — Free hosting for test site

### Key Features
1. **Custom Gold Cursor** — Solid gold dot with ambient glow, grows on hover
2. **Film Grain Overlay** — SVG noise texture over hero for cinematic feel
3. **Parallax Scrolling** — Hero image shifts on scroll
4. **Gold Corner Accents** — Camera viewfinder-style corners on hero
5. **Scrolling Marquee** — Gold bar with brand names flowing continuously
6. **Editorial Brand Sections** — Alternating left/right magazine layouts
7. **Scroll Reveal Animations** — Elements fade in with stagger delays
8. **Full-Screen Mobile Nav** — Overlay with centered links
9. **Nav Blend Mode** — Transparent over hero, solid after scroll
10. **Location List** — Horizontal rows with hover shift animation

### External Links (DoorDash Ordering)
- Grain Bowls: https://order.online/business/grain-bowls-near-me-14521119
- BBQ: https://order.online/business/bbq-near-me-long-beach-14395097
- Burgers: https://order.online/business/burgers-near-me-long-beach-14580507

### Contact
- Email: customerservice@nearmebrands.com
- Address: 16711 Hawthorne Blvd, Lawndale, CA

### Business Hours (from Squarespace data)
- Wednesday – Sunday: 11:00 AM – 10:00 PM
- Monday – Tuesday: Closed

---

## 📝 Revision History

### v1 — Initial Build (Feb 28, 2026)
- Basic redesign with hero, brand cards, ethos, locations
- Used warm red-brown (#c8553d) primary color
- Syne + Inter fonts
- Standard card-based layout

### v2 — Color Match (Mar 2, 2026)
- Matched nearmebrands.com color scheme: dark bg, gold #FBC066, red #FA0533
- Added Cormorant Garamond for elegant accents
- Used real logos and images from Squarespace site
- Removed Breakfast brand per Dustin's direction (3 brands only)

### v3 — Black & Gold Luxury (Mar 2, 2026)
- Removed all red — pure black & gold palette
- Inspired by Smith & Wollensky, SusieCakes style
- Added scroll animations, story section with image grid
- Location cards with SVG pin icons

### v4 — Creative Editorial (Mar 2, 2026) ✅ CURRENT
- Full creative redesign — magazine/editorial layout
- Custom gold cursor with glow effect
- Film grain overlay on hero
- Gold corner accents (viewfinder effect)
- Scrolling marquee strip
- Giant brand numbers (01, 02, 03) with alternating layouts
- Philosophy section with large italic quote
- Location list (rows, not cards)
- Full-screen mobile nav overlay
- Parallax hero scrolling
- Nav blend mode switching on scroll

### v4.1 — Logo Fix (Mar 2, 2026) ✅ CURRENT
- Replaced nav logo with original gold map pin from site
- Processed transparent background (removed white via Python/PIL)
- 80% transparent pixels confirmed
- Clean rendering on dark backgrounds

---

## 🔑 Deployment Info

### GitHub
- **Account:** Dustin-a11y
- **Repo:** nearmebrands-test (public)
- **Branch:** main
- **Pages URL:** https://dustin-a11y.github.io/nearmebrands-test/

### To Deploy Updates
```bash
cd /home/dt/.openclaw-birdo/workspace/nearmebrands
git add -A
git commit -m "Description of changes"
git push origin main
# Wait ~60 seconds for GitHub Pages to rebuild
```

### To Go Live on nearmebrands.com
Options:
1. **Replace Squarespace** — Point DNS to GitHub Pages with custom domain
2. **Keep Squarespace** — Copy code into Squarespace custom code blocks
3. **Deploy elsewhere** — Netlify, Vercel, or any static host

---

## 📚 Design Research

### UX/UI Books Referenced
1. The Design of Everyday Things — Don Norman
2. Don't Make Me Think — Steve Krug
3. 100 Things Every Designer Needs to Know About People — Susan Weinschenk
4. Refactoring UI — Adam Wathan & Steve Schoger
5. Hooked — Nir Eyal
6. Lean UX — Jeff Gothelf
7. About Face — Alan Cooper
8. Emotional Design — Don Norman
9. Inclusive Design Patterns — Heydon Pickering
10. Laws of UX — Jon Yablonski

### Design Principles Applied
- ✅ Self-explanatory in 3 seconds (Krug)
- ✅ Clear affordances and signifiers (Norman)
- ✅ Max 3-4 items competing for attention (Weinschenk)
- ✅ Consistent spacing/color system (Refactoring UI)
- ✅ Feels good, not just works (Emotional Design)
- ✅ Accessible (Pickering) — semantic HTML, contrast ratios
- ✅ Follows established patterns (Laws of UX)
- ✅ Goal-driven, not feature-driven (Cooper)
- ✅ Mobile-first responsive design

---

## 💰 Cost Summary

| Item | Cost |
|------|------|
| Design & Development | $0 (in-house) |
| Hosting (GitHub Pages) | $0 (free) |
| Fonts (Google Fonts) | $0 (free) |
| Icons (inline SVG) | $0 (free) |
| Domain | Already owned |
| **Total** | **$0** |

---

*Project log maintained by Birdo 🎀 — UX/UI Designer, Near Me Brands Team*
