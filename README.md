# Restaurant Finder

A React frontend template for prototyping restaurant search. It includes five mock restaurants with sample ratings, distances, addresses, and menu highlights. The interface uses a brutalist design with hard shadows and responsive layouts.

## Run locally

Use Node.js 22 and npm.

```sh
git clone https://github.com/samrudhi-builds/RestaurantFinderTemplate.git
cd RestaurantFinderTemplate/frontend
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). From `frontend/`, use `npm test` to run the test suite or `npm run build` to create a production build in `build/`.

## Try the demo

1. Enter a city, address, or ZIP code, or select **Use My Location**. The browser requests location access when you select that button. You can type a location if access is denied or unavailable.
2. Search by restaurant name, cuisine, or menu item. Leave the search field blank to see all five sample restaurants.
3. Expand a card to view its menu highlights.

The location field demonstrates the input flow. The same mock restaurants and fixed distances are available for every location. To connect a real data source, start with the search logic in [App.js](frontend/src/App.js).

## License

This template uses the [MIT License](LICENSE.md).
