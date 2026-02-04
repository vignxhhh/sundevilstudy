import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Course, Topic } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Network, 
  Zap, 
  CheckCircle, 
  Circle,
  ChevronRight,
  BookOpen,
  Play,
  Layers
} from 'lucide-react';

interface ConceptGenomeProps {
  course: Course;
  completedTopics?: Set<string>;
  onTopicSelect?: (topicId: string) => void;
}

interface ConceptNode {
  id: string;
  title: string;
  number: string;
  chapterId: string;
  chapterTitle: string;
  prerequisites: string[];
  mastery: 'not-started' | 'in-progress' | 'mastered';
  lessonCount: number;
}

const ConceptGenome = ({ course, completedTopics = new Set(), onTopicSelect }: ConceptGenomeProps) => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'graph' | 'list'>('graph');

  // Build concept nodes from course structure
  const conceptNodes = useMemo(() => {
    const nodes: ConceptNode[] = [];
    let prevTopicId: string | null = null;

    course.chapters.forEach((chapter) => {
      chapter.topics.forEach((topic) => {
        const mastery = completedTopics.has(topic.id) 
          ? 'mastered' 
          : (prevTopicId && completedTopics.has(prevTopicId)) 
            ? 'in-progress' 
            : 'not-started';

        nodes.push({
          id: topic.id,
          title: topic.title,
          number: topic.number,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          prerequisites: prevTopicId ? [prevTopicId] : [],
          mastery,
          lessonCount: topic.lessons.length
        });

        prevTopicId = topic.id;
      });
    });

    return nodes;
  }, [course, completedTopics]);

  // Group by chapter for visualization
  const chapterGroups = useMemo(() => {
    const groups: Map<string, ConceptNode[]> = new Map();
    conceptNodes.forEach(node => {
      const existing = groups.get(node.chapterId) || [];
      existing.push(node);
      groups.set(node.chapterId, existing);
    });
    return groups;
  }, [conceptNodes]);

  const getMasteryColor = (mastery: ConceptNode['mastery']) => {
    switch (mastery) {
      case 'mastered': return 'bg-emerald-500 border-emerald-400 text-white';
      case 'in-progress': return 'bg-amber-500 border-amber-400 text-white';
      default: return 'bg-muted border-border text-muted-foreground';
    }
  };

  const getMasteryIcon = (mastery: ConceptNode['mastery']) => {
    switch (mastery) {
      case 'mastered': return <CheckCircle className="h-4 w-4" />;
      case 'in-progress': return <Zap className="h-4 w-4" />;
      default: return <Circle className="h-4 w-4" />;
    }
  };

  const selectedNodeData = conceptNodes.find(n => n.id === selectedNode);

  return (
    <div className="bg-card rounded-xl border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Network className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Concept Genome</h3>
            <p className="text-sm text-muted-foreground">Visual map of topics & prerequisites</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={viewMode === 'graph' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setViewMode('graph')}
          >
            <Network className="h-4 w-4 mr-1" />
            Graph
          </Button>
          <Button 
            variant={viewMode === 'list' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <Layers className="h-4 w-4 mr-1" />
            List
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="text-muted-foreground">Mastered</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500" />
          <span className="text-muted-foreground">In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-muted border border-border" />
          <span className="text-muted-foreground">Not Started</span>
        </div>
      </div>

      {viewMode === 'graph' ? (
        <div className="space-y-8">
          {Array.from(chapterGroups.entries()).map(([chapterId, nodes]) => (
            <div key={chapterId} className="relative">
              <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                {nodes[0].chapterTitle}
              </h4>
              
              <div className="flex flex-wrap gap-3 relative">
                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                  {nodes.slice(1).map((node, i) => {
                    const prevNode = nodes[i];
                    return (
                      <line
                        key={`line-${node.id}`}
                        x1={`${(i * 120) + 60}px`}
                        y1="24px"
                        x2={`${((i + 1) * 120) + 60}px`}
                        y2="24px"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-border"
                        strokeDasharray={node.mastery === 'not-started' ? "4,4" : "0"}
                      />
                    );
                  })}
                </svg>

                {nodes.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => {
                      setSelectedNode(node.id === selectedNode ? null : node.id);
                    }}
                    className={cn(
                      "relative z-10 flex flex-col items-center p-3 rounded-xl border-2 transition-all min-w-[100px]",
                      getMasteryColor(node.mastery),
                      selectedNode === node.id && "ring-2 ring-primary ring-offset-2 ring-offset-background",
                      "hover:scale-105"
                    )}
                  >
                    <div className="mb-1">
                      {getMasteryIcon(node.mastery)}
                    </div>
                    <span className="font-mono text-xs mb-1">{node.number}</span>
                    <span className="text-xs text-center line-clamp-2 font-medium">
                      {node.title}
                    </span>
                    <Badge variant="outline" className="mt-2 text-[10px]">
                      {node.lessonCount} lessons
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {conceptNodes.map((node) => (
            <button
              key={node.id}
              onClick={() => {
                setSelectedNode(node.id === selectedNode ? null : node.id);
              }}
              className={cn(
                "w-full flex items-center justify-between p-3 rounded-lg border transition-all",
                selectedNode === node.id 
                  ? "border-primary bg-primary/5" 
                  : "border-border hover:border-primary/50"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center",
                  getMasteryColor(node.mastery)
                )}>
                  {getMasteryIcon(node.mastery)}
                </div>
                <div className="text-left">
                  <div className="font-medium">{node.number} {node.title}</div>
                  <div className="text-sm text-muted-foreground">{node.chapterTitle}</div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      )}

      {/* Selected node details */}
      {selectedNodeData && (
        <div className="mt-6 p-4 bg-muted/50 rounded-lg border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-semibold">{selectedNodeData.number} {selectedNodeData.title}</h4>
              <p className="text-sm text-muted-foreground">{selectedNodeData.lessonCount} lessons available</p>
            </div>
            <Badge className={getMasteryColor(selectedNodeData.mastery)}>
              {selectedNodeData.mastery.replace('-', ' ')}
            </Badge>
          </div>
          
          {selectedNodeData.prerequisites.length > 0 && (
            <div className="mb-4">
              <span className="text-sm text-muted-foreground">Prerequisites: </span>
              {selectedNodeData.prerequisites.map(prereqId => {
                const prereq = conceptNodes.find(n => n.id === prereqId);
                return prereq ? (
                  <Badge key={prereqId} variant="outline" className="ml-1">
                    {prereq.number} {prereq.title}
                  </Badge>
                ) : null;
              })}
            </div>
          )}

          <Button 
            className="w-full"
            onClick={() => onTopicSelect?.(selectedNodeData.id)}
          >
            <Play className="h-4 w-4 mr-2" />
            Start Learning
          </Button>
        </div>
      )}
    </div>
  );
};

export default ConceptGenome;
