# Restaurant Finder

A reusable React frontend template for exploring fictional restaurants and menus. The design uses bold serif type, strong borders, hard shadows, and food photography.

[Live demo on Cloudflare Pages](https://restaurantfindertemplate.pages.dev/)

[![Restaurant Finder search form above three restaurant cards with sushi, pho, and pizza photos](restaurant-finder-preview.jpg)](https://restaurantfindertemplate.pages.dev/)

## Features

- Search seven sample restaurants by name, cuisine, or menu item.
- Enter a location manually or use browser geolocation. The browser asks only when you select **Use My Location**.
- Browse sample ratings, prices, neighborhoods, distances, and expandable menu highlights.
- Submit a search with Enter and operate menu buttons with Enter or Space.

Locations demonstrate the form flow. Every location uses the same fictional restaurants and fixed sample distances. If geolocation is unavailable, enter a location manually. Geolocation requires HTTPS or localhost in supported browsers.

## Run locally

Use Node.js 22. GitHub Actions checks the project on Node.js 22.23.5.

```sh
git clone https://github.com/samrudhi-builds/RestaurantFinderTemplate.git
cd RestaurantFinderTemplate/frontend
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). Run the following from `frontend/`.

| Command | Purpose |
| --- | --- |
| `npm start` | Run the development server |
| `npm test` | Run the React test |
| `npm run build` | Write production assets to `frontend/build/` |

See [Windows startup](COMMANDS.md) for the optional `start.bat` launcher. The [verification workflow](https://github.com/samrudhi-builds/RestaurantFinderTemplate/actions/workflows/smoke.yml) builds the app, reviews dependency advisories, and tests the production bundle in Chrome.

The [verified production run](https://github.com/samrudhi-builds/RestaurantFinderTemplate/actions/runs/46156594242) passed on Node.js 22.23.5. Its npm audit reported 66 findings in the installed dependency tree, including four critical findings. The production JavaScript contains React, React DOM, and Scheduler, with zero matches against the audit. The critical entries resolve through Create React App development, build, or test tools.

## Stack and project structure

The app uses React 18, Create React App, and CSS. GitHub Actions runs Jest and a focused Chrome smoke test.

```text
frontend/
├── public/               HTML, favicon, manifest, and sample photos
├── scripts/smoke.cjs    Browser checks used by GitHub Actions
└── src/
    ├── App.js           Search and result states
    ├── restaurants.js   Fictional restaurant records
    └── components/      Header, location, search, list, and cards
```

## Customize the template

Edit [`restaurants.js`](frontend/src/restaurants.js) to change the names, cuisines, ratings, price ranges, neighborhoods, sample distances, or menu highlights. Give each restaurant a unique `id`. Put replacement photos in [`frontend/public/`](frontend/public/) and update `image` and `imageAlt`. Use a specific description of the photo and record its source and terms.

For a future project with real data, replace the sample catalogue in [`App.js`](frontend/src/App.js) with a request to your API. Map responses to the card fields, compute distances from the selected location, and keep private API keys on the server.

## Deploy to Cloudflare Pages

In [Cloudflare Pages](https://dash.cloudflare.com/), import this repository using the [GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/). Use these build settings.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | `frontend` |
| Build command | `npm run build` |
| Build output directory | `build` |
| Environment variable | `NODE_VERSION=22.23.5` |

The app serves a single page at `/`. Cloudflare publishes the build over HTTPS at the Pages project URL.

## Photo credits

The photos illustrate the fictional listings. They are served from the repository as 720 × 480 JPEGs. Use is governed by the [Pexels License](https://www.pexels.com/license/). Pexels does not require attribution. Creator and source links are recorded below.

| Image | Photographer and source |
| --- | --- |
| Pizza | [Antonius Ferret](https://www.pexels.com/photo/close-up-of-a-pizza-with-tomatoes-and-basil-6223177/) |
| Sushi | [Valeria Boltneva](https://www.pexels.com/photo/sushi-on-plate-10295768/) |
| Fish tacos | [Amar Preciado](https://www.pexels.com/photo/tacos-on-table-18032209/) |
| Burger | [Artem Podrez](https://www.pexels.com/photo/person-holding-a-delicious-hamburger-4728844/) |
| Butter chicken | [Jack Baghel](https://www.pexels.com/photo/top-view-of-a-meal-20446397/) |
| Pho | [DUONG QUÁCH](https://www.pexels.com/photo/a-bowl-of-soup-with-meat-and-vegetables-on-a-table-27420467/) |
| Falafel | [Dasha Klimova](https://www.pexels.com/photo/food-on-blue-ceramic-plate-8551516/) |

## License

The project code uses the [MIT License](LICENSE.md). The image terms appear in [Photo credits](#photo-credits).
