import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LineChart, RotateCcw, Plus, Minus, ZoomIn, ZoomOut } from 'lucide-react';
import { cn } from '@/lib/utils';

type FunctionType = 'linear' | 'quadratic' | 'sine' | 'cosine' | 'exponential' | 'logarithmic';

interface FunctionParams {
  a: number;
  b: number;
  c: number;
  d: number;
}

const MathGrapher = () => {
  const [funcType, setFuncType] = useState<FunctionType>('quadratic');
  const [params, setParams] = useState<FunctionParams>({ a: 1, b: 0, c: 0, d: 0 });
  const [zoom, setZoom] = useState(1);
  const [showGrid, setShowGrid] = useState(true);
  const [showDerivative, setShowDerivative] = useState(false);

  const functionDefinitions: Record<FunctionType, { 
    fn: (x: number, p: FunctionParams) => number;
    derivative: (x: number, p: FunctionParams) => number;
    label: string;
    formula: string;
  }> = {
    linear: {
      fn: (x, p) => p.a * x + p.b,
      derivative: (x, p) => p.a,
      label: 'Linear',
      formula: 'f(x) = ax + b'
    },
    quadratic: {
      fn: (x, p) => p.a * x * x + p.b * x + p.c,
      derivative: (x, p) => 2 * p.a * x + p.b,
      label: 'Quadratic',
      formula: 'f(x) = ax² + bx + c'
    },
    sine: {
      fn: (x, p) => p.a * Math.sin(p.b * x + p.c) + p.d,
      derivative: (x, p) => p.a * p.b * Math.cos(p.b * x + p.c),
      label: 'Sine',
      formula: 'f(x) = a·sin(bx + c) + d'
    },
    cosine: {
      fn: (x, p) => p.a * Math.cos(p.b * x + p.c) + p.d,
      derivative: (x, p) => -p.a * p.b * Math.sin(p.b * x + p.c),
      label: 'Cosine',
      formula: 'f(x) = a·cos(bx + c) + d'
    },
    exponential: {
      fn: (x, p) => p.a * Math.exp(p.b * x) + p.c,
      derivative: (x, p) => p.a * p.b * Math.exp(p.b * x),
      label: 'Exponential',
      formula: 'f(x) = a·e^(bx) + c'
    },
    logarithmic: {
      fn: (x, p) => p.a * Math.log(Math.max(0.01, p.b * x + p.c)) + p.d,
      derivative: (x, p) => (p.a * p.b) / (p.b * x + p.c),
      label: 'Logarithmic',
      formula: 'f(x) = a·ln(bx + c) + d'
    }
  };

  const currentFunc = functionDefinitions[funcType];

  const generatePoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    const derivPoints: { x: number; y: number }[] = [];
    const range = 10 / zoom;
    const step = range / 100;
    
    for (let x = -range; x <= range; x += step) {
      try {
        const y = currentFunc.fn(x, params);
        if (isFinite(y) && Math.abs(y) < 100) {
          points.push({ x, y });
        }
        
        if (showDerivative) {
          const dy = currentFunc.derivative(x, params);
          if (isFinite(dy) && Math.abs(dy) < 100) {
            derivPoints.push({ x, y: dy });
          }
        }
      } catch {}
    }
    
    return { points, derivPoints };
  }, [funcType, params, zoom, showDerivative, currentFunc]);

  const pathToSvg = (points: { x: number; y: number }[], viewRange: number) => {
    if (points.length < 2) return '';
    
    const scale = 150 / viewRange;
    return points.map((p, i) => {
      const sx = 200 + p.x * scale;
      const sy = 150 - p.y * scale;
      return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
    }).join(' ');
  };

  const viewRange = 10 / zoom;

  const resetParams = () => {
    if (funcType === 'linear') setParams({ a: 1, b: 0, c: 0, d: 0 });
    else if (funcType === 'quadratic') setParams({ a: 1, b: 0, c: 0, d: 0 });
    else if (funcType === 'sine' || funcType === 'cosine') setParams({ a: 1, b: 1, c: 0, d: 0 });
    else if (funcType === 'exponential') setParams({ a: 1, b: 0.5, c: 0, d: 0 });
    else if (funcType === 'logarithmic') setParams({ a: 1, b: 1, c: 1, d: 0 });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
            <LineChart className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Function Grapher</h3>
            <p className="text-sm text-muted-foreground">{currentFunc.formula}</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Select value={funcType} onValueChange={(v) => { setFuncType(v as FunctionType); resetParams(); }}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(functionDefinitions).map(([key, def]) => (
                <SelectItem key={key} value={key}>{def.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon" onClick={resetParams}>
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Graph */}
      <Card className="p-4 bg-gradient-to-br from-card to-muted/20">
        <svg viewBox="0 0 400 300" className="w-full aspect-[4/3]">
          {/* Grid */}
          {showGrid && (
            <g className="text-muted-foreground/20">
              {Array.from({ length: 21 }, (_, i) => {
                const pos = (i - 10) * 15 + 200;
                return (
                  <g key={i}>
                    <line x1={pos} y1="0" x2={pos} y2="300" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="0" y1={pos - 50} x2="400" y2={pos - 50} stroke="currentColor" strokeWidth="0.5" />
                  </g>
                );
              })}
            </g>
          )}
          
          {/* Axes */}
          <line x1="0" y1="150" x2="400" y2="150" stroke="currentColor" strokeWidth="2" className="text-foreground/40" />
          <line x1="200" y1="0" x2="200" y2="300" stroke="currentColor" strokeWidth="2" className="text-foreground/40" />
          
          {/* Axis labels */}
          <text x="390" y="145" className="fill-muted-foreground text-xs">x</text>
          <text x="205" y="15" className="fill-muted-foreground text-xs">y</text>
          
          {/* Axis tick marks */}
          {[-2, -1, 1, 2].map(n => {
            const scale = 150 / viewRange;
            return (
              <g key={n}>
                <line x1={200 + n * (viewRange/2) * scale} y1="147" x2={200 + n * (viewRange/2) * scale} y2="153" stroke="currentColor" strokeWidth="1" className="text-foreground/60" />
                <text x={200 + n * (viewRange/2) * scale} y="165" textAnchor="middle" className="fill-muted-foreground text-[10px]">
                  {(n * viewRange / 2).toFixed(1)}
                </text>
              </g>
            );
          })}
          
          {/* Derivative curve */}
          {showDerivative && generatePoints.derivPoints.length > 1 && (
            <motion.path
              d={pathToSvg(generatePoints.derivPoints, viewRange)}
              stroke="hsl(var(--warning))"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
            />
          )}
          
          {/* Main curve */}
          {generatePoints.points.length > 1 && (
            <motion.path
              d={pathToSvg(generatePoints.points, viewRange)}
              stroke="hsl(var(--primary))"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8 }}
            />
          )}
        </svg>
        
        {/* Legend */}
        <div className="flex justify-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-0.5 bg-primary rounded" />
            <span>f(x)</span>
          </div>
          {showDerivative && (
            <div className="flex items-center gap-2">
              <div className="w-6 h-0.5 bg-warning rounded border-dashed" style={{ borderStyle: 'dashed' }} />
              <span>f'(x)</span>
            </div>
          )}
        </div>
      </Card>

      {/* Controls */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-sm">a</span>
            <Badge variant="outline">{params.a.toFixed(2)}</Badge>
          </div>
          <Slider
            value={[params.a]}
            onValueChange={([v]) => setParams(p => ({ ...p, a: v }))}
            min={-5}
            max={5}
            step={0.1}
          />
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-sm">b</span>
            <Badge variant="outline">{params.b.toFixed(2)}</Badge>
          </div>
          <Slider
            value={[params.b]}
            onValueChange={([v]) => setParams(p => ({ ...p, b: v }))}
            min={-5}
            max={5}
            step={0.1}
          />
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-sm">c</span>
            <Badge variant="outline">{params.c.toFixed(2)}</Badge>
          </div>
          <Slider
            value={[params.c]}
            onValueChange={([v]) => setParams(p => ({ ...p, c: v }))}
            min={-5}
            max={5}
            step={0.1}
          />
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-sm">d</span>
            <Badge variant="outline">{params.d.toFixed(2)}</Badge>
          </div>
          <Slider
            value={[params.d]}
            onValueChange={([v]) => setParams(p => ({ ...p, d: v }))}
            min={-5}
            max={5}
            step={0.1}
          />
        </Card>
      </div>

      {/* View Controls */}
      <div className="flex justify-center gap-3 flex-wrap">
        <Button variant="outline" size="sm" onClick={() => setZoom(z => Math.min(4, z * 1.5))}>
          <ZoomIn className="h-4 w-4 mr-2" />
          Zoom In
        </Button>
        <Button variant="outline" size="sm" onClick={() => setZoom(z => Math.max(0.25, z / 1.5))}>
          <ZoomOut className="h-4 w-4 mr-2" />
          Zoom Out
        </Button>
        <Button variant="outline" size="sm" onClick={() => setShowGrid(!showGrid)}>
          {showGrid ? 'Hide' : 'Show'} Grid
        </Button>
        <Button 
          variant={showDerivative ? 'default' : 'outline'} 
          size="sm" 
          onClick={() => setShowDerivative(!showDerivative)}
        >
          {showDerivative ? 'Hide' : 'Show'} Derivative
        </Button>
      </div>
    </div>
  );
};

export default MathGrapher;
