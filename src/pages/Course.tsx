import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { courses } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { ArrowLeft, Volume2, VolumeX, BookOpen, Lightbulb, Pause, Play } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useToast } from '@/hooks/use-toast';

const Course = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courses.find(c => c.id === courseId);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState([0.8]);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!course) {
    return <div className="min-h-screen flex items-center justify-center">Course not found</div>;
  }

  const stripMarkdown = (text: string): string => {
    return text
      .replace(/#{1,6}\s/g, '') // Remove headers
      .replace(/\*\*/g, '') // Remove bold
      .replace(/\*/g, '') // Remove italic
      .replace(/`/g, '') // Remove code backticks
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Remove links but keep text
      .replace(/^[-*]\s/gm, '') // Remove list markers
      .replace(/^\d+\.\s/gm, '') // Remove numbered lists
      .replace(/\n{3,}/g, '\n\n'); // Normalize line breaks
  };

  const getMaleVoice = (): SpeechSynthesisVoice | null => {
    const voices = window.speechSynthesis.getVoices();
    const maleVoices = voices.filter(voice => 
      voice.name.includes('Male') || 
      voice.name.includes('David') || 
      voice.name.includes('Mark') ||
      voice.name.includes('Google US English') ||
      voice.lang.startsWith('en')
    );
    return maleVoices[0] || voices[0] || null;
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking && !isPaused) {
        window.speechSynthesis.pause();
        setIsPaused(true);
        return;
      }

      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
        return;
      }

      const cleanedText = stripMarkdown(text);
      const utterance = new SpeechSynthesisUtterance(cleanedText);
      
      const voice = getMaleVoice();
      if (voice) {
        utterance.voice = voice;
      }
      
      utterance.rate = 0.85;
      utterance.pitch = 0.9;
      utterance.volume = volume[0];

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setCurrentUtterance(null);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setCurrentUtterance(null);
        toast({
          title: "Error",
          description: "Failed to play voice lecture",
          variant: "destructive"
        });
      };

      setCurrentUtterance(utterance);
      window.speechSynthesis.speak(utterance);
    } else {
      toast({
        title: "Not supported",
        description: "Voice lectures are not supported in your browser",
        variant: "destructive"
      });
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      setCurrentUtterance(null);
    }
  };

  const handleVolumeChange = (newVolume: number[]) => {
    setVolume(newVolume);
    if (currentUtterance) {
      currentUtterance.volume = newVolume[0];
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link to={`/subject/${course.subject}`}>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to {course.subject}
          </Button>
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{course.title}</h1>
          <p className="text-muted-foreground text-lg font-mono">{course.code}</p>
          <p className="text-muted-foreground mt-2">{course.description}</p>
        </div>

        <Tabs defaultValue="notes" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
            <TabsTrigger value="notes" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Notes
            </TabsTrigger>
            <TabsTrigger value="examples" className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Examples
            </TabsTrigger>
          </TabsList>

          <TabsContent value="notes" className="mt-6">
            <Card>
              <CardHeader className="space-y-4">
                <div className="flex flex-row items-center justify-between">
                  <CardTitle>Course Notes</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => speakText(course.notes)}
                      variant={isSpeaking && !isPaused ? "secondary" : "default"}
                      size="sm"
                      disabled={isSpeaking && !isPaused}
                    >
                      {isSpeaking && !isPaused ? (
                        <>
                          <Pause className="mr-2 h-4 w-4" />
                          Pause
                        </>
                      ) : isPaused ? (
                        <>
                          <Play className="mr-2 h-4 w-4" />
                          Resume
                        </>
                      ) : (
                        <>
                          <Volume2 className="mr-2 h-4 w-4" />
                          Voice Lecture
                        </>
                      )}
                    </Button>
                    {isSpeaking && (
                      <Button
                        onClick={stopSpeaking}
                        variant="destructive"
                        size="sm"
                      >
                        <VolumeX className="mr-2 h-4 w-4" />
                        Stop
                      </Button>
                    )}
                  </div>
                </div>
                {isSpeaking && (
                  <div className="flex items-center gap-3 pt-2">
                    <Volume2 className="h-4 w-4 text-muted-foreground" />
                    <Slider
                      value={volume}
                      onValueChange={handleVolumeChange}
                      max={1}
                      step={0.1}
                      className="w-32"
                    />
                    <span className="text-sm text-muted-foreground min-w-[3rem]">
                      {Math.round(volume[0] * 100)}%
                    </span>
                  </div>
                )}
              </CardHeader>
              <CardContent>
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <ReactMarkdown>{course.notes}</ReactMarkdown>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="examples" className="mt-6">
            <div className="grid gap-6">
              {course.examples.map((example) => (
                <Card key={example.id}>
                  <CardHeader className="space-y-4">
                    <div className="flex flex-row items-center justify-between">
                      <CardTitle className="text-xl">{example.title}</CardTitle>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => speakText(example.content)}
                          variant={isSpeaking && !isPaused ? "secondary" : "default"}
                          size="sm"
                          disabled={isSpeaking && !isPaused}
                        >
                          {isSpeaking && !isPaused ? (
                            <>
                              <Pause className="mr-2 h-4 w-4" />
                              Pause
                            </>
                          ) : isPaused ? (
                            <>
                              <Play className="mr-2 h-4 w-4" />
                              Resume
                            </>
                          ) : (
                            <>
                              <Volume2 className="mr-2 h-4 w-4" />
                              Listen
                            </>
                          )}
                        </Button>
                        {isSpeaking && (
                          <Button
                            onClick={stopSpeaking}
                            variant="destructive"
                            size="sm"
                          >
                            <VolumeX className="mr-2 h-4 w-4" />
                            Stop
                          </Button>
                        )}
                      </div>
                    </div>
                    {isSpeaking && (
                      <div className="flex items-center gap-3">
                        <Volume2 className="h-4 w-4 text-muted-foreground" />
                        <Slider
                          value={volume}
                          onValueChange={handleVolumeChange}
                          max={1}
                          step={0.1}
                          className="w-32"
                        />
                        <span className="text-sm text-muted-foreground min-w-[3rem]">
                          {Math.round(volume[0] * 100)}%
                        </span>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    <pre className="whitespace-pre-wrap font-mono text-sm bg-muted p-4 rounded-lg">
                      {example.content}
                    </pre>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Course;
