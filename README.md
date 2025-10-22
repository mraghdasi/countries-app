# REST Countries API with Color Theme Switcher

A modern, fully-featured web application built with Vue 3, TypeScript, and the Composition API that displays information about countries around the world using the REST Countries V2 API.

## Live Demo

🚀 [View Live Demo](https://countries-app-seven-pi.vercel.app/) _(https://countries-app-seven-pi.vercel.app/)_

## Features

### Core Requirements ✅

- Display all countries from the REST Countries API
- Search for countries using an input field
- Filter countries by region (Africa, Americas, Asia, Europe, Oceania)
- Click on a country to view detailed information on a separate page
- Navigate to border countries from the detail page
- Client-side routing with Vue Router

### Bonus Features Implemented ✨

- **Dark Mode Toggle**: Custom dark/light theme switcher without 3rd party libraries
- **Fuzzy Search**: Smart search that handles typos (e.g., "Grmany" finds "Germany")
- **Sort Functionality**: Sort countries by name (A-Z, Z-A) or population (High to Low, Low to High)
- **Lazy Loading**: Images and country list load progressively for better performance
- **URL Query Sync**: Filters are stored in URL query strings and synced with state
- **Responsive Design**: Mobile-first design that works on all devices
- **4:3 Aspect Ratio**: Consistent flag dimensions across all cards
- **Unit Tests**: Component tests using Vitest and Vue Test Utils
- **Clean Architecture**: Well-structured codebase with separation of concerns

## Tech Stack

- **Framework**: Vue 3 with Composition API
- **Language**: TypeScript
- **Build Tool**: Vite
- **State Management**: Pinia
- **Routing**: Vue Router 4
- **HTTP Client**: Native Fetch API
- **Fuzzy Search**: Fuse.js
- **Testing**: Vitest + Vue Test Utils
- **Styling**: Custom CSS with CSS Variables

## Project Structure

```
countries-app/
├── src/
│   ├── components/          # Reusable Vue components
│   │   ├── AppHeader.vue
│   │   ├── CountryCard.vue
│   │   ├── FilterDropdown.vue
│   │   ├── SearchBar.vue
│   │   ├── SortDropdown.vue
│   │   └── __tests__/       # Component tests
│   ├── composables/         # Vue composables
│   │   ├── useDarkMode.ts
│   │   └── useLazyLoad.ts
│   ├── router/              # Vue Router configuration
│   │   └── index.ts
│   ├── services/            # API services
│   │   └── api.ts
│   ├── stores/              # Pinia stores
│   │   └── countries.ts
│   ├── types/               # TypeScript type definitions
│   │   └── country.ts
│   ├── views/               # Page components
│   │   ├── Home.vue
│   │   └── CountryDetail.vue
│   ├── App.vue
│   ├── main.ts
│   └── style.css           # Global styles
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (recommended)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd countries-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI

## Features in Detail

### Dark Mode

- Toggle between light and dark themes
- Preference saved to localStorage
- Respects system theme preference on first visit
- Smooth transitions between themes

### Search & Filter

- **Search**: Fuzzy search algorithm that finds countries even with typos
- **Region Filter**: Filter by Africa, Americas, Asia, Europe, or Oceania
- **Sort**: Sort by country name or population in ascending/descending order
- **URL Sync**: All filters are reflected in the URL for easy sharing

### Lazy Loading

- Images load only when they enter the viewport
- Progressive list loading with "Load More" button
- Optimized performance for large datasets

### Responsive Design

- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface
- Optimized layouts for all screen sizes

## API Reference

This project uses the [REST Countries V2 API](https://restcountries.com/):

- Base URL: `https://restcountries.com/v3.1`
- No authentication required
- Endpoints used:
  - `/all` - Get all countries
  - `/alpha/{code}` - Get country by code
  - `/alpha?codes={codes}` - Get multiple countries by codes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Lazy loading for images and components
- Virtual scrolling with pagination
- Debounced search input
- Code splitting with dynamic imports
- Optimized bundle size

## Testing

The project includes unit tests for components using Vitest and Vue Test Utils:

```bash
npm run test
```

Tests cover:
- Component rendering
- User interactions
- Props and events
- State management

## Deployment

### Vercel

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Deploy:

```bash
vercel
```

### Netlify

1. Build the project:

```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

## Future Enhancements

- [ ] Server-Side Rendering (SSR) with Nuxt 3
- [ ] Advanced filtering (by language, currency, etc.)
- [ ] Comparison feature for countries
- [ ] Favorite countries list
- [ ] Map view integration
- [ ] Export data functionality

## License

This project is open source and available under the MIT License.

## Author

Created as part of a frontend engineering assessment.

## Acknowledgments

- [REST Countries API](https://restcountries.com/) for providing the data
- [Vue.js](https://vuejs.org/) team for the amazing framework
- Design inspiration from Frontend Mentor challenges
