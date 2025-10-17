import { Link } from 'react-router-dom';
import { subjects } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import heroImage from '@/assets/hero-education.jpg';
import { GraduationCap } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/90" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6 flex justify-center">
            <GraduationCap className="h-20 w-20 text-primary-foreground" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            ASU Engineering Notes
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
            Your comprehensive resource for Math, Physics, and Chemistry courses
          </p>
          <p className="text-lg text-primary-foreground/80">
            Access detailed notes, examples, and voice lectures for all your engineering classes
          </p>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Subject</h2>
          <p className="text-muted-foreground text-lg">
            Select a subject to explore available courses and study materials
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {subjects.map((subject) => (
            <Link key={subject.id} to={`/subject/${subject.id}`}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer bg-gradient-to-br from-card to-muted/30 border-2">
                <CardHeader className="text-center pb-4">
                  <div className="text-6xl mb-4">{subject.icon}</div>
                  <CardTitle className="text-2xl">{subject.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-base mb-6">
                    {subject.description}
                  </CardDescription>
                  <Button variant="hero" className="w-full">
                    Explore Courses
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-semibold mb-2">Comprehensive Notes</h3>
              <p className="text-muted-foreground">
                Detailed course notes covering all major topics and concepts
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-semibold mb-2">Worked Examples</h3>
              <p className="text-muted-foreground">
                Step-by-step solutions to help you understand complex problems
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎧</div>
              <h3 className="text-xl font-semibold mb-2">Voice Lectures</h3>
              <p className="text-muted-foreground">
                Listen to your notes and examples for better retention
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
