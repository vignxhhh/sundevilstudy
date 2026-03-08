import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { courses } from '@/data/courses';
import Header from '@/components/layout/Header';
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
import KnowledgeGarden from '@/components/KnowledgeGarden';

const Index = () => {
  const [subjectPickerOpen, setSubjectPickerOpen] = useState(false);

  const handleStartLearning = () => {
    setSubjectPickerOpen(true);
  };

  const scrollToSubjects = () => {
    document.getElementById('subjects-section')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const totalLessons = useMemo(() => courses.reduce((acc, course) => 
    acc + course.chapters.reduce((a, ch) => 
      a + ch.topics.reduce((t, topic) => t + topic.lessons.length, 0), 0), 0), []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background transition-theme"
    >
      <WelcomeModal />
      <SubjectPickerDialog open={subjectPickerOpen} onOpenChange={setSubjectPickerOpen} />
      
      <Header />
      
      <main>
        <HeroSection 
          onStartLearning={handleStartLearning}
          onExploreCourses={scrollToSubjects}
          totalLessons={totalLessons}
        />
        
        <section className="py-4">
          <div className="container mx-auto px-4">
            <StudyStreakBanner className="max-w-4xl mx-auto" />
          </div>
        </section>
        
        <section className="py-4">
          <div className="container mx-auto px-4">
            <ContinueStudying className="max-w-4xl mx-auto" />
          </div>
        </section>

        <section className="py-4">
          <div className="container mx-auto px-4 max-w-4xl">
            <KnowledgeGarden />
          </div>
        </section>

        <OnboardingSection />
        <SubjectsSection />
        <PopularCoursesSection />
        <FeaturesSection />
        <StudyModesSection />
        <CTASection onStartLearning={handleStartLearning} />
      </main>

      <Footer />
      <BackToTop />
      <AttentionMonitor />
    </motion.div>
  );
};

export default Index;
