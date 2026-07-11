import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AnimatePresence } from "framer-motion";
import { lazy, Suspense } from "react";
import { PageTransition } from "./components/PageTransition";
import { ErrorBoundary } from "./components/ErrorBoundary";
import Index from "./pages/Index";
import RequireAuth from "./components/RequireAuth";

const Subject = lazy(() => import("./pages/Subject"));
const Course = lazy(() => import("./pages/Course"));
const StudyMode = lazy(() => import("./pages/StudyMode"));
const StudyHub = lazy(() => import("./pages/StudyHub"));
const PracticeTests = lazy(() => import("./pages/PracticeTests"));
const Login = lazy(() => import("./pages/Login"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Loading page"
    className="min-h-[60vh] flex items-center justify-center"
  >
    <div className="h-10 w-10 rounded-full border-2 border-primary/30 border-t-primary animate-spin motion-reduce:animate-none" />
    <span className="sr-only">Loading…</span>
  </div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Index /></PageTransition>} />
          <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
          <Route path="/signup" element={<PageTransition><Login /></PageTransition>} />
          <Route path="/subject/:subjectId" element={<PageTransition><Subject /></PageTransition>} />
          <Route path="/course/:courseId" element={<RequireAuth><PageTransition><Course /></PageTransition></RequireAuth>} />
          <Route path="/study/:subjectId/:mode" element={<RequireAuth><PageTransition><StudyMode /></PageTransition></RequireAuth>} />
          <Route path="/study-hub" element={<PageTransition><StudyHub /></PageTransition>} />
          <Route path="/practice-tests/:courseId" element={<PageTransition><PracticeTests /></PageTransition>} />
          <Route path="/practice-tests/:courseId/:testId" element={<PageTransition><PracticeTests /></PageTransition>} />
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ErrorBoundary>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AnimatedRoutes />
          </BrowserRouter>
        </ErrorBoundary>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
