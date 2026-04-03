import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { ErrorBoundary } from "./components/ErrorBoundary";
import Index from "./pages/Index";
import Subject from "./pages/Subject";
import Course from "./pages/Course";
import StudyMode from "./pages/StudyMode";
import StudyHub from "./pages/StudyHub";
import PracticeTests from "./pages/PracticeTests";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ErrorBoundary>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/subject/:subjectId" element={<Subject />} />
              <Route path="/course/:courseId" element={<Course />} />
              <Route path="/study/:subjectId/:mode" element={<StudyMode />} />
              <Route path="/study-hub" element={<StudyHub />} />
              <Route path="/practice-tests/:courseId" element={<PracticeTests />} />
              <Route path="/practice-tests/:courseId/:testId" element={<PracticeTests />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ErrorBoundary>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
