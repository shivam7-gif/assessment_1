# ASVA INDIA LLP — Kitchen Chimneys Web Application

A responsive React + Vite storefront and brand showcase for **ASVA INDIA LLP**, a kitchen chimney brand offering filterless, dual-baffle, BLDC, island, and slanted kitchen chimneys.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Routing:** `react-router-dom` v7
- **UI & Graphics:** React Bits components (`CardNav`, `FlexCarousel`, `ScrollStack`, `TiltedCard`, `ChromaGrid`, `BounceCards`, `DriftWall`), `ogl`, `@hugeicons/react`, `@hugeicons/core-free-icons`
- **Typography:** `Manrope` (headings) and `Inter` (body)

## Routes & Pages

| Route | Page | Description |
| --- | --- | --- |
| `/` | Home | Hero carousel (`FlexCarousel`), `Why ASVA` (`ScrollStack`), `Our Chimney Range` fan & product grid, `Standard & Customized Chimneys` (`TiltedCard`), and footer with quick contact form. |
| `/products` | Products | Filterable catalog (`All`, `BLDC`, `Filterless`, `Pyramid`, `Curve`) with two-part cards linking to product details. |
| `/products/:id` | Product Detail | Sticky image gallery with thumbnails, lightbox, size selector (`60 cm`, `75 cm`, `90 cm`), quantity stepper, `Add to Cart`, `Buy Now`, WhatsApp enquiry, specifications table, and related models. |
| `/about` | About Us | Brand overview, key specifications strip, engineering story, and core principles. |
| `/contact` | Contact | Sales & support cards, validated contact form (WhatsApp enquiry), service note, and FAQ accordion. |
| `/checkout` | Checkout | Customer details form with 10-digit Indian phone & 6-digit PIN validation, order summary, and WhatsApp order request flow. |
| `/order-confirmation` | Order Confirmation | Request confirmation page with link back to `/products`. |

## Product Catalog (`src/data/main_data.json`)

- **ASVA Curve 2** (`ASVA-CRV-02`) — 1400 m³/h, Filterless, Motion Sensor
- **ASVA Pyramid 1** (`ASVA-PYR-01`) — 1400 m³/h, 2 Baffle Filters, 3-Speed Push Button
- **ASVA BLDC Curve 1** (`ASVA-BLDC-CRV1`) — 1800 m³/h, BLDC Motor, Filterless, Metal Blower & Housing
- **ASVA Island Hood 1** (`ASVA-ISL-01`) — 1600 m³/h, Filterless, Touch + Motion Sensor
- **ASVA Slant Pro 1** (`ASVA-SLT-01`) — 1500 m³/h, Filterless, `<53 dB`
- **ASVA BLDC Pyramid 2** (`ASVA-BLDC-PYR2`) — 1750 m³/h, BLDC Motor, 2 Baffle Filters, Metal Blower & Housing

## Project Structure

```text
src/
├── components/
│   ├── CardNav.jsx / CardNav.css
│   ├── CartDrawer.jsx / CartDrawer.css
│   ├── CustomChimneysHero.jsx / CustomChimneysHero.css
│   ├── FlexCarousel.jsx / FlexCarousel.css
│   ├── Footer.jsx / Footer.css
│   ├── HeroSection.jsx
│   ├── Navbar.jsx
│   ├── ScrollStack.jsx / ScrollStack.css
│   ├── TiltedCard.jsx / TiltedCard.css
│   └── WhyAsva.jsx / WhyAsva.css
├── context/
│   └── CartContext.jsx
├── data/
│   └── main_data.json
├── pages/
│   ├── About.jsx / About.css
│   ├── Checkout.jsx / Checkout.css
│   ├── Contact.jsx / Contact.css
│   ├── Home.jsx / Home.css
│   ├── OrderConfirmation.jsx / OrderConfirmation.css
│   ├── ProductDetail.jsx / ProductDetail.css
│   └── Products.jsx / Products.css
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint
```

## Configuration Notes (`TODO`)

- **WhatsApp Business Number:** Update `WHATSAPP_NUMBER` in `src/pages/ProductDetail.jsx`, `src/pages/Checkout.jsx`, `src/pages/Contact.jsx`, and `src/components/Footer.jsx` before launch.
- **Contact Details & FAQ:** Update the `CONTACT` object and `FAQS` placeholder answers in `src/pages/Contact.jsx`.
- **Product Photography:** Replace stock placeholder URLs in `HeroSection.jsx`, `Products.jsx`, `ProductDetail.jsx`, `WhyAsva.jsx`, `CustomChimneysHero.jsx`, and `About.jsx` (or populate `image` / `images` in `src/data/main_data.json`) with studio photography.
