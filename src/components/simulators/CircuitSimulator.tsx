import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Zap, Plus, Minus, RotateCcw, Play, Pause, Lightbulb, Battery, CircuitBoard } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Component {
  id: string;
  type: 'resistor' | 'capacitor' | 'inductor' | 'voltage_source' | 'led';
  value: number;
  unit: string;
  x: number;
  y: number;
}

const CircuitSimulator = () => {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(1000);
  const [isRunning, setIsRunning] = useState(true);
  const [showLabels, setShowLabels] = useState(true);

  // Calculate circuit values
  const current = voltage / resistance; // Ohm's Law: I = V/R
  const power = voltage * current; // P = VI
  const currentMa = current * 1000;

  // LED brightness based on current
  const ledBrightness = Math.min(currentMa / 20, 1); // Typical LED at 20mA

  const resetCircuit = () => {
    setVoltage(12);
    setResistance(1000);
    setIsRunning(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <CircuitBoard className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Circuit Simulator</h3>
            <p className="text-sm text-muted-foreground">Ohm's Law Demonstration</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowLabels(!showLabels)}>
            {showLabels ? 'Hide' : 'Show'} Labels
          </Button>
          <Button variant="outline" size="sm" onClick={resetCircuit}>
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Circuit Visualization */}
      <Card className="p-6 bg-gradient-to-br from-card to-muted/30">
        <div className="relative h-64 flex items-center justify-center">
          {/* Circuit SVG */}
          <svg viewBox="0 0 400 200" className="w-full max-w-md">
            {/* Wires */}
            <motion.path
              d="M 50 100 L 50 50 L 350 50 L 350 100"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              className="text-foreground/60"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />
            <motion.path
              d="M 50 100 L 50 150 L 350 150 L 350 100"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              className="text-foreground/60"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            />

            {/* Battery */}
            <g transform="translate(30, 80)">
              <rect x="0" y="0" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" rx="4" className="text-primary" />
              <line x1="10" y1="12" x2="30" y2="12" stroke="currentColor" strokeWidth="3" className="text-primary" />
              <line x1="15" y1="28" x2="25" y2="28" stroke="currentColor" strokeWidth="2" className="text-primary" />
              <text x="20" y="45" textAnchor="middle" className="fill-foreground text-xs font-medium">
                +
              </text>
            </g>
            {showLabels && (
              <text x="50" y="140" textAnchor="middle" className="fill-primary text-xs font-bold">
                {voltage}V
              </text>
            )}

            {/* Resistor */}
            <g transform="translate(160, 35)">
              <path
                d="M 0 15 L 10 15 L 15 5 L 25 25 L 35 5 L 45 25 L 55 5 L 65 25 L 70 15 L 80 15"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
                className="text-accent"
              />
            </g>
            {showLabels && (
              <text x="200" y="25" textAnchor="middle" className="fill-accent text-xs font-bold">
                {resistance >= 1000 ? `${resistance/1000}kΩ` : `${resistance}Ω`}
              </text>
            )}

            {/* LED */}
            <g transform="translate(330, 80)">
              <motion.circle
                cx="20"
                cy="20"
                r="18"
                fill={`rgba(239, 68, 68, ${isRunning ? ledBrightness : 0})`}
                className="transition-all duration-300"
                animate={{
                  boxShadow: isRunning ? `0 0 ${ledBrightness * 20}px rgba(239, 68, 68, ${ledBrightness})` : 'none'
                }}
              />
              <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" fill="none" className="text-destructive" />
              {/* LED symbol */}
              <path d="M 12 14 L 20 22 L 28 14" stroke="currentColor" strokeWidth="2" fill="none" className="text-destructive" />
              <line x1="12" y1="26" x2="28" y2="26" stroke="currentColor" strokeWidth="2" className="text-destructive" />
            </g>

            {/* Current flow animation */}
            {isRunning && (
              <>
                <motion.circle
                  r="4"
                  fill="hsl(var(--primary))"
                  animate={{
                    offsetDistance: ['0%', '100%'],
                  }}
                  transition={{
                    duration: 2 / Math.max(current * 100, 0.1),
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                  style={{
                    offsetPath: 'path("M 50 100 L 50 50 L 350 50 L 350 100 L 350 150 L 50 150 L 50 100")',
                  }}
                />
              </>
            )}
          </svg>

          {/* Glow effect for LED */}
          {isRunning && ledBrightness > 0.3 && (
            <motion.div
              className="absolute right-12 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-destructive/30 blur-xl"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
              style={{ opacity: ledBrightness * 0.5 }}
            />
          )}
        </div>
      </Card>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Battery className="h-4 w-4 text-primary" />
              <span className="font-medium">Voltage Source</span>
            </div>
            <Badge variant="outline">{voltage}V</Badge>
          </div>
          <Slider
            value={[voltage]}
            onValueChange={([v]) => setVoltage(v)}
            min={0}
            max={24}
            step={0.5}
            className="w-full"
          />
          <div className="flex justify-between mt-1 text-xs text-muted-foreground">
            <span>0V</span>
            <span>24V</span>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-accent" />
              <span className="font-medium">Resistance</span>
            </div>
            <Badge variant="outline">{resistance >= 1000 ? `${resistance/1000}kΩ` : `${resistance}Ω`}</Badge>
          </div>
          <Slider
            value={[resistance]}
            onValueChange={([r]) => setResistance(r)}
            min={100}
            max={10000}
            step={100}
            className="w-full"
          />
          <div className="flex justify-between mt-1 text-xs text-muted-foreground">
            <span>100Ω</span>
            <span>10kΩ</span>
          </div>
        </Card>
      </div>

      {/* Calculations Display */}
      <Card className="p-4 bg-gradient-to-r from-primary/5 to-accent/5">
        <h4 className="font-semibold mb-3 flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-primary" />
          Live Calculations (Ohm's Law)
        </h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 rounded-lg bg-background/50">
            <div className="text-2xl font-bold text-primary">{currentMa.toFixed(2)}</div>
            <div className="text-xs text-muted-foreground">Current (mA)</div>
            <div className="text-xs font-mono mt-1 text-muted-foreground">I = V/R</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-background/50">
            <div className="text-2xl font-bold text-accent">{power.toFixed(3)}</div>
            <div className="text-xs text-muted-foreground">Power (W)</div>
            <div className="text-xs font-mono mt-1 text-muted-foreground">P = VI</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-background/50">
            <div className="text-2xl font-bold text-destructive">{Math.round(ledBrightness * 100)}</div>
            <div className="text-xs text-muted-foreground">LED Brightness (%)</div>
            <div className="text-xs font-mono mt-1 text-muted-foreground">@ 20mA max</div>
          </div>
        </div>
      </Card>

      {/* Play/Pause */}
      <div className="flex justify-center">
        <Button
          size="lg"
          variant={isRunning ? 'outline' : 'default'}
          onClick={() => setIsRunning(!isRunning)}
          className="gap-2"
        >
          {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          {isRunning ? 'Pause Simulation' : 'Run Simulation'}
        </Button>
      </div>
    </div>
  );
};

export default CircuitSimulator;
