import { useState, useEffect } from 'react';
import { Settings, Sun, Moon, Monitor, Type, Eye, Palette, Volume2, Bell, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';

interface UserPreferences {
  fontSize: number;
  lineHeight: number;
  contentWidth: 'narrow' | 'medium' | 'wide';
  dyslexiaFont: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  autoplayVideo: boolean;
  soundEffects: boolean;
  studyReminders: boolean;
  explanationStyle: 'formal' | 'casual' | 'analogy';
  difficultyFilter: 'all' | 'easy' | 'medium' | 'hard';
}

const defaults: UserPreferences = {
  fontSize: 16,
  lineHeight: 1.6,
  contentWidth: 'medium',
  dyslexiaFont: false,
  reducedMotion: false,
  highContrast: false,
  autoplayVideo: false,
  soundEffects: true,
  studyReminders: true,
  explanationStyle: 'casual',
  difficultyFilter: 'all',
};

export default function SettingsPanel() {
  const { theme, setTheme } = useTheme();
  const [prefs, setPrefs] = useState<UserPreferences>(defaults);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('userPreferences');
      if (saved) setPrefs({ ...defaults, ...JSON.parse(saved) });
    } catch {}
  }, []);

  const update = <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
    const next = { ...prefs, [key]: value };
    setPrefs(next);
    localStorage.setItem('userPreferences', JSON.stringify(next));

    // Apply font size globally
    if (key === 'fontSize') document.documentElement.style.fontSize = `${value}px`;
    if (key === 'dyslexiaFont') {
      document.documentElement.style.fontFamily = value ? '"OpenDyslexic", sans-serif' : '';
    }
    if (key === 'reducedMotion') {
      document.documentElement.classList.toggle('reduce-motion', value as boolean);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
          <Settings className="h-4 w-4" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-80 sm:w-96 overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" /> Preferences
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Appearance */}
          <section>
            <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
              <Palette className="h-4 w-4" /> Appearance
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground">Theme</Label>
                <div className="flex gap-2 mt-1.5">
                  {[
                    { val: 'light', icon: Sun, label: 'Light' },
                    { val: 'dark', icon: Moon, label: 'Dark' },
                    { val: 'system', icon: Monitor, label: 'Auto' },
                  ].map(t => (
                    <Button key={t.val} variant={theme === t.val ? 'default' : 'outline'} size="sm"
                      className="flex-1 gap-1.5" onClick={() => setTheme(t.val)}>
                      <t.icon className="h-3.5 w-3.5" /> {t.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">Font Size: {prefs.fontSize}px</Label>
                <Slider value={[prefs.fontSize]} min={14} max={24} step={1}
                  onValueChange={([v]) => update('fontSize', v)} className="mt-2" />
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">Line Height: {prefs.lineHeight}</Label>
                <Slider value={[prefs.lineHeight * 10]} min={12} max={24} step={1}
                  onValueChange={([v]) => update('lineHeight', v / 10)} className="mt-2" />
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">Content Width</Label>
                <Select value={prefs.contentWidth} onValueChange={v => update('contentWidth', v as any)}>
                  <SelectTrigger className="mt-1.5 h-9"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="narrow">Narrow</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="wide">Wide</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>

          <Separator />

          {/* Accessibility */}
          <section>
            <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
              <Eye className="h-4 w-4" /> Accessibility
            </h3>
            <div className="space-y-3">
              {[
                { key: 'dyslexiaFont' as const, label: 'Dyslexia-friendly font' },
                { key: 'reducedMotion' as const, label: 'Reduce animations' },
                { key: 'highContrast' as const, label: 'High contrast mode' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between">
                  <Label className="text-sm">{item.label}</Label>
                  <Switch checked={prefs[item.key]} onCheckedChange={v => update(item.key, v)} />
                </div>
              ))}
            </div>
          </section>

          <Separator />

          {/* Content */}
          <section>
            <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
              <Type className="h-4 w-4" /> Content
            </h3>
            <div className="space-y-3">
              <div>
                <Label className="text-xs text-muted-foreground">Explanation Style</Label>
                <Select value={prefs.explanationStyle} onValueChange={v => update('explanationStyle', v as any)}>
                  <SelectTrigger className="mt-1.5 h-9"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="formal">Formal / Textbook</SelectItem>
                    <SelectItem value="casual">Casual / Friendly</SelectItem>
                    <SelectItem value="analogy">Analogy-heavy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Difficulty Filter</Label>
                <Select value={prefs.difficultyFilter} onValueChange={v => update('difficultyFilter', v as any)}>
                  <SelectTrigger className="mt-1.5 h-9"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All levels</SelectItem>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>

          <Separator />

          {/* Notifications */}
          <section>
            <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
              <Bell className="h-4 w-4" /> Notifications & Sound
            </h3>
            <div className="space-y-3">
              {[
                { key: 'soundEffects' as const, label: 'Sound effects' },
                { key: 'studyReminders' as const, label: 'Study reminders' },
                { key: 'autoplayVideo' as const, label: 'Autoplay videos' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between">
                  <Label className="text-sm">{item.label}</Label>
                  <Switch checked={prefs[item.key]} onCheckedChange={v => update(item.key, v)} />
                </div>
              ))}
            </div>
          </section>

          <Separator />

          {/* Data Export */}
          <section>
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4" /> Data & Privacy
            </h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full" onClick={() => {
                const data: Record<string, unknown> = {};
                for (let i = 0; i < localStorage.length; i++) {
                  const key = localStorage.key(i);
                  if (key) {
                    try { data[key] = JSON.parse(localStorage.getItem(key)!); }
                    catch { data[key] = localStorage.getItem(key); }
                  }
                }
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = 'sundevilstudy-data.json';
                a.click(); URL.revokeObjectURL(url);
                toast.success('Data exported successfully');
              }}>
                Export All Data (JSON)
              </Button>
              <Button variant="outline" className="w-full" onClick={() => {
                const input = document.createElement('input');
                input.type = 'file'; input.accept = '.json';
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    try {
                      const data = JSON.parse(ev.target?.result as string);
                      Object.entries(data).forEach(([k, v]) => {
                        localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
                      });
                      toast.success('Data imported successfully. Reload to see changes.');
                    } catch { toast.error('Invalid file format'); }
                  };
                  reader.readAsText(file);
                };
                input.click();
              }}>
                Import Data
              </Button>
            </div>
          </section>

          <Separator />

          <Button variant="outline" className="w-full" onClick={() => {
            setPrefs(defaults);
            localStorage.removeItem('userPreferences');
            document.documentElement.style.fontSize = '';
            document.documentElement.style.fontFamily = '';
            toast.success('Preferences reset to defaults');
          }}>
            Reset to Defaults
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
