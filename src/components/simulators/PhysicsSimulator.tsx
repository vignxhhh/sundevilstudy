import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Play, Pause, RotateCcw, ArrowDown, ArrowRight, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

const PhysicsSimulator = () => {
  const [mode, setMode] = useState<'projectile' | 'fbd'>('projectile');
  
  return (
    <Tabs value={mode} onValueChange={(v) => setMode(v as typeof mode)} className="space-y-6">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="projectile">Projectile Motion</TabsTrigger>
        <TabsTrigger value="fbd">Free Body Diagram</TabsTrigger>
      </TabsList>
      
      <TabsContent value="projectile">
        <ProjectileSimulator />
      </TabsContent>
      
      <TabsContent value="fbd">
        <FBDSimulator />
      </TabsContent>
    </Tabs>
  );
};

const ProjectileSimulator = () => {
  const [velocity, setVelocity] = useState(20);
  const [angle, setAngle] = useState(45);
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [trail, setTrail] = useState<{x: number; y: number}[]>([]);
  const animationRef = useRef<number>();
  
  const g = 9.81;
  const radAngle = (angle * Math.PI) / 180;
  const vx = velocity * Math.cos(radAngle);
  const vy = velocity * Math.sin(radAngle);
  
  // Calculate flight parameters
  const maxHeight = (vy * vy) / (2 * g);
  const flightTime = (2 * vy) / g;
  const range = vx * flightTime;
  
  // Current position
  const x = vx * time;
  const y = vy * time - 0.5 * g * time * time;
  
  useEffect(() => {
    if (isRunning && y >= 0) {
      animationRef.current = requestAnimationFrame(() => {
        setTime(t => t + 0.02);
        setTrail(prev => [...prev, { x: x / range * 100, y: Math.max(0, y / maxHeight * 100) }]);
      });
    } else if (y < 0) {
      setIsRunning(false);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, time, y, x, range, maxHeight]);
  
  const reset = () => {
    setTime(0);
    setTrail([]);
    setIsRunning(false);
  };
  
  const start = () => {
    reset();
    setTimeout(() => setIsRunning(true), 50);
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-b from-sky-100 to-green-100 dark:from-sky-900/20 dark:to-green-900/20 relative overflow-hidden h-64">
        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-green-600/30 to-transparent" />
        
        {/* Trail */}
        <svg className="absolute inset-0 w-full h-full" style={{ transform: 'scaleY(-1)' }}>
          {trail.length > 1 && (
            <path
              d={`M ${trail.map(p => `${p.x * 3.5 + 20} ${p.y * 1.8 + 32}`).join(' L ')}`}
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              fill="none"
              strokeDasharray="4 2"
              opacity="0.5"
            />
          )}
        </svg>
        
        {/* Projectile */}
        <motion.div
          className="absolute w-6 h-6 -ml-3 -mb-3"
          style={{
            left: `${Math.min(95, x / range * 100 * 0.9 + 5)}%`,
            bottom: `${Math.max(8, Math.min(90, y / maxHeight * 80 + 8))}%`,
          }}
        >
          <div className="w-full h-full rounded-full bg-primary shadow-lg flex items-center justify-center">
            <Circle className="h-3 w-3 text-primary-foreground fill-current" />
          </div>
        </motion.div>
        
        {/* Launcher */}
        <div className="absolute left-4 bottom-8">
          <div 
            className="w-16 h-3 bg-foreground/60 rounded origin-left"
            style={{ transform: `rotate(-${angle}deg)` }}
          />
        </div>
        
        {/* Info overlay */}
        <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm rounded-lg p-3 text-xs space-y-1">
          <div>Time: <span className="font-mono font-bold">{time.toFixed(2)}s</span></div>
          <div>Position: <span className="font-mono">({x.toFixed(1)}m, {Math.max(0, y).toFixed(1)}m)</span></div>
        </div>
      </Card>
      
      {/* Controls */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium">Initial Velocity</span>
            <Badge variant="outline">{velocity} m/s</Badge>
          </div>
          <Slider
            value={[velocity]}
            onValueChange={([v]) => { setVelocity(v); reset(); }}
            min={5}
            max={50}
            step={1}
          />
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium">Launch Angle</span>
            <Badge variant="outline">{angle}°</Badge>
          </div>
          <Slider
            value={[angle]}
            onValueChange={([a]) => { setAngle(a); reset(); }}
            min={10}
            max={80}
            step={1}
          />
        </Card>
      </div>
      
      {/* Calculated Values */}
      <Card className="p-4 bg-gradient-to-r from-primary/5 to-accent/5">
        <h4 className="font-semibold mb-3">Calculated Values</h4>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-3 rounded-lg bg-background/50">
            <div className="text-xl font-bold text-primary">{maxHeight.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground">Max Height (m)</div>
          </div>
          <div className="p-3 rounded-lg bg-background/50">
            <div className="text-xl font-bold text-accent">{range.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground">Range (m)</div>
          </div>
          <div className="p-3 rounded-lg bg-background/50">
            <div className="text-xl font-bold text-foreground">{flightTime.toFixed(2)}</div>
            <div className="text-xs text-muted-foreground">Flight Time (s)</div>
          </div>
        </div>
      </Card>
      
      {/* Play Controls */}
      <div className="flex justify-center gap-3">
        <Button variant="outline" onClick={reset}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
        <Button onClick={start} disabled={isRunning}>
          <Play className="h-4 w-4 mr-2" />
          Launch
        </Button>
      </div>
    </div>
  );
};

const FBDSimulator = () => {
  const [mass, setMass] = useState(10);
  const [angle, setAngle] = useState(30);
  const [friction, setFriction] = useState(0.3);
  const [showComponents, setShowComponents] = useState(true);
  
  const g = 9.81;
  const radAngle = (angle * Math.PI) / 180;
  
  const weight = mass * g;
  const normal = weight * Math.cos(radAngle);
  const parallel = weight * Math.sin(radAngle);
  const frictionForce = friction * normal;
  const netForce = parallel - frictionForce;
  const acceleration = netForce / mass;
  const isSliding = parallel > frictionForce;

  return (
    <div className="space-y-6">
      <Card className="p-6 relative h-72 overflow-hidden bg-gradient-to-br from-card to-muted/30">
        <svg viewBox="0 0 400 250" className="w-full h-full">
          {/* Incline */}
          <polygon
            points="50,220 350,220 350,80"
            fill="hsl(var(--muted))"
            stroke="hsl(var(--border))"
            strokeWidth="2"
          />
          
          {/* Block */}
          <g transform={`translate(200, 140) rotate(-${angle})`}>
            <rect
              x="-25"
              y="-25"
              width="50"
              height="50"
              fill="hsl(var(--primary))"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              rx="4"
            />
            <text x="0" y="5" textAnchor="middle" className="fill-primary-foreground text-xs font-bold">
              {mass}kg
            </text>
            
            {/* Weight arrow (always down) */}
            <g transform={`rotate(${angle})`}>
              <line x1="0" y1="25" x2="0" y2={25 + weight * 0.8} stroke="hsl(var(--destructive))" strokeWidth="3" />
              <polygon points="-6,{25 + weight * 0.8 - 8} 6,{25 + weight * 0.8 - 8} 0,{25 + weight * 0.8}" fill="hsl(var(--destructive))" />
              <text x="10" y={25 + weight * 0.4} className="fill-destructive text-xs font-bold">W</text>
            </g>
            
            {/* Normal force */}
            <line x1="0" y1="-25" x2="0" y2={-25 - normal * 0.8} stroke="hsl(var(--success))" strokeWidth="3" />
            <polygon points="-6,-{25 + normal * 0.8 - 8} 6,-{25 + normal * 0.8 - 8} 0,-{25 + normal * 0.8}" fill="hsl(var(--success))" />
            
            {showComponents && (
              <>
                {/* Friction force */}
                <line x1="-25" y1="0" x2={-25 - frictionForce * 2} y2="0" stroke="hsl(var(--warning))" strokeWidth="3" />
                
                {/* Parallel component */}
                <line x1="25" y1="0" x2={25 + parallel * 2} y2="0" stroke="hsl(var(--accent))" strokeWidth="3" strokeDasharray="4 2" />
              </>
            )}
          </g>
          
          {/* Angle indicator */}
          <path
            d={`M 350 220 A 30 30 0 0 0 ${350 - 30 * Math.cos(radAngle)} ${220 - 30 * Math.sin(radAngle)}`}
            fill="none"
            stroke="hsl(var(--foreground))"
            strokeWidth="1.5"
          />
          <text x="320" y="210" className="fill-foreground text-xs">{angle}°</text>
        </svg>
        
        {/* Legend */}
        <div className="absolute bottom-4 left-4 flex gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-destructive rounded" />
            <span>Weight</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-success rounded" />
            <span>Normal</span>
          </div>
          {showComponents && (
            <>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-warning rounded" />
                <span>Friction</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-accent rounded" />
                <span>Parallel</span>
              </div>
            </>
          )}
        </div>
      </Card>
      
      {/* Controls */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium text-sm">Mass</span>
            <Badge variant="outline">{mass} kg</Badge>
          </div>
          <Slider value={[mass]} onValueChange={([m]) => setMass(m)} min={1} max={50} step={1} />
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium text-sm">Angle</span>
            <Badge variant="outline">{angle}°</Badge>
          </div>
          <Slider value={[angle]} onValueChange={([a]) => setAngle(a)} min={5} max={60} step={1} />
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium text-sm">Friction (μ)</span>
            <Badge variant="outline">{friction.toFixed(2)}</Badge>
          </div>
          <Slider value={[friction]} onValueChange={([f]) => setFriction(f)} min={0} max={1} step={0.05} />
        </Card>
      </div>
      
      {/* Calculated Forces */}
      <Card className="p-4 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold">Force Analysis</h4>
          <Button variant="ghost" size="sm" onClick={() => setShowComponents(!showComponents)}>
            {showComponents ? 'Hide' : 'Show'} Components
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <div className="p-3 rounded-lg bg-background/50">
            <div className="text-lg font-bold text-destructive">{weight.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground">Weight (N)</div>
          </div>
          <div className="p-3 rounded-lg bg-background/50">
            <div className="text-lg font-bold text-success">{normal.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground">Normal (N)</div>
          </div>
          <div className="p-3 rounded-lg bg-background/50">
            <div className="text-lg font-bold text-warning">{frictionForce.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground">Friction (N)</div>
          </div>
          <div className="p-3 rounded-lg bg-background/50">
            <div className={cn("text-lg font-bold", isSliding ? "text-accent" : "text-muted-foreground")}>
              {acceleration.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">Accel (m/s²)</div>
          </div>
        </div>
        <div className="mt-3 text-center">
          <Badge variant={isSliding ? "default" : "secondary"}>
            {isSliding ? "🔴 Block is sliding!" : "🟢 Block is stationary"}
          </Badge>
        </div>
      </Card>
    </div>
  );
};

export default PhysicsSimulator;
