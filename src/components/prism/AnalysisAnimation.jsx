import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { Activity, ChevronDown, Check, Loader2, Sparkles } from 'lucide-react';
import { screen2AnimationData } from '@/data/nari-patient-data';

const { riskFactors, cohortFunnel, maceRate, carePlanSteps, timing } = screen2AnimationData;

// Detect reduced-motion preference
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

// Animated counter for Phase 2 odometer effect
function AnimatedCounter({ target, duration = 1200, started }) {
  const motionVal = useMotionValue(0);
  const display = useTransform(motionVal, (v) => Math.round(v).toLocaleString());
  const [text, setText] = useState('0');

  useEffect(() => {
    if (!started) return;
    const controls = animate(motionVal, target, {
      duration: duration / 1000,
      ease: 'easeOut',
    });
    return controls.stop;
  }, [started, target, duration, motionVal]);

  useEffect(() => {
    const unsubscribe = display.on('change', (v) => setText(v));
    return unsubscribe;
  }, [display]);

  return <span>{text}</span>;
}

// Severity-based bar colors
function barColor(severity) {
  if (severity === 'critical') return 'bg-gradient-to-r from-rose-500 to-red-500';
  if (severity === 'high') return 'bg-gradient-to-r from-amber-500 to-orange-500';
  return 'bg-gradient-to-r from-teal-500 to-cyan-500';
}

function severityBg(severity) {
  if (severity === 'critical') return 'bg-rose-50 border-rose-200';
  if (severity === 'high') return 'bg-amber-50 border-amber-200';
  return 'bg-teal-50 border-teal-200';
}

