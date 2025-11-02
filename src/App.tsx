import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { SearchPage } from './pages/SearchPage';
import { LoadingSkeleton } from './components/common/LoadingSkeleton';

// Lazy load DetailPage to reduce initial bundle size
const DetailPage = lazy(() => import('./pages/DetailPage'));

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
          <Header />
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route
              path="/anime/:id"
              element={
                <Suspense fallback={
                  <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    <LoadingSkeleton />
                  </div>
                }>
                  <DetailPage />
                </Suspense>
              }
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;

