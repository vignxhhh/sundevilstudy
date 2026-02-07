import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { CircuitBoard, Atom, LineChart, Waves } from 'lucide-react';
import CircuitSimulator from './CircuitSimulator';
import PhysicsSimulator from './PhysicsSimulator';
import MathGrapher from './MathGrapher';

const SimulatorHub = () => {
  const [activeTab, setActiveTab] = useState('circuits');

  const simulators = [
    {
      id: 'circuits',
      label: 'Circuits',
      icon: CircuitBoard,
      description: 'Build and analyze electronic circuits',
      color: 'text-primary'
    },
    {
      id: 'physics',
      label: 'Physics',
      icon: Atom,
      description: 'Simulate motion and forces',
      color: 'text-accent'
    },
    {
      id: 'math',
      label: 'Graphing',
      icon: LineChart,
      description: 'Plot and analyze functions',
      color: 'text-success'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <motion.h2 
          className="text-3xl font-bold"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Interactive Simulators
        </motion.h2>
        <motion.p 
          className="text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Explore engineering concepts with real-time visualization
        </motion.p>
      </div>

      {/* Simulator Selection */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          {simulators.map((sim) => (
            <TabsTrigger 
              key={sim.id} 
              value={sim.id}
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <sim.icon className={`h-4 w-4 ${activeTab === sim.id ? '' : sim.color}`} />
              <span className="hidden sm:inline">{sim.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <TabsContent value="circuits" className="mt-0">
              <CircuitSimulator />
            </TabsContent>

            <TabsContent value="physics" className="mt-0">
              <PhysicsSimulator />
            </TabsContent>

            <TabsContent value="math" className="mt-0">
              <MathGrapher />
            </TabsContent>
          </motion.div>
        </AnimatePresence>
      </Tabs>

      {/* Quick Tips */}
      <Card className="p-4 bg-gradient-to-r from-primary/5 to-accent/5">
        <h4 className="font-semibold mb-2 text-sm">💡 Quick Tips</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          {activeTab === 'circuits' && (
            <>
              <li>• Adjust voltage and resistance to see Ohm's Law in action</li>
              <li>• Watch the LED brightness change with current flow</li>
              <li>• Power consumption updates in real-time</li>
            </>
          )}
          {activeTab === 'physics' && (
            <>
              <li>• Try launching at 45° for maximum range</li>
              <li>• In FBD mode, increase friction to stop the block from sliding</li>
              <li>• All force vectors are drawn to scale</li>
            </>
          )}
          {activeTab === 'math' && (
            <>
              <li>• Enable the derivative to see the slope at every point</li>
              <li>• Use zoom to explore function behavior</li>
              <li>• Try changing function types to compare shapes</li>
            </>
          )}
        </ul>
      </Card>
    </div>
  );
};

export default SimulatorHub;
