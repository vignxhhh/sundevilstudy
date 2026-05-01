import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AnimatePresence } from "framer-motion";
import { PageTransition } from "./components/PageTransition";
import { ErrorBoundary } from "./components/ErrorBoundary";
import Index from "./pages/Index";
import Subject from "./pages/Subject";
import Course from "./pages/Course";
import StudyMode from "./pages/StudyMode";
import StudyHub from "./pages/StudyHub";
import PracticeTests from "./pages/PracticeTests";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Index /></PageTransition>} />
        <Route path="/subject/:subjectId" element={<PageTransition><Subject /></PageTransition>} />
        <Route path="/course/:courseId" element={<PageTransition><Course /></PageTransition>} />
        <Route path="/study/:subjectId/:mode" element={<PageTransition><StudyMode /></PageTransition>} />
        <Route path="/study-hub" element={<PageTransition><StudyHub /></PageTransition>} />
        <Route path="/practice-tests/:courseId" element={<PageTransition><PracticeTests /></PageTransition>} />
        <Route path="/practice-tests/:courseId/:testId" element={<PageTransition><PracticeTests /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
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
