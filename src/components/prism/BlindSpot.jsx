import { motion } from 'framer-motion';
import {
  Shield,
  ClipboardList,
  AlertCircle,
  BarChart3,
  TrendingUp,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { screen2Data } from '@/data/prism-patient-data';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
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

const { risk_comparison, risk_bridge, risk_trajectory } = screen2Data;

function InflectionLabel({ viewBox }) {
  const { cx, cy } = viewBox;
  return (
    <g>
      <line
        x1={cx}
        y1={cy - 12}
        x2={cx}
        y2={cy - 40}
        stroke="currentColor"
        strokeWidth={1}
        className="text-muted-foreground"
        strokeDasharray="3 3"
      />
      <foreignObject x={cx - 70} y={cy - 62} width={140} height={24}>
        <div className="text-[11px] text-center font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-md px-2 py-0.5">
          {risk_trajectory.inflection.annotation}
        </div>
      </foreignObject>
    </g>
  );
}

export default function BlindSpot({ onNextScreen }) {
  return (
    <motion.div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6"
      variants={stagger}
      initial="initial"
      animate="animate"
    >
      {/* Page Header */}
      <motion.div variants={fadeUp}>
        <h1 className="text-3xl font-bold tracking-tight">The Blind Spot</h1>
        <p className="text-muted-foreground mt-1">
          What standard risk calculators miss
        </p>
      </motion.div>

      {/* Hero Section: Risk Score Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* PCE Card */}
        <motion.div variants={fadeUp}>
          <Card className="relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-slate-100/40 to-gray-100/40 dark:from-slate-800/10 dark:to-gray-800/10 rounded-full -translate-y-24 translate-x-24" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-slate-50/50 to-gray-50/50 dark:from-slate-800/5 dark:to-gray-800/5 rounded-full translate-y-16 -translate-x-16" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg relative">
                <div className="p-1.5 rounded-lg bg-gradient-to-br from-slate-400 to-gray-500 shadow-sm">
                  <ClipboardList className="w-4 h-4 text-white" />
                </div>
                Standard Calculator (PCE)
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <div className="space-y-3">
                <div>
                  <span className="text-3xl font-bold">{risk_comparison.pce.score}%</span>
                  <span className="text-sm text-muted-foreground ml-2">10-year ASCVD risk</span>
                </div>
                <Badge className="bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                  {risk_comparison.pce.category}
                </Badge>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <span className="font-medium">Inputs:</span> {risk_comparison.pce.inputs_used}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* PRISM Card */}
        <motion.div variants={fadeUp}>
          <Card className="relative overflow-hidden border-2 border-rose-200 dark:border-rose-900/50 h-full">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-rose-100/40 to-red-100/40 dark:from-rose-900/10 dark:to-red-900/10 rounded-full -translate-y-24 translate-x-24" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-rose-50/50 to-pink-50/50 dark:from-rose-900/5 dark:to-pink-900/5 rounded-full translate-y-16 -translate-x-16" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg relative">
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="p-1.5 rounded-lg bg-gradient-to-br from-rose-500 to-red-500 shadow-md"
                >
                  <Shield className="w-4 h-4 text-white" />
                </motion.div>
                PRISM Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <div className="space-y-3">
                <div>
                  <span className="text-4xl font-bold text-rose-600 dark:text-rose-400">
                    {risk_comparison.prism.score}%
                  </span>
                  <span className="text-sm text-muted-foreground ml-2">5-year MACE risk</span>
                </div>
                <Badge className="bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-200 dark:border-rose-800">
                  {risk_comparison.prism.category}
                </Badge>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-rose-600 dark:text-rose-400">2.3x higher</span> than standard calculator estimate
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Summary Callout */}
      <motion.div variants={fadeUp}>
        <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
          <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-amber-700 dark:text-amber-300 font-medium">
              {risk_comparison.summary}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Population baseline: {risk_comparison.population_baseline}% — {risk_comparison.population_baseline_label}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Risk Bridge Section: SHAP Factor Bars */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-orange-400 to-red-500 shadow-sm">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              Hidden Risk Factors
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Invisible factor bars */}
            <div className="space-y-3">
              {risk_bridge.pce_invisible_factors.map((factor, index) => {
                const isCritical = factor.severity === 'critical';
                const barGradient = isCritical
                  ? 'bg-gradient-to-r from-rose-500 to-red-500'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500';
                const rowBg = isCritical
                  ? 'bg-rose-50/50 dark:bg-rose-950/10'
                  : 'bg-amber-50/50 dark:bg-amber-950/10';

                return (
                  <div key={factor.name} className={`p-3 rounded-lg ${rowBg}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div>
                        <p className="text-sm font-medium">{factor.name}</p>
                        <p className="text-xs text-muted-foreground">{factor.value}</p>
                      </div>
                      <span className="text-sm font-mono font-semibold ml-3 whitespace-nowrap">
                        +{factor.shap}%
                      </span>
                    </div>
                    <div className="w-full bg-muted/50 rounded-full h-2.5">
                      <motion.div
                        className={`h-2.5 rounded-full ${barGradient}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(factor.shap / 2.3) * 100}%` }}
                        transition={{
                          duration: 0.8,
                          delay: index * 0.15,
                          ease: 'easeOut',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total invisible contribution */}
            <div className="flex items-center justify-between pt-2 border-t">
              <span className="text-sm font-medium">Total invisible contribution</span>
              <span className="text-sm font-semibold text-rose-600 dark:text-rose-400 font-mono">
                +{risk_bridge.total_invisible_contribution}%
              </span>
            </div>

            {/* PCE Visible Factors */}
            <div className="pt-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                What PCE Already Accounts For
              </p>
              <div className="flex flex-wrap gap-2">
                {risk_bridge.pce_visible_factors.map((factor) => (
                  <Badge key={factor.name} variant="secondary" className="text-xs">
                    {factor.name}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Risk Trajectory Section */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 shadow-sm">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              Risk Trajectory
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Chart */}
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart
                data={risk_trajectory.data_points}
                margin={{ top: 30, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="riskGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3} />
                    <stop offset="55%" stopColor="#14b8a6" stopOpacity={0.2} />
                    <stop offset="65%" stopColor="#f43f5e" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity={0.3} />
                  </linearGradient>
                  <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="55%" stopColor="#14b8a6" />
                    <stop offset="65%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#f43f5e" />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  className="text-muted-foreground"
                  interval={1}
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  unit="%"
                  className="text-muted-foreground"
                  domain={[0, 14]}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    fontSize: '12px',
                    border: '1px solid hsl(var(--border))',
                    background: 'hsl(var(--card))',
                  }}
                  formatter={(value) => [`${value}%`, 'PRISM Risk']}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="url(#strokeGradient)"
                  strokeWidth={2.5}
                  fill="url(#riskGradient)"
                />
                <ReferenceDot
                  x={risk_trajectory.inflection.label}
                  y={6.8}
                  r={5}
                  fill="#f43f5e"
                  stroke="#fff"
                  strokeWidth={2}
                  label={<InflectionLabel />}
                />
              </AreaChart>
            </ResponsiveContainer>

            {/* Events Panel */}
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Events During Acceleration Period
              </p>
              {risk_trajectory.events_near_inflection.map((event, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 p-2.5 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                  <span className="text-sm">{event}</span>
                </div>
              ))}
              <p className="text-xs text-muted-foreground italic mt-3">
                {risk_trajectory.events_panel_footer}
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Navigation CTA */}
      <motion.button
        variants={fadeUp}
        onClick={onNextScreen}
        className="w-full group cursor-pointer"
      >
        <div className="relative overflow-hidden rounded-xl border-2 border-teal-200 dark:border-teal-800 bg-gradient-to-r from-teal-50 via-cyan-50 to-teal-50 dark:from-teal-950/30 dark:via-cyan-950/20 dark:to-teal-950/30 px-6 py-5 flex items-center justify-between transition-all duration-300 hover:border-teal-400 dark:hover:border-teal-600 hover:shadow-lg hover:shadow-teal-100 dark:hover:shadow-teal-900/20">
          <div className="absolute top-0 right-0 w-40 h-40 bg-teal-100/40 dark:bg-teal-800/10 rounded-full -translate-y-20 translate-x-20" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-100/40 dark:bg-cyan-800/10 rounded-full translate-y-12 -translate-x-12" />
          <div className="relative flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 shadow-md">
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-base font-semibold text-teal-800 dark:text-teal-200">
                Continue to Her Trajectory
              </p>
              <p className="text-xs text-teal-600 dark:text-teal-400 mt-0.5">
                See how this risk developed over time and what happens next
              </p>
            </div>
          </div>
          <ChevronRight className="relative w-5 h-5 text-teal-600 dark:text-teal-400 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </motion.button>
    </motion.div>
  );
}
