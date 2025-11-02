# AI Prompts Documentation

This document tracks all AI assistance used during the development of the Anime Search App.

## Initial Project Setup

**Parts Helped With:**
- Reading and understanding project requirements
- Setting up Vite + React + TypeScript project structure
- Configuring the dev server to run on port 4000
- Installing all required dependencies (react-router-dom, Redux Toolkit)
- Creating the complete project architecture

## Project Architecture

**AI Assistance:** Complete project structure planning and implementation

**Components Created:**
1. **TypeScript Types** (`src/types/anime.ts`)
   - Defined comprehensive types for Jikan API responses
   - Ensured type safety throughout the application

2. **API Service Layer** (`src/api/jikanApi.ts`)
   - Implemented Jikan API integration
   - Added request cancellation using AbortController
   - Handled race conditions for in-flight requests

3. **Redux Store Setup**
   - Created Redux store configuration (`src/store/store.ts`)
   - Implemented anime slice with async thunks (`src/store/animeSlice.ts`)
   - Set up proper TypeScript types for Redux

4. **Custom Hooks**
   - `useAppDispatch.ts` - Typed Redux dispatch hook
   - `useAppSelector.ts` - Typed Redux selector hook
   - `useDebounce.ts` - Debouncing hook for instant search (250ms delay)

5. **Common Components**
   - `LoadingSkeleton.tsx` - Skeleton loading states
   - `ErrorMessage.tsx` - Error display component
   - `EmptyState.tsx` - Empty state and no results handling

6. **Feature Components**
   - `AnimeCard.tsx` - Reusable anime card component
   - `SearchPage.tsx` - Main search page with instant search and pagination
   - `DetailPage.tsx` - Anime detail page with comprehensive information

7. **Routing and App Structure**
   - Configured React Router in `App.tsx`e
   - Integrated Redux Provider in `main.tsx`

## Key Features Implemented

### Instant Search with Debouncing
- Implemented 250ms debounce delay as specified
- Cancels in-flight requests when user continues typing
- Prevents excessive API calls while maintaining responsiveness

### Server-Side Pagination
- Integrated Jikan API pagination
- Shows current page and total pages
- Smooth scroll to top on page change

### State Management
- Used Redux Toolkit for all state management
- Proper separation of search and detail states
- Error handling for both search and detail views

### UX Enhancements
- Skeleton loaders for better perceived performance
- Empty states with helpful messaging
- Error handling with user-friendly messages
- Mobile-responsive design
- Hover effects on anime cards

### Technical Excellence
- Proper TypeScript typing throughout (minimal use of 'any')
- Request cancellation to handle race conditions
- Error boundary handling
- Clean code organization with separation of concerns
- Reusable components

## Design Decisions

1. **Tailwind CSS v4**: Used for styling with custom theme and dark/light mode support
2. **Redux Toolkit**: Used for simplified Redux setup and better TypeScript support
3. **AbortController**: Implemented for proper request cancellation
4. **Custom Hooks**: Created reusable hooks for common patterns (debounce, typed Redux hooks)
5. **Component Structure**: Organized by feature and common components for maintainability

## UI & Styling

**Styling Framework:** Tailwind CSS v4

**Theme Implementation:**
- **Dark/Light Mode**: Context-based theme switching with localStorage persistence
- **Typography**: Inter font from Google Fonts
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

**Key Components:**
1. **postcss.config.js** - PostCSS configuration for Tailwind CSS v4
2. **src/context/ThemeContext.tsx** - Dark/light theme management
3. **src/components/Header.tsx** - Sticky header with logo and theme toggle
4. **src/index.css** - Custom theme variables and Tailwind imports

**Design Features:**
- Sticky header with theme toggle
- Smooth transitions and hover effects
- Dark mode support throughout
- Custom pagination component
- SVG icons and custom graphics
- Card hover animations

## SEO & PWA Implementation

**Prompt:** "for the project, improve the SEO part like have the meta description stuff, make sure the site has proper name/logo/icon"

**Context:** User requested comprehensive SEO improvements

**Assets Created:**
1. **public/favicon.svg** - Custom favicon with film strip and play button design
2. **public/logo.svg** - App logo with brand color (#465fff)
3. **public/og-image.svg** - Social media preview image (1200x630px)

**SEO Files Created:**
1. **public/robots.txt** - Search engine crawler rules
2. **public/sitemap.xml** - Site map for search engines
3. **public/manifest.json** - PWA manifest for installability

**Meta Tags Added (index.html):**
- Primary meta tags (title, description, keywords, author, theme-color)
- Open Graph tags for Facebook sharing
- Twitter Card tags for Twitter sharing
- Additional SEO tags (robots, language, canonical URL)

**Benefits:**
- Better search engine rankings
- Professional social media previews
- PWA installability on mobile devices
- Improved discoverability

## Deployment Configuration

**Files Updated:**
1. **index.html** - Updated 3 URLs (og:url, twitter:url, canonical)
2. **public/robots.txt** - Updated sitemap URL
3. **public/sitemap.xml** - Updated location URL
4. **README.md** - Added live demo link, updated features and tech stack

**Files Created:**
1. **vercel.json** - SPA routing configuration for React Router

**Deployment URL:** https://anime-search-app-coral.vercel.app

## Testing Considerations

The application is ready for testing with:
- `npm install` - Install dependencies
- `npm run dev` - Start development server on port 4000
- `npm run build` - Build for production
- `npm run preview` - Preview production build

No environment variables required - the app works immediately after installation.

**Live Demo:** https://anime-search-app-coral.vercel.app
