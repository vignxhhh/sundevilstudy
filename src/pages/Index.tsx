import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { courses } from '@/data/courses';
import AppLayout from '@/components/layout/AppLayout';
import HeroSection from '@/components/home/HeroSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import StudyModesSection from '@/components/home/StudyModesSection';
import SubjectsSection from '@/components/home/SubjectsSection';
import OnboardingSection from '@/components/home/OnboardingSection';
import PopularCoursesSection from '@/components/home/PopularCoursesSection';
import CTASection from '@/components/home/CTASection';
import Footer from '@/components/home/Footer';
import StudyStreakBanner from '@/components/StudyStreakBanner';
import SubjectPickerDialog from '@/components/SubjectPickerDialog';
import ContinueStudying from '@/components/ContinueStudying';
import BackToTop from '@/components/BackToTop';
import WelcomeModal from '@/components/WelcomeModal';
import AttentionMonitor from '@/components/AttentionMonitor';
import DailyChallenge from '@/components/DailyChallenge';
import SEO from '@/components/SEO';
import IntroSplash from '@/components/IntroSplash';
import LiveTipsTicker from '@/components/LiveTipsTicker';
import OnboardingFlow from '@/components/OnboardingFlow';

const Index = () => {
  const [subjectPickerOpen, setSubjectPickerOpen] = useState(false);
  const navigate = useNavigate();

  const handleStartLearning = () => {
    setSubjectPickerOpen(true);
  };

  const scrollToSubjects = () => {
    document.getElementById('subjects-section')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const handlePracticeQuiz = () => {
    navigate('/practice-tests/mat-265');
  };

  const totalLessons = useMemo(() => courses.reduce((acc, course) => 
    acc + course.chapters.reduce((a, ch) => 
      a + ch.topics.reduce((t, topic) => t + topic.lessons.length, 0), 0), 0), []);

  return (
    <AppLayout>
      <SEO
        title="ASU Engineering Study Notes & Practice Tests"
        description="Free study notes, flashcards, practice tests, and interactive simulators for ASU engineering and STEM students. Calculus, Physics, Chemistry, CSE and more."
        path="/"
      />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-background"
      >
        <IntroSplash />
        <WelcomeModal />
        <OnboardingFlow />
        <SubjectPickerDialog open={subjectPickerOpen} onOpenChange={setSubjectPickerOpen} />
        
        <HeroSection 
          onStartLearning={handleStartLearning}
          onExploreCourses={scrollToSubjects}
          onPracticeQuiz={handlePracticeQuiz}
          totalLessons={totalLessons}
        />
        
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 max-w-4xl flex flex-col gap-4">
            <LiveTipsTicker />
            <StudyStreakBanner />
            <ContinueStudying />
            <DailyChallenge />
          </div>
        </section>

        <OnboardingSection />
        <SubjectsSection />
        <PopularCoursesSection />
        <FeaturesSection />
        <StudyModesSection />
        <CTASection onStartLearning={handleStartLearning} />

        <Footer />
        <BackToTop />
        <AttentionMonitor />
      </motion.div>
    </AppLayout>
  );
};

export default Index;
