# Anime Search App

A React-based anime search application using the Jikan API.

🔗 **Live Demo**: [https://anime-search-app-coral.vercel.app](https://anime-search-app-coral.vercel.app)

## Features

- **Instant Search**: Search for anime with 250ms debouncing
- **Server-Side Pagination**: Browse through search results with pagination
- **Detailed View**: View comprehensive anime information
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **Dark/Light Theme**: Toggle between dark and light themes with localStorage persistence
- **Loading States**: Skeleton loaders for better UX
- **Error Handling**: Graceful error handling with user-friendly messages
- **Performance Optimized**: Lazy loading, code splitting, and resource hints for optimal performance

## Tech Stack

- **React 19** with TypeScript
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Tailwind CSS v4** for styling
- **Vite** for build tooling
- **Jikan API** for anime data
- **Vercel** for deployment

## Installation & Running

```bash
npm install
npm run dev
```

The application will start on `http://localhost:4000`

## Project Structure

```
src/
├── api/              # API service layer
├── components/       # React components
│   └── common/      # Reusable components
├── context/         # React context providers
├── hooks/           # Custom React hooks
├── pages/           # Page components
├── store/           # Redux store and slices
├── types/           # TypeScript type definitions
├── App.tsx          # Main app component
├── main.tsx         # App entry point
└── index.css        # Global styles

public/
├── favicon.svg      # App favicon
├── logo.svg         # App logo
├── og-image.svg     # Social media preview image
├── manifest.json    # PWA manifest
├── robots.txt       # SEO crawler rules
└── sitemap.xml      # Site map
```
