# Elmwood Estates - Property Search Application
A property search application built with React and JavaScript, allowing users to browse property listings, apply advanced search filters, view detailed property information and save favourite properties.

## Live Demo
[View Elmwood Estates](https://fran-mowat.github.io/estate-agent/)

| Homepage | Property page |
| :---: | :---: |
| ![Elmwood Estates homepage](./app/public/images/docs/home-interface.png) | ![Elmwood Estates property page](./app/public/images/docs/property-interface.png) |

## Features
- **Property listings:** Browse a collection of example houses and flats, displaying prices, locations, bedroom counts and property details.
- **Advanced search:** Filter properties by type, postcode, price range, number of bedrooms and date added.
- **Property details:** View individual listings with descriptions, property information and image carousels.
- **Floorplans and maps:** Explore property floorplans and embedded Google Maps locations.
- **Favourites:** Add and remove properties from a personal favourites list.
- **Drag and drop:** Move properties between the listings and favourites sections.
- **Persistent favourites:** Saves favourite properties using browser local storage, retaining selections between sessions.
- **Responsive layout:** Adapts the property listings and search interface to different screen sizes.

## Technologies
- React 18
- JavaScript (ES6+)
- React Hooks (`useState`, `useEffect`)
- React Router
- React Bootstrap
- React Widgets
- Bootstrap 5
- HTML5 and CSS3
- Google Maps Embed API

## Getting Started

### Prerequisites
- Node.js
- npm
- A Google Maps API key for the map functionality

### Installation
Clone the repository:

```bash
git clone https://github.com/fran-mowat/estate-agent.git
```

Navigate to the application directory:

```bash
cd estate-agent/app
```

Install dependencies:

```bash
npm ci
```

### Google Maps Configuration
The map functionality uses the Google Maps Embed API.

Create a `.env` file inside the `app` directory:

```env
REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here
```

Replace the placeholder with a valid Google Maps API key.

### Running Locally
Start the React development server:

```bash
npm start
```

Open your browser and navigate to:

```text
http://localhost:3000/
```

## Building
Create an optimised production build:

```bash
npm run build
```

The compiled application will be generated in the `build` directory.

## Testing
Run the available test suite:

```bash
npm test
```
