# Meat Processing & Retail Website

A modern, responsive website designed for a family-owned meat processing facility with additional retail meat sales. The project aims to establish a professional online presence while providing a foundation for future customer services and business management tools.

## Project Status

**Version 0.1.0 — Initial Prototype**

This project is currently in early development. The existing website serves as a functional design prototype intended for internal review and discussion.

Business information, photography, service descriptions, pricing, and certifications are provisional or placeholder content. The website is not currently intended for production use.

## Technology Stack

- **Eleventy (11ty)** — Static site generation
- **Nunjucks** — Templating and reusable components
- **HTML5** — Semantic page structure
- **CSS3** — Custom responsive design system
- **JavaScript** — Client-side functionality
- **JSON** — Centralized content and configuration
- **Node.js / npm** — Development and build environment
- **Git / GitHub** — Version control

## Current Features

- Responsive, mobile-first website design
- Reusable layouts, components, and SVG icons
- Centralized business information
- Dynamic service listings and special offers
- Dynamic certification listings
- Expandable frequently asked questions
- Contact form interface with automatic inquiry selection
- Client-side form validation and character counting
- Accessible navigation and semantic page structure
- Optimized image format support

## Website Pages

| Page | Description |
|---|---|
| Home | Business introduction and featured services |
| Services & Offers | Processing services, products, and promotions |
| About Us | Business history, values, and approach |
| Certifications & Food Safety | Safety information, certifications, and FAQs |
| Contact | Business information, operating hours, and inquiry form |

## Project Structure

```text
ButcherShopSite/
├── src/
│   ├── _data/
│   │   ├── business.json
│   │   ├── navigation.json
│   │   ├── services.json
│   │   ├── offers.json
│   │   ├── certifications.json
│   │   └── foodSafety.json
│   ├── _includes/
│   │   ├── components/
│   │   └── layouts/
│   ├── css/
│   │   ├── theme.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   └── forms.css
│   ├── js/
│   │   ├── navigation.js
│   │   └── contact.js
│   ├── img/
│   ├── index.njk
│   ├── services.njk
│   ├── about.njk
│   ├── food-safety.njk
│   └── contact.njk
├── eleventy.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Local Development

### Prerequisites

- Node.js
- npm
- Git

### Installation

Install the project dependencies from the project root:

```bash
npm install
```

### Development Server

Start the local development server:

```bash
npm start
```

The website will be available at:

```text
http://localhost:8080
```

Eleventy automatically rebuilds the website when source files are modified.

### Build

Generate the static website:

```bash
npm run build
```

Generated files are placed in the `_site/` directory.

## Design Philosophy

The website combines a modern commercial appearance with subtle rustic and agricultural influences. Its architecture emphasizes maintainability, accessibility, responsive design, and separation of content, presentation, and functionality.

The project intentionally avoids unnecessary frontend frameworks and dependencies, allowing the website to remain lightweight while supporting future expansion.

## Development Roadmap

### Phase 1 — Initial Website Prototype

- [x] Establish project structure
- [x] Develop global design system
- [x] Create reusable layouts and components
- [x] Implement responsive navigation
- [x] Develop all initial public pages
- [x] Implement centralized content management through JSON
- [x] Develop contact form interface

### Phase 2 — Business Review and Content Development

- [ ] Review prototype with business owners
- [ ] Establish final branding and visual identity
- [ ] Collect business information and photography
- [ ] Finalize processing services and retail offerings
- [ ] Identify operational and functional requirements
- [ ] Verify regulatory and certification information

### Phase 3 — Production Preparation

- [ ] Complete accessibility and device testing
- [ ] Optimize website performance
- [ ] Implement SEO and website metadata
- [ ] Configure production hosting
- [ ] Implement security headers and policies
- [ ] Establish secure contact form functionality

### Phase 4 — Future Business Functionality

- [ ] Customer authentication and account management
- [ ] Processing requests and scheduling
- [ ] Processing status and order tracking
- [ ] Retail product catalog and availability
- [ ] Inventory synchronization
- [ ] Third-party payment integration
- [ ] Administrative portal
- [ ] Database and API integration

Future functionality is subject to business requirements and owner approval.

## Potential Infrastructure

The following technologies are being considered for future development. These integrations have not yet been implemented or finalized.

| Functionality | Potential Technology |
|---|---|
| Website hosting | Cloudflare Pages |
| Backend services | Cloudflare Workers |
| Database | Cloudflare D1 |
| File storage | Cloudflare R2 |
| Authentication | Auth0 |
| Spam protection | Cloudflare Turnstile |
| Payments and retail inventory | Square |

## Security and Privacy

The current prototype does not collect, transmit, or store customer information. Contact form submissions and customer authentication are intentionally disabled.

Future development will prioritize secure authentication, server-side authorization, least-privilege access, data minimization, and secure API communication.

Payment processing is intended to be handled by an established third-party provider rather than directly collecting or storing payment card information.

## License

This project is privately maintained for the intended business. All rights reserved unless otherwise specified.
