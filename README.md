# Richboyz — Everyday, Your Way

A responsive, frontend-only rehaul concept for [Richboyz](https://richboyz.com/), an everyday clothing and streetwear brand. The project reworks the brand's online storefront into a small, navigable React single-page application.

> **Class-project concept:** The catalog, prices, contact form, shopping-bag count, and team profiles are demonstration data and do not represent live inventory, actual employees, or a functioning checkout. Product photography is sourced from Richboyz's public website.

## About the business

Richboyz describes its point of view as clothing for everyday moments, with comfortable pieces, considered details, and wearable silhouettes. Its [About page](https://richboyz.com/pages/about) frames “being rich” as feeling comfortable in what you wear, confident in your choices, and free to make room for what matters.

This concept uses that everyday-wear perspective to introduce the brand, its values, an illustrative collection, and fictional team profiles. The team is included to demonstrate the requested team-information section; it is not a representation of Richboyz employees.

## Why redesign the current website?

The existing [Richboyz website](https://richboyz.com/) already presents clothing collections and product photography. This project is a frontend exercise, not a claim that the original store is broken. The rehaul concept explores a more editorial landing page that:

- Introduces the brand's point of view before directing visitors to the catalog.
- Groups products into a simple, filterable collection.
- Gives the company story and illustrative team their own route.
- Adds clear, responsive navigation and a frontend-only contact interaction.
- Uses a consistent visual system and reusable page, navigation, footer, and product components.

## Screens and routes

| Route | Screen |
| --- | --- |
| `/` | Landing page with the brand introduction, featured products, and collection links. |
| `/shop` | Filterable catalog with an illustrative bestseller badge and selectable tee colors. |
| `/bag` | Frontend-only bag with item quantities, removal, and a subtotal. |
| `/checkout` | Frontend-only order review and confirmation; no personal/payment details or real orders. |
| `/about` | Brand background based on the public About page, values, and clearly labeled fictional team profiles. |
| `/contact` | Demo contact form with client-side confirmation only; no message is sent. |

Navigation uses React Router DOM links. Route changes happen client-side without a full-page reload. Unknown paths redirect to `/`.

## Tech and project structure

- React and JavaScript (no JSX file extensions or TypeScript).
- Webpack and Babel for local development and production builds.
- React Router DOM for single-page navigation.
- Bootstrap CSS through the Bootswatch Lux theme.
- Regular CSS and semantic HTML elements with Bootstrap classes. No React Bootstrap components or third-party UI component libraries.
- Local JavaScript data in `src/data/storeData.js`.

```text
src/
  components/         Reusable navigation, footer, product card, and page intro
  data/               Product color options and illustrative team data
  pages/              Home, shop, about, contact, bag, and checkout screens
  App.js              SPA routes and shared bag and checkout state
  index.css           Responsive site styling
  main.js             React entry point and Bootswatch stylesheet
```

This project contains no backend server or database; all interactions are local demonstrations.

## Run locally

Install [Node.js 22.12 or newer](https://nodejs.org/) and npm. The same commands work in Windows PowerShell, macOS Terminal, and Linux shells.

1. Clone the repository:

   ```sh
   git clone https://github.com/yunaenriquez/cpe-boot-camp.git
   ```

2. Change to the frontend project folder:

   ```sh
   cd cpe-boot-camp/client
   ```

3. Install dependencies:

   ```sh
   npm install
   ```

4. Start the development server:

   ```sh
   npm start
   ```

5. Webpack Dev Server opens the site in your browser. If it does not, open the local URL it prints (usually `http://localhost:8080`).

To check the code or create a production build:

```sh
npm run lint
npm run build
```

The frontend source is in the repository's `client` directory; the files in this quiz workspace are a standalone copy of that client. No backend, database, environment variables, or API credentials are required for the frontend.

## Reference and assets

- Client's current website: [https://richboyz.com/](https://richboyz.com/)
- Brand background: [https://richboyz.com/pages/about](https://richboyz.com/pages/about)
- Product and campaign image assets: public images hosted on the Richboyz site at `richboyz.com/cdn/shop/files/`.

The project links to the client's current website for reference; it does not include website screenshots.
