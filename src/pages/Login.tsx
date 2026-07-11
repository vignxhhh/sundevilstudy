import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import DevilLogo from '@/components/DevilLogo';
import SEO from '@/components/SEO';
import { toast } from 'sonner';
import { Eye, EyeOff, Loader2, Mail, Lock, User, ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';
import { z } from 'zod';

const signInSchema = z.object({
  email: z.string().trim().email('Enter a valid email').max(255),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100),
});

const signUpSchema = signInSchema.extend({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(60),
});

type Provider = 'google' | 'apple' | 'microsoft' | 'github';

const providers: { id: Provider; label: string; icon: JSX.Element; bg: string }[] = [
  {
    id: 'google',
    label: 'Continue with Google',
    bg: 'bg-white hover:bg-white/90 text-slate-800 border border-slate-200',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3.2 14.7 2.2 12 2.2 6.9 2.2 2.8 6.3 2.8 11.5S6.9 20.8 12 20.8c6.9 0 9.2-4.8 9.2-7.3 0-.5-.1-.9-.1-1.3H12z"/>
      </svg>
    ),
  },
  {
    id: 'apple',
    label: 'Continue with Apple',
    bg: 'bg-black hover:bg-black/90 text-white',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M16.365 1.43c0 1.14-.42 2.19-1.24 3.03-.99 1.02-2.19 1.61-3.29 1.5-.13-1.1.44-2.24 1.22-3.02.86-.87 2.32-1.5 3.31-1.51zM20.5 17.14c-.55 1.27-.81 1.83-1.52 2.94-1 1.56-2.42 3.51-4.17 3.52-1.56.02-1.96-1.02-4.08-1-2.12.01-2.56 1.02-4.13 1-1.75-.02-3.08-1.78-4.09-3.34C-.24 16.98-.6 12.13 1.24 9.68c1.34-1.78 3.45-2.82 5.43-2.82 2.02 0 3.29 1.11 4.96 1.11 1.62 0 2.61-1.11 4.95-1.11 1.77 0 3.64.97 4.98 2.63-4.38 2.4-3.67 8.66-1.06 7.65z"/>
      </svg>
    ),
  },
  {
    id: 'microsoft',
    label: 'Continue with Microsoft',
    bg: 'bg-white hover:bg-white/90 text-slate-800 border border-slate-200',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
        <rect x="13" y="1" width="10" height="10" fill="#7FBA00"/>
        <rect x="1" y="13" width="10" height="10" fill="#00A4EF"/>
        <rect x="13" y="13" width="10" height="10" fill="#FFB900"/>
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'Continue with GitHub',
    bg: 'bg-[#24292f] hover:bg-[#24292f]/90 text-white',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
      </svg>
    ),
  },
];

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const nextParam = searchParams.get('next');
  const redirectTo = nextParam && nextParam.startsWith('/') ? nextParam : '/';
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState<Provider | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [remember, setRemember] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  const persistUser = (user: { name: string; email: string; provider: string }) => {
    const store = remember ? localStorage : sessionStorage;
    store.setItem('sundevil-user', JSON.stringify({ ...user, signedInAt: Date.now() }));
  };

  const handleProvider = async (p: Provider) => {
    setLoadingProvider(p);
    await new Promise((r) => setTimeout(r, 900));
    const name = p.charAt(0).toUpperCase() + p.slice(1) + ' User';
    persistUser({ name, email: `${p}@sundevilstudy.local`, provider: p });
    toast.success(`Signed in with ${p.charAt(0).toUpperCase() + p.slice(1)}`);
    setLoadingProvider(null);
    navigate(redirectTo, { replace: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const schema = mode === 'signup' ? signUpSchema : signInSchema;
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: typeof errors = {};
      result.error.issues.forEach((i) => { errs[i.path[0] as keyof typeof errors] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    persistUser({
      name: mode === 'signup' ? form.name : form.email.split('@')[0],
      email: form.email,
      provider: 'email',
    });
    toast.success(mode === 'signup' ? 'Account created! Welcome to SunDevilStudy 🔱' : 'Welcome back!');
    setSubmitting(false);
    navigate(redirectTo, { replace: true });
  };

  const handleGuest = () => {
    persistUser({ name: 'Guest Devil', email: 'guest@sundevilstudy.local', provider: 'guest' });
    toast.success('Exploring as guest — your progress saves locally.');
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-background">
      <SEO title="Sign in — SunDevilStudy" description="Sign in to SunDevilStudy to sync your ASU engineering study progress, flashcards, and practice tests." path="/login" />

      {/* Left: Brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-10 text-white overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(340, 77%, 28%) 0%, hsl(340, 77%, 18%) 100%)' }}>
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full blur-3xl" style={{ background: 'hsl(42, 100%, 50%)' }} />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full blur-3xl" style={{ background: 'hsl(340, 90%, 50%)' }} />
        </div>

        <Link to="/" className="relative flex items-center gap-3 z-10 w-fit">
          <DevilLogo size="md" />
          <span className="text-xl font-bold tracking-tight">SunDevilStudy</span>
        </Link>

        <div className="relative z-10 space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl xl:text-5xl font-bold leading-tight"
          >
            Forge your <span style={{ color: 'hsl(42, 100%, 60%)' }}>engineering</span> edge.
          </motion.h1>
          <p className="text-white/70 text-lg max-w-md">
            Notes, flashcards, simulators, and practice tests for ASU engineering — synced across your devices.
          </p>
          <div className="grid gap-3 max-w-md">
            {[
              { icon: Sparkles, text: '150+ ASU courses, chapters, and lessons' },
              { icon: Zap, text: 'Adaptive flashcards with SM-2 spaced repetition' },
              { icon: Shield, text: 'Progress stored privately on your device' },
            ].map(({ icon: Icon, text }, i) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3 text-sm text-white/85"
              >
                <span className="h-9 w-9 rounded-lg flex items-center justify-center" style={{ background: 'hsl(42, 100%, 50%)', color: 'hsl(0, 0%, 12%)' }}>
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-white/50">
          © {new Date().getFullYear()} SunDevilStudy · Made for ASU Sun Devils
        </div>
      </div>

      {/* Right: Auth panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md space-y-6"
        >
          <div className="lg:hidden flex items-center gap-2 justify-center">
            <DevilLogo size="md" />
            <span className="text-lg font-bold">SunDevilStudy</span>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {mode === 'signin' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {mode === 'signin' ? 'Sign in to continue your study streak.' : 'Join thousands of Sun Devils sharpening their skills.'}
            </p>
          </div>

          <Tabs value={mode} onValueChange={(v) => { setMode(v as 'signin' | 'signup'); setErrors({}); }}>
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Sign up</TabsTrigger>
            </TabsList>

            <div className="mt-6 space-y-3">
              {providers.map((p) => (
                <Button
                  key={p.id}
                  type="button"
                  disabled={!!loadingProvider}
                  onClick={() => handleProvider(p.id)}
                  className={`w-full h-11 gap-3 font-medium justify-center ${p.bg}`}
                >
                  {loadingProvider === p.id ? <Loader2 className="h-4 w-4 animate-spin" /> : p.icon}
                  <span>{p.label}</span>
                </Button>
              ))}
            </div>

            <div className="relative my-6">
              <Separator />
              <span className="absolute inset-0 -top-2.5 flex justify-center">
                <span className="bg-background px-3 text-xs uppercase tracking-wider text-muted-foreground">or with email</span>
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.form
                key={mode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <TabsContent value="signup" className="space-y-4 mt-0">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Full name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="name"
                        placeholder="Sparky Devil"
                        className="pl-9"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        aria-invalid={!!errors.name}
                      />
                    </div>
                    {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                  </div>
                </TabsContent>

                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@asu.edu"
                      className="pl-9"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      aria-invalid={!!errors.email}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => toast.info('Password reset coming soon — your progress is safe locally.')}
                        className="text-xs text-primary hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      className="pl-9 pr-10"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      aria-invalid={!!errors.password}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                </div>

                <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none">
                  <Checkbox checked={remember} onCheckedChange={(v) => setRemember(!!v)} />
                  Keep me signed in on this device
                </label>

                <Button type="submit" disabled={submitting} className="w-full h-11 gap-2 font-semibold" style={{ background: 'hsl(340, 77%, 33%)', color: 'white' }}>
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                    <>
                      {mode === 'signin' ? 'Sign in' : 'Create account'}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </motion.form>
            </AnimatePresence>
          </Tabs>

          <div className="text-center">
            <button
              onClick={handleGuest}
              className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
            >
              Continue as guest →
            </button>
          </div>

          <p className="text-[11px] text-center text-muted-foreground leading-relaxed">
            By continuing you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.
            SunDevilStudy is a student-built study companion and is not affiliated with Arizona State University.
          </p>
        </motion.div>
      </div>
    </div>
  );
}