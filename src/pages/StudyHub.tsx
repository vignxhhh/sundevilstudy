import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import AppLayout from '@/components/layout/AppLayout';
import SimulatorHub from '@/components/simulators/SimulatorHub';
import GamificationDashboard from '@/components/GamificationDashboard';
import PersonalizedLearningPaths from '@/components/PersonalizedLearningPaths';
import MistakeLibrary from '@/components/MistakeLibrary';
import ConceptContrast from '@/components/ConceptContrast';
import BookmarksPanel from '@/components/BookmarksPanel';
import DeepWorkSanctuary from '@/components/DeepWorkSanctuary';
import StudySprint from '@/components/StudySprint';
import FormulaDeconstructor from '@/components/FormulaDeconstructor';
import ChronotypeOptimizer from '@/components/ChronotypeOptimizer';
import StruggleNormalizer from '@/components/StruggleNormalizer';
import { 
  BookOpen, Route, Trophy, Cpu, GraduationCap, 
  ChevronRight, Zap, Target, AlertTriangle, GitCompare, Bookmark, Shield
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import SEO from '@/components/SEO';
import KnowledgeGarden from '@/components/KnowledgeGarden';
import AchievementBadges from '@/components/AchievementBadges';

const StudyHub = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [deepWorkActive, setDeepWorkActive] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Trophy, description: 'Track your progress' },
    { id: 'paths', label: 'Learning Paths', icon: Route, description: 'Guided course sequences' },
    { id: 'simulators', label: 'Simulators', icon: Cpu, description: 'Interactive tools' },
    { id: 'mistakes', label: 'Mistakes', icon: AlertTriangle, description: 'Common errors' },
    { id: 'compare', label: 'Compare', icon: GitCompare, description: 'Concept contrast' },
    { id: 'bookmarks', label: 'Saved', icon: Bookmark, description: 'Your bookmarks' },
  ];

  return (
    <AppLayout>
      <SEO
        title="Study Hub — Dashboard, Learning Paths & Simulators"
        description="Personalized ASU study dashboard with guided learning paths, interactive simulators, mistake library, and gamified progress tracking."
        path="/study-hub"
      />
      <div className="bg-background">
      
      {/* Deep Work Sanctuary overlay */}
      <AnimatePresence>
        {deepWorkActive && (
          <DeepWorkSanctuary onClose={() => setDeepWorkActive(false)} />
        )}
      </AnimatePresence>

      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Study Hub' }]} className="mb-4" />
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold">Study Hub</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Your personalized learning center with progress tracking, interactive simulators, and guided learning paths
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          <Link to="/">
            <Card className="p-4 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group h-full">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Browse Courses</h3>
                  <p className="text-sm text-muted-foreground">Explore all subjects</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </Card>
          </Link>
          
          <Card 
            className="p-4 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group"
            onClick={() => navigate('/course/calc1')}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">Quick Study</h3>
                <p className="text-sm text-muted-foreground">Resume where you left off</p>
              </div>
              <ChevronRight className="h-5 w-5 text-primary" />
            </div>
          </Card>
          
          <Card 
            className="p-4 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group"
            onClick={() => setDeepWorkActive(true)}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">Deep Work</h3>
                <p className="text-sm text-muted-foreground">Distraction-free mode</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </Card>

          <Link to="/practice-tests/mat-265">
          <Card className="p-4 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group h-full">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <Target className="h-6 w-6 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">Practice Tests</h3>
                <p className="text-sm text-muted-foreground">Test your knowledge</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
            </div>
          </Card>
          </Link>
        </motion.div>

        {/* Sidebar tools row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <StudySprint />
          <FormulaDeconstructor />
          <div className="space-y-4">
            <ChronotypeOptimizer />
            <StruggleNormalizer />
          </div>
        </motion.div>

        {/* Knowledge Garden & Achievements (moved from home) */}
        <section aria-label="Your growth" className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          <KnowledgeGarden />
          <AchievementBadges />
        </section>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="overflow-x-auto -mx-4 px-4">
            <TabsList className="inline-flex w-auto min-w-full md:grid md:w-full md:grid-cols-6 h-auto p-1">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="flex flex-col sm:flex-row items-center gap-2 py-3 px-4 whitespace-nowrap data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <tab.icon className="h-4 w-4" />
                  <span className="text-xs sm:text-sm">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <TabsContent value="dashboard" className="mt-0">
                <GamificationDashboard />
              </TabsContent>

              <TabsContent value="paths" className="mt-0">
                <PersonalizedLearningPaths />
              </TabsContent>

              <TabsContent value="simulators" className="mt-0">
                <SimulatorHub />
              </TabsContent>

              <TabsContent value="mistakes" className="mt-0">
                <MistakeLibrary />
              </TabsContent>

              <TabsContent value="compare" className="mt-0">
                <ConceptContrast />
              </TabsContent>

              <TabsContent value="bookmarks" className="mt-0">
                <BookmarksPanel />
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </main>
      </div>
    </AppLayout>
  );
};

export default StudyHub;