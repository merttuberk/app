# Gönül Otomotiv — Honda Servis Landing Page

## Original Problem Statement
A premium, high-quality, and wow-factor landing page for Gönül Otomotiv Honda service, free from page clutter.

## User Choices
- Language: Turkish only
- Sections: Hero + Services + About + Contact (NO appointment form)
- Theme: Light (Swiss / High-Contrast)
- Contact info: Placeholders

## Architecture
- Frontend: React (CRA + craco), Tailwind CSS, Lenis smooth scroll
- Typography: Outfit (heading), Manrope (body), IBM Plex Mono (accents)
- Backend: Untouched (default FastAPI + Mongo boilerplate — no API used by this page)
- Design language: Swiss / Brutalist, solid colors, 1px borders, zero gradients, Honda red (#CC0000) as sharp accent

## Implemented (2025-12)
- Sticky header with scroll state, mobile menu toggle (`Header.jsx`)
- Hero: massive editorial typography, asymmetric image band, stats block (`Hero.jsx`)
- Infinite marquee band (`Marquee.jsx`)
- Services: 5-card Bento grid (Periyodik, Motor, Kaporta, Parça, Diagnostik) with hover border accent (`Services.jsx`)
- About: grayscale→color image, big headline, 4 metrics (`About.jsx`)
- Contact: dark section, address/phone/email/hours, OpenStreetMap iframe, oversize background type (`Contact.jsx`)
- Smooth scroll (Lenis) + scroll-reveal hook
- Grain overlay, marquee, link sweep, row hover micro-interactions
- 21+ data-testids across all sections for QA
- Bug fix: Turkish 'İ'.toLowerCase() combining-dot issue in testids — replaced with explicit keys

## Backlog (P1 / P2)
- P1: Real contact details (phone, address, hours) to replace placeholders
- P1: Google Maps embed with real coordinates instead of OSM placeholder
- P2: Customer testimonials / marka temsilcisi quotes
- P2: Service gallery (atölye & ekip fotoğrafları)
- P2: FAQ accordion (yaygın sorular)
- P2: Appointment form with backend (MongoDB + email notifications)
- P2: i18n with Turkish/English toggle

## Next Tasks
- Collect real business info from client (address, phone, hours)
- Replace remote Unsplash/Pexels images with locally hosted versions for production reliability
- Consider adding lightweight SEO meta tags and Open Graph previews