// ── Phase 1: Risk Decomposition ──
function Phase1RiskDecomposition({ reducedMotion }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      className="space-y-4"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-6"
      >
        <h3 className="text-lg font-semibold text-foreground">Decomposing Risk Factors</h3>
        <p className="text-xs text-muted-foreground mt-1">SHAP value analysis — AI cardiovascular risk model</p>
      </motion.div>

      <div className="space-y-3">
        {riskFactors.map((factor, i) => (
          <motion.div
            key={factor.name}
            initial={reducedMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: reducedMotion ? 0 : i * 0.15 }}
            className={`p-3 rounded-lg border ${severityBg(factor.severity)}`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="min-w-0 flex-1 mr-3">
                <p className="text-sm font-medium text-foreground">{factor.name}</p>
                <p className="text-xs text-muted-foreground truncate">{factor.detail}</p>
              </div>
              <motion.span
                className="text-sm font-mono font-semibold text-foreground whitespace-nowrap"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reducedMotion ? 0 : i * 0.15 + 0.6 }}
              >
                {factor.displayShap}
              </motion.span>
            </div>
            <div className="w-full bg-muted/50 rounded-full h-2.5">
              <motion.div
                className={`h-2.5 rounded-full ${barColor(factor.severity)}`}
                initial={{ width: 0 }}
                animate={{ width: `${factor.barPct}%` }}
                transition={{
                  duration: reducedMotion ? 0 : 0.8,
                  delay: reducedMotion ? 0 : i * 0.15 + 0.1,
                  ease: 'easeOut',
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ── Phase 2: Digital Twin Matching ──
function Phase2DigitalTwin({ reducedMotion }) {
  const [visibleSteps, setVisibleSteps] = useState(reducedMotion ? cohortFunnel.length : 0);

  useEffect(() => {
    if (reducedMotion) return;
    const timers = cohortFunnel.map((_, i) =>
      setTimeout(() => setVisibleSteps(i + 1), i * 700),
    );
    return () => timers.forEach(clearTimeout);
  }, [reducedMotion]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      className="space-y-4"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-6"
      >
        <h3 className="text-lg font-semibold text-foreground">Matching Against Similar Patients</h3>
        <p className="text-xs text-muted-foreground mt-1">Mayo Clinic Women&rsquo;s Cardiovascular Dataset</p>
      </motion.div>

      <div className="space-y-2">
        {cohortFunnel.map((step, i) => {
          const visible = i < visibleSteps;
          const isLast = i === cohortFunnel.length - 1;
          return (
            <div key={step.label}>
              {i > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={visible ? { opacity: 1 } : {}}
                  transition={{ duration: 0.3 }}
                  className="flex justify-center py-1"
                >
                  <ChevronDown className="w-4 h-4 text-teal-500/60" />
                </motion.div>
              )}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={visible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4 }}
                className={`p-3 rounded-lg border ${
                  isLast
                    ? 'bg-teal-50 border-teal-200'
                    : 'bg-muted/30 border-border'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <p className="text-sm font-medium text-foreground">{step.label}</p>
                    <p className="text-xs text-muted-foreground">{step.sublabel}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold font-mono ${isLast ? 'text-teal-700' : 'text-foreground'}`}>
                      <AnimatedCounter
                        target={step.count}
                        duration={reducedMotion ? 0 : 1000}
                        started={visible}
                      />
                    </p>
                    {isLast && (
                      <p className="text-xs text-teal-600 mt-0.5">
                        5-year MACE: {maceRate}%
                      </p>
                    )}
                  </div>
                </div>
                <div className="w-full bg-muted/50 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${isLast ? 'bg-gradient-to-r from-teal-500 to-emerald-500' : 'bg-gradient-to-r from-slate-400 to-slate-300'}`}
                    initial={{ width: 0 }}
                    animate={visible ? { width: `${Math.max(step.barPct, 2)}%` } : {}}
                    transition={{ duration: reducedMotion ? 0 : 0.8, ease: 'easeOut' }}
                  />
                </div>
                {isLast && visible && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: reducedMotion ? 0 : 0.5 }}
                    className="flex items-center gap-1.5 mt-2"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-xs text-emerald-600 font-medium">
                      533 matched patients identified
                    </span>
                  </motion.div>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

// ── Phase 3: Care Plan Generation ──
function Phase3CarePlan({ reducedMotion, onAllComplete }) {
  const [completedLines, setCompletedLines] = useState(reducedMotion ? carePlanSteps.length : 0);
  const lineDelay = 400;

  useEffect(() => {
    if (reducedMotion) {
      onAllComplete?.();
      return;
    }
    const timers = carePlanSteps.map((_, i) =>
      setTimeout(() => {
        setCompletedLines(i + 1);
        if (i === carePlanSteps.length - 1) {
          onAllComplete?.();
        }
      }, (i + 1) * lineDelay),
    );
    return () => timers.forEach(clearTimeout);
  }, [reducedMotion, onAllComplete]);

  const progressPct = reducedMotion ? 100 : (completedLines / carePlanSteps.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      className="space-y-4"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-6"
      >
        <h3 className="text-lg font-semibold text-foreground">
          Generating Narii AI&trade; Enhanced Care Plan
        </h3>
      </motion.div>

      <div className="space-y-2">
        {carePlanSteps.map((step, i) => {
          const isDone = i < completedLines;
          const isActive = i === completedLines;
          return (
            <motion.div
              key={i}
              initial={reducedMotion ? false : { opacity: 0, x: -10 }}
              animate={i <= completedLines ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.3, delay: reducedMotion ? 0 : 0.05 }}
              className="flex items-center gap-3 py-1.5"
            >
              {isDone ? (
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              ) : isActive ? (
                <Loader2 className="w-4 h-4 text-teal-600 flex-shrink-0 animate-spin" />
              ) : (
                <div className="w-4 h-4 flex-shrink-0" />
              )}
              <span
                className={`text-sm font-mono ${
                  isDone
                    ? 'text-foreground'
                    : isActive
                      ? 'text-teal-700'
                      : 'text-muted-foreground/40'
                }`}
              >
                {step}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="w-full bg-muted/50 rounded-full h-1.5">
          <motion.div
            className="h-1.5 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400"
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Care plan ready glow */}
      {completedLines === carePlanSteps.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: [0, 1, 0.85, 1],
            scale: [0.95, 1.02, 1, 1.01],
          }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex items-center justify-center gap-2 mt-4 py-3"
        >
          <Sparkles className="w-5 h-5 text-teal-600" />
          <span className="text-base font-semibold text-teal-700 tracking-wide">
            Care plan ready.
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}

// ── Main Component ──
export default function AnalysisAnimation({ onNextScreen }) {
  const reducedMotion = usePrefersReducedMotion();
  const [currentPhase, setCurrentPhase] = useState(1);
  const [showSkipHint, setShowSkipHint] = useState(false);
  const timersRef = useRef([]);
  const hasAdvancedRef = useRef(false);

  const advanceToNext = useCallback(() => {
    if (hasAdvancedRef.current) return;
    hasAdvancedRef.current = true;
    timersRef.current.forEach(clearTimeout);
    onNextScreen();
  }, [onNextScreen]);

  // Phase progression timers
  useEffect(() => {
    if (reducedMotion) {
      setCurrentPhase(3);
      const t = setTimeout(advanceToNext, 1500);
      timersRef.current.push(t);
      return () => clearTimeout(t);
    }

    const t1 = setTimeout(() => setCurrentPhase(2), timing.phase1Duration);
    const t2 = setTimeout(() => setCurrentPhase(3), timing.phase1Duration + timing.phase2Duration);
    timersRef.current.push(t1, t2);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reducedMotion, advanceToNext]);

  // Show skip hint after 1s
  useEffect(() => {
    const t = setTimeout(() => setShowSkipHint(true), 1000);
    return () => clearTimeout(t);
  }, []);

  // Hide skip hint when complete
  useEffect(() => {
    if (hasAdvancedRef.current) setShowSkipHint(false);
  }, []);

  // Keyboard skip: Space / Escape
  useEffect(() => {
    function handleKey(e) {
      if (e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        advanceToNext();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [advanceToNext]);

  // Phase 3 completion → auto-advance
  const onPhase3Complete = useCallback(() => {
    const t = setTimeout(advanceToNext, timing.autoAdvanceDelay);
    timersRef.current.push(t);
  }, [advanceToNext]);

  // Cleanup all timers on unmount
  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  // Phase indicator dots
  const phases = [1, 2, 3];
  const phaseLabels = ['Risk Decomposition', 'Digital Twin Matching', 'Care Plan Generation'];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-background flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Subtle background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-teal-500/[0.04] blur-3xl" />
      </div>

      <div className="relative max-w-2xl w-full space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <Activity className="w-5 h-5 text-teal-600" />
            <span className="text-sm font-medium text-teal-700 tracking-wider uppercase">
              Narii AI&trade; Analysis
            </span>
          </div>
        </motion.div>

        {/* Phase indicator */}
        <div className="flex items-center justify-center gap-3">
          {phases.map((p) => (
            <div key={p} className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  currentPhase === p
                    ? 'bg-teal-500 shadow-md shadow-teal-500/40'
                    : currentPhase > p
                      ? 'bg-teal-300'
                      : 'bg-slate-300'
                }`}
              />
              <span
                className={`text-xs hidden sm:inline transition-colors duration-300 ${
                  currentPhase === p ? 'text-teal-700 font-medium' : 'text-muted-foreground'
                }`}
              >
                {phaseLabels[p - 1]}
              </span>
            </div>
          ))}
        </div>

        {/* Phase content */}
        <div className="min-h-[380px] sm:min-h-[420px]">
          <AnimatePresence mode="wait">
            {currentPhase === 1 && (
              <Phase1RiskDecomposition key="phase1" reducedMotion={reducedMotion} />
            )}
            {currentPhase === 2 && (
              <Phase2DigitalTwin key="phase2" reducedMotion={reducedMotion} />
            )}
            {currentPhase === 3 && (
              <Phase3CarePlan
                key="phase3"
                reducedMotion={reducedMotion}
                onAllComplete={onPhase3Complete}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Skip hint */}
        <AnimatePresence>
          {showSkipHint && !hasAdvancedRef.current && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="text-center text-xs text-muted-foreground"
            >
              Press Space to skip
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
