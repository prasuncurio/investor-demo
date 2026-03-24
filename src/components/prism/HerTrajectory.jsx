import { motion } from 'framer-motion';
import {
  TrendingUp,
  Layers,
  GitFork,
  BookOpen,
  Stethoscope,
  ChevronRight,
  AlertCircle,
  Users,
  Target,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { screen3Data } from '@/data/prism-patient-data';
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const { patient_timeline, phenotype, fork } = screen3Data;

// Merge LDL and risk curve data into a single array for the ComposedChart
const timelineChartData = (() => {
  const map = new Map();
  patient_timeline.lab_trend.values.forEach((v) => {
    map.set(v.date, { date: v.date, ldl: v.value });
  });
  patient_timeline.risk_curve.forEach((v) => {
    const existing = map.get(v.date) || { date: v.date };
    existing.risk = v.score;
    map.set(v.date, existing);
  });
  return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
})();

// Build a chronological list of clinical events (diagnoses + medication starts)
const clinicalEvents = [
  ...patient_timeline.diagnoses.map((d) => ({
    date: d.date,
    label: d.name,
    type: 'diagnosis',
  })),
  ...patient_timeline.medications.map((m) => ({
    date: m.start,
    label: `${m.drug} started`,
    type: 'medication',
    ongoing: !m.end,
  })),
].sort((a, b) => a.date.localeCompare(b.date));

const formatDate = (dateStr) => {
  const [y, m] = dateStr.split('-');
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  return `${months[parseInt(m, 10) - 1]} ${y}`;
};

const maceRateColor = (rate) => {
  if (rate >= 5.0) return 'text-rose-600 dark:text-rose-400';
  if (rate >= 4.0) return 'text-amber-600 dark:text-amber-400';
  return 'text-muted-foreground';
};

const maceRateDot = (rate) => {
  if (rate >= 5.0) return 'bg-rose-500';
  if (rate >= 4.0) return 'bg-amber-500';
  return 'bg-slate-400';
};

export default function HerTrajectory({ onGoToScreen }) {
  return (
    <motion.div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6"
      variants={stagger}
      initial="initial"
      animate="animate"
    >
      {/* Page Header */}
      <motion.div variants={fadeUp}>
        <h1 className="text-3xl font-bold tracking-tight">Her Trajectory</h1>
        <p className="text-muted-foreground mt-1">
          5 years of clinical history, one emerging pattern
        </p>
      </motion.div>

      {/* Section 1: Patient Timeline */}
      <motion.div variants={fadeUp}>
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-teal-100/40 to-cyan-100/40 dark:from-teal-900/10 dark:to-cyan-900/10 rounded-full -translate-y-24 translate-x-24" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-teal-50/50 to-cyan-50/50 dark:from-teal-900/5 dark:to-cyan-900/5 rounded-full translate-y-16 -translate-x-16" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg relative">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 shadow-sm">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              Patient Timeline (2020–2025)
            </CardTitle>
          </CardHeader>
          <CardContent className="relative space-y-5">
            {/* ComposedChart: LDL trend + PRISM risk */}
            <ResponsiveContainer width="100%" height={250}>
              <ComposedChart
                data={timelineChartData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="ldlGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  className="text-muted-foreground"
                  tickFormatter={(d) => {
                    const [y, m] = d.split('-');
                    return m === '06' || m === '01' ? `${y}` : '';
                  }}
                  interval={0}
                />
                <YAxis
                  yAxisId="ldl"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  unit=" mg/dL"
                  className="text-muted-foreground"
                  domain={[60, 180]}
                  orientation="left"
                />
                <YAxis
                  yAxisId="risk"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  unit="%"
                  className="text-muted-foreground"
                  domain={[0, 15]}
                  orientation="right"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    fontSize: '12px',
                    border: '1px solid hsl(var(--border))',
                    background: 'hsl(var(--card))',
                  }}
                  formatter={(value, name) => {
                    if (name === 'ldl') return [`${value} mg/dL`, 'LDL Cholesterol'];
                    if (name === 'risk') return [`${value}%`, 'PRISM Risk'];
                    return [value, name];
                  }}
                  labelFormatter={formatDate}
                />
                <ReferenceLine
                  yAxisId="ldl"
                  y={patient_timeline.lab_trend.target_line.value}
                  stroke="#14b8a6"
                  strokeDasharray="3 3"
                  strokeWidth={1}
                  label={{
                    value: patient_timeline.lab_trend.target_line.label,
                    position: 'left',
                    fill: '#14b8a6',
                    fontSize: 10,
                  }}
                />
                <Line
                  yAxisId="ldl"
                  type="monotone"
                  dataKey="ldl"
                  stroke="#14b8a6"
                  strokeWidth={2.5}
                  dot={{ fill: '#14b8a6', r: 3 }}
                  connectNulls
                  name="ldl"
                />
                <Line
                  yAxisId="risk"
                  type="monotone"
                  dataKey="risk"
                  stroke="#f43f5e"
                  strokeWidth={2.5}
                  dot={{ fill: '#f43f5e', r: 3 }}
                  strokeDasharray="5 3"
                  connectNulls
                  name="risk"
                />
              </ComposedChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="flex items-center gap-6 px-2">
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-0.5 bg-teal-500 rounded" />
                <span className="text-xs text-muted-foreground">LDL Cholesterol (mg/dL)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg width="16" height="2"><line x1="0" y1="1" x2="16" y2="1" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 2" /></svg>
                <span className="text-xs text-muted-foreground">PRISM Risk Score (%)</span>
              </div>
            </div>

            {/* Clinical Events Timeline */}
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                Clinical Events
              </p>
              <div className="relative ml-3">
                {/* Vertical connecting line */}
                <div className="absolute left-[5px] top-2 bottom-2 w-px bg-border" />
                <div className="space-y-3">
                  {clinicalEvents.map((event, i) => (
                    <motion.div
                      key={`${event.date}-${event.label}`}
                      className="flex items-start gap-3 relative"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.08 }}
                    >
                      <div
                        className={`w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0 border-2 border-white dark:border-gray-900 shadow-sm relative z-10 ${
                          event.type === 'diagnosis'
                            ? 'bg-amber-500'
                            : 'bg-blue-500'
                        }`}
                      />
                      <div className="flex-1 flex items-baseline gap-2 min-w-0">
                        <span className="text-xs text-muted-foreground font-mono flex-shrink-0 w-16">
                          {formatDate(event.date)}
                        </span>
                        <span className="text-sm">{event.label}</span>
                        {event.ongoing && (
                          <Badge className="bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-200 dark:border-blue-800 text-[10px] py-0">
                            ongoing
                          </Badge>
                        )}
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-[10px] py-0 flex-shrink-0"
                      >
                        {event.type === 'diagnosis' ? 'Dx' : 'Rx'}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Section 2: Phenotype + Trajectory Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Level 1 Phenotype Card */}
        <motion.div variants={fadeUp}>
          <Card className="relative overflow-hidden border-2 border-purple-200 dark:border-purple-900/50 h-full">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-purple-100/40 to-violet-100/40 dark:from-purple-900/10 dark:to-violet-900/10 rounded-full -translate-y-24 translate-x-24" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-50/50 to-violet-50/50 dark:from-purple-900/5 dark:to-violet-900/5 rounded-full translate-y-16 -translate-x-16" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg relative">
                <div className="p-1.5 rounded-lg bg-gradient-to-br from-purple-500 to-violet-500 shadow-sm">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                Level 1 Phenotype
              </CardTitle>
            </CardHeader>
            <CardContent className="relative space-y-4">
              <div className="flex items-center gap-2">
                <Badge className="bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-200 dark:border-purple-800 font-mono">
                  {phenotype.level1.id}
                </Badge>
                <span className="text-sm font-semibold">{phenotype.level1.name}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {phenotype.level1.description}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    Cohort Size
                  </p>
                  <p className="text-2xl font-bold font-mono mt-1">
                    {phenotype.level1.cohort_size.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    5-Year MACE
                  </p>
                  <p className="text-2xl font-bold font-mono mt-1">
                    {phenotype.level1.mace_rate_5yr}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    vs. {phenotype.level1.population_avg_5yr}% avg
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {phenotype.level1.key_features.map((f) => (
                  <Badge
                    key={f}
                    variant="secondary"
                    className="text-xs"
                  >
                    {f}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Level 2 Trajectory Card */}
        <motion.div variants={fadeUp}>
          <Card className="relative overflow-hidden border-2 border-teal-200 dark:border-teal-900/50 h-full">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-teal-100/40 to-cyan-100/40 dark:from-teal-900/10 dark:to-cyan-900/10 rounded-full -translate-y-24 translate-x-24" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-teal-50/50 to-cyan-50/50 dark:from-teal-900/5 dark:to-cyan-900/5 rounded-full translate-y-16 -translate-x-16" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg relative">
                <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 shadow-sm">
                  <Users className="w-4 h-4 text-white" />
                </div>
                Level 2 Trajectory
              </CardTitle>
            </CardHeader>
            <CardContent className="relative space-y-4">
              <div className="flex items-center gap-2">
                <Badge className="bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-900/30 dark:text-teal-200 dark:border-teal-800 font-mono">
                  {phenotype.level2.id}
                </Badge>
                <span className="text-sm font-semibold">{phenotype.level2.name}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {phenotype.level2.description}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    Cohort Size
                  </p>
                  <p className="text-2xl font-bold font-mono mt-1">
                    {phenotype.level2.cohort_size.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    5-Year MACE
                  </p>
                  <p className="text-2xl font-bold font-mono mt-1">
                    {phenotype.level2.mace_rate_5yr}%
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground italic leading-relaxed">
                {phenotype.level2.differentiator}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Other Trajectory Groups Comparison */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-slate-400 to-gray-500 shadow-sm">
                <Layers className="w-4 h-4 text-white" />
              </div>
              Other Trajectory Groups in {phenotype.level1.id}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {/* Current trajectory highlighted */}
            <div className="flex items-center gap-2 p-2.5 rounded-md bg-teal-50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-800">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
              <div className="flex-1">
                <span className="text-sm font-medium">
                  {phenotype.level2.name} ({phenotype.level2.id})
                </span>
                <span className="text-xs text-muted-foreground ml-2">
                  — Sarah&apos;s group
                </span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                n={phenotype.level2.cohort_size.toLocaleString()}
              </span>
              <span className={`text-xs font-mono font-semibold ${maceRateColor(phenotype.level2.mace_rate_5yr)}`}>
                {phenotype.level2.mace_rate_5yr}% MACE
              </span>
            </div>
            {phenotype.level2.other_trajectories.map((t) => (
              <div
                key={t.name}
                className="flex items-center gap-2 p-2.5 rounded-md bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${maceRateDot(t.mace_rate)}`} />
                <div className="flex-1">
                  <span className="text-sm">{t.name}</span>
                  <span className="text-xs text-muted-foreground ml-2 hidden sm:inline">
                    — {t.description}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  n={t.size.toLocaleString()}
                </span>
                <span className={`text-xs font-mono font-semibold ${maceRateColor(t.mace_rate)}`}>
                  {t.mace_rate}% MACE
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Section 3: The Fork */}
      <motion.div variants={fadeUp}>
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-amber-100/40 to-orange-100/40 dark:from-amber-900/10 dark:to-orange-900/10 rounded-full -translate-y-24 translate-x-24" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg relative">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="p-1.5 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 shadow-md"
              >
                <GitFork className="w-4 h-4 text-white" />
              </motion.div>
              The Fork in the Road
            </CardTitle>
          </CardHeader>
          <CardContent className="relative space-y-6">
            {/* Current Position */}
            <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
              <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  Current Position
                </p>
                <p className="text-sm text-amber-700 dark:text-amber-300 font-medium">
                  {fork.current_position}
                </p>
              </div>
            </div>

            {/* Two Paths */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Path A: Escalation */}
              <div className="rounded-xl border-2 border-emerald-200 dark:border-emerald-900/50 p-5 space-y-4 bg-gradient-to-b from-emerald-50/30 to-transparent dark:from-emerald-950/10">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 shadow-sm">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                      Path A
                    </p>
                    <p className="text-xs text-muted-foreground">{fork.path_a.label}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {fork.path_a.description}
                </p>
                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200 dark:border-emerald-800 font-mono">
                  n = {fork.path_a.n_patients.toLocaleString()}
                </Badge>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20">
                    <p className="text-xs text-muted-foreground">
                      {fork.path_a.outcomes.target_achieved_12mo.target} at 12 mo
                    </p>
                    <motion.p
                      className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 font-mono"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      {fork.path_a.outcomes.target_achieved_12mo.value}%
                    </motion.p>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/10">
                    <p className="text-xs text-muted-foreground">
                      {fork.path_a.outcomes.target_achieved_strict_12mo.target} at 12 mo
                    </p>
                    <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                      {fork.path_a.outcomes.target_achieved_strict_12mo.value}%
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20">
                    <p className="text-xs text-muted-foreground">5-Year MACE Rate</p>
                    <motion.p
                      className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 font-mono"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      {fork.path_a.outcomes.mace_rate_5yr}%
                    </motion.p>
                  </div>
                </div>
              </div>

              {/* Path B: Unchanged */}
              <div className="rounded-xl border-2 border-rose-200 dark:border-rose-900/50 p-5 space-y-4 bg-gradient-to-b from-rose-50/30 to-transparent dark:from-rose-950/10">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-rose-500 to-red-500 shadow-sm">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-rose-700 dark:text-rose-300">
                      Path B
                    </p>
                    <p className="text-xs text-muted-foreground">{fork.path_b.label}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {fork.path_b.description}
                </p>
                <Badge className="bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-200 dark:border-rose-800 font-mono">
                  n = {fork.path_b.n_patients.toLocaleString()}
                </Badge>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/20">
                    <p className="text-xs text-muted-foreground">
                      {fork.path_b.outcomes.target_achieved_12mo.target} at 12 mo
                    </p>
                    <motion.p
                      className="text-3xl font-bold text-rose-600 dark:text-rose-400 font-mono"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      {fork.path_b.outcomes.target_achieved_12mo.value}%
                    </motion.p>
                  </div>
                  <div className="p-3 rounded-lg bg-rose-50/50 dark:bg-rose-950/10">
                    <p className="text-xs text-muted-foreground">
                      {fork.path_b.outcomes.target_achieved_strict_12mo.target} at 12 mo
                    </p>
                    <p className="text-xl font-bold text-rose-600 dark:text-rose-400 font-mono">
                      {fork.path_b.outcomes.target_achieved_strict_12mo.value}%
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/20">
                    <p className="text-xs text-muted-foreground">5-Year MACE Rate</p>
                    <motion.p
                      className="text-3xl font-bold text-rose-600 dark:text-rose-400 font-mono"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      {fork.path_b.outcomes.mace_rate_5yr}%
                    </motion.p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Message */}
            <div className="flex items-start gap-2 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-800">
              <AlertCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-teal-700 dark:text-teal-300 font-medium">
                {fork.key_message}
              </p>
            </div>

            {/* Evidence disclaimer */}
            <p className="text-xs text-muted-foreground italic">
              {fork.evidence_statement}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Dual Navigation CTAs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.button
          variants={fadeUp}
          onClick={() => onGoToScreen(4)}
          className="w-full group cursor-pointer"
        >
          <div className="relative overflow-hidden rounded-xl border-2 border-teal-200 dark:border-teal-800 bg-gradient-to-r from-teal-50 via-cyan-50 to-teal-50 dark:from-teal-950/30 dark:via-cyan-950/20 dark:to-teal-950/30 px-6 py-5 flex items-center justify-between transition-all duration-300 hover:border-teal-400 dark:hover:border-teal-600 hover:shadow-lg hover:shadow-teal-100 dark:hover:shadow-teal-900/20">
            <div className="absolute top-0 right-0 w-40 h-40 bg-teal-100/40 dark:bg-teal-800/10 rounded-full -translate-y-20 translate-x-20" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-100/40 dark:bg-cyan-800/10 rounded-full translate-y-12 -translate-x-12" />
            <div className="relative flex items-center gap-4">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 shadow-md">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-base font-semibold text-teal-800 dark:text-teal-200">
                  View Detailed Evidence
                </p>
                <p className="text-xs text-teal-600 dark:text-teal-400 mt-0.5">
                  Explore the data behind these outcomes
                </p>
              </div>
            </div>
            <ChevronRight className="relative w-5 h-5 text-teal-600 dark:text-teal-400 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </motion.button>

        <motion.button
          variants={fadeUp}
          onClick={() => onGoToScreen(5)}
          className="w-full group cursor-pointer"
        >
          <div className="relative overflow-hidden rounded-xl border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-r from-emerald-50 via-green-50 to-emerald-50 dark:from-emerald-950/30 dark:via-green-950/20 dark:to-emerald-950/30 px-6 py-5 flex items-center justify-between transition-all duration-300 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-lg hover:shadow-emerald-100 dark:hover:shadow-emerald-900/20">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-100/40 dark:bg-emerald-800/10 rounded-full -translate-y-20 translate-x-20" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-100/40 dark:bg-green-800/10 rounded-full translate-y-12 -translate-x-12" />
            <div className="relative flex items-center gap-4">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 shadow-md">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-base font-semibold text-emerald-800 dark:text-emerald-200">
                  Generate Care Plan
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">
                  Create a personalized treatment recommendation
                </p>
              </div>
            </div>
            <ChevronRight className="relative w-5 h-5 text-emerald-600 dark:text-emerald-400 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
}
