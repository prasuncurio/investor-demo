import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Calendar,
  Stethoscope,
  ClipboardList,
  Pill,
  FlaskConical,
  AlertCircle,
  ChevronDown,
  TrendingUp,
  Activity,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts';
import { patientData, riskScoreData } from '@/data/nari-patient-data';
import PrismRiskBanner from './PrismRiskBanner';

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function formatRefRange(ref_low, ref_high) {
  const hasLow = ref_low > 0;
  const hasHigh = ref_high < 999;
  if (hasLow && hasHigh) return `${ref_low} \u2013 ${ref_high}`;
  if (!hasLow && hasHigh) return `< ${ref_high}`;
  if (hasLow && !hasHigh) return `> ${ref_low}`;
  return '\u2014';
}

function LabFlagBadge({ flag }) {
  if (flag === 'critical') {
    return (
      <Badge className="bg-red-200 text-red-900 border-red-300 text-[11px] px-2 py-0.5 shadow-sm font-bold">
        CRITICAL
      </Badge>
    );
  }
  if (flag === 'high') {
    return (
      <Badge className="bg-red-100 text-red-700 border-red-200 text-[11px] px-2 py-0.5 shadow-sm">
        HIGH
      </Badge>
    );
  }
  if (flag === 'low') {
    return (
      <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-[11px] px-2 py-0.5 shadow-sm">
        LOW
      </Badge>
    );
  }
  return (
    <Badge variant="secondary" className="text-[11px] px-2 py-0.5">
      OK
    </Badge>
  );
}

function getSeverityColor(severity) {
  if (severity === 'critical') return 'bg-red-500';
  if (severity === 'high') return 'bg-amber-500';
  return 'bg-blue-500';
}

function getSeverityBg(severity) {
  if (severity === 'critical') return 'bg-red-50 dark:bg-red-950/20';
  if (severity === 'high') return 'bg-amber-50 dark:bg-amber-950/20';
  return 'bg-blue-50 dark:bg-blue-950/20';
}

const maxShap = Math.max(...riskScoreData.shap_factors.map((f) => Math.abs(f.shap)));

export default function PatientChart({ onNextScreen }) {
  const [riskDetailsExpanded, setRiskDetailsExpanded] = useState(false);
  const [trajectoryExpanded, setTrajectoryExpanded] = useState(false);

  const { health_history, current_medications, recent_labs } = patientData;
  const abnormalCount = recent_labs.filter((l) => l.flag !== 'normal').length;

  return (
    <motion.div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6"
      variants={stagger}
      initial="initial"
      animate="animate"
    >
      {/* Page Header */}
      <motion.div variants={fadeUp}>
        <h1 className="text-3xl font-bold tracking-tight">Patient Chart</h1>
        <p className="text-muted-foreground mt-1">
          Clinical summary — EHR review
        </p>
      </motion.div>

      {/* Patient Header Card */}
      <motion.div variants={fadeUp}>
        <Card className="relative overflow-hidden border-2 border-teal-200 dark:border-teal-900/50">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-teal-100/40 to-cyan-100/40 dark:from-teal-900/10 dark:to-cyan-900/10 rounded-full -translate-y-24 translate-x-24" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-teal-50/50 to-emerald-50/50 dark:from-teal-900/5 dark:to-emerald-900/5 rounded-full translate-y-16 -translate-x-16" />
          <CardContent className="relative pt-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 shadow-md">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">{patientData.name}</h2>
                  <p className="text-muted-foreground">
                    {patientData.age} yo · {patientData.sex}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:ml-auto">
                <Badge className="bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/30 dark:text-teal-200 dark:border-teal-800">
                  BMI {patientData.bmi}
                </Badge>
                <Badge className="bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-200 dark:border-red-800">
                  {patientData.smoking_status}
                </Badge>
                <Badge className="bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-200 dark:border-purple-800">
                  {patientData.surgical_history}
                </Badge>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground border-t pt-4">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-600" />
                Last visit: <span className="font-medium text-foreground">{patientData.last_visit}</span>
              </span>
              <span className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-teal-600" />
                PCP: <span className="font-medium text-foreground">{patientData.pcp}</span>
              </span>
              <span className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-red-500" />
                BP: <span className="font-medium text-red-600 dark:text-red-400">{patientData.bp}</span>
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Narii AI Enhanced Risk Score Section */}
      <motion.div variants={fadeUp}>
        <Card className="relative overflow-hidden border-2 border-rose-200 dark:border-rose-900/50">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-rose-100/40 to-red-100/40 dark:from-rose-900/10 dark:to-red-900/10 rounded-full -translate-y-24 translate-x-24" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-rose-50/50 to-amber-50/50 dark:from-rose-900/5 dark:to-amber-900/5 rounded-full translate-y-16 -translate-x-16" />
          <CardHeader className="relative">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-rose-500 to-red-600 shadow-md">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              NARII AI™ ENHANCED RISK SCORE
            </CardTitle>
          </CardHeader>
          <CardContent className="relative space-y-6">
            {/* Side-by-side risk comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* PCE Score */}
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-700">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{riskScoreData.pce.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-700 dark:text-slate-300">{riskScoreData.pce.score}%</span>
                  <Badge className="bg-amber-100 text-amber-800 border-amber-200 text-xs">
                    {riskScoreData.pce.category}
                  </Badge>
                </div>
                <div className="mt-3 h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-1000"
                    style={{ width: `${(riskScoreData.pce.score / 25) * 100}%` }}
                  />
                </div>
              </div>

              {/* Narii AI Score */}
              <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border-2 border-red-200 dark:border-red-800">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{riskScoreData.nari.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-red-700 dark:text-red-400">{riskScoreData.nari.score}%</span>
                  <Badge className="bg-red-100 text-red-800 border-red-200 text-xs font-semibold">
                    {riskScoreData.nari.category}
                  </Badge>
                </div>
                <div className="mt-3 h-2.5 rounded-full bg-red-200 dark:bg-red-900/40 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-red-500 to-rose-600 transition-all duration-1000"
                    style={{ width: `${(riskScoreData.nari.score / 25) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Why the difference */}
            <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-1">Why the difference?</p>
              <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                {riskScoreData.why_difference}
              </p>
            </div>

            {/* Collapsible: Risk Factor Details */}
            <div>
              <button
                onClick={() => setRiskDetailsExpanded(!riskDetailsExpanded)}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
              >
                <span className="text-sm font-semibold">Risk Factor Details — SHAP Contribution</span>
                <motion.div
                  animate={{ rotate: riskDetailsExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {riskDetailsExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 space-y-2.5">
                      {riskScoreData.shap_factors.map((factor, i) => (
                        <div key={i} className={`p-3 rounded-lg ${getSeverityBg(factor.severity)}`}>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-medium">{factor.name}</span>
                            <span className="text-sm font-bold font-mono">SHAP: {factor.shap.toFixed(2)}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(Math.abs(factor.shap) / maxShap) * 100}%` }}
                                transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
                                className={`h-full rounded-full ${getSeverityColor(factor.severity)}`}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground whitespace-nowrap">{factor.detail}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Collapsible: Risk Trajectory */}
            <div>
              <button
                onClick={() => setTrajectoryExpanded(!trajectoryExpanded)}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
              >
                <span className="text-sm font-semibold">Risk Trajectory — Score Over Time</span>
                <motion.div
                  animate={{ rotate: trajectoryExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {trajectoryExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4">
                      <ResponsiveContainer width="100%" height={260}>
                        <AreaChart data={riskScoreData.risk_trajectory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                          <XAxis
                            dataKey="month"
                            tick={{ fontSize: 11 }}
                            interval={1}
                            className="text-muted-foreground"
                          />
                          <YAxis
                            domain={[0, 25]}
                            tick={{ fontSize: 11 }}
                            tickFormatter={(v) => `${v}%`}
                            className="text-muted-foreground"
                          />
                          <Tooltip
                            formatter={(value) => [`${value}%`, 'Risk Score']}
                            labelStyle={{ fontWeight: 600 }}
                            contentStyle={{ borderRadius: '8px', fontSize: '12px' }}
                          />
                          <Area
                            type="monotone"
                            dataKey="score"
                            stroke="#ef4444"
                            strokeWidth={2.5}
                            fill="url(#riskGradient)"
                          />
                          <ReferenceDot
                            x={riskScoreData.trajectory_inflection.month}
                            y={riskScoreData.risk_trajectory.find(
                              (d) => d.month === riskScoreData.trajectory_inflection.month
                            )?.score}
                            r={6}
                            fill="#ef4444"
                            stroke="#fff"
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                      <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span>{riskScoreData.trajectory_inflection.annotation}</span>
                        <span className="text-muted-foreground/60">({riskScoreData.trajectory_inflection.month})</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Stats Row */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-lg border bg-gradient-to-br from-slate-50 to-white dark:from-slate-900/50 dark:to-slate-800/30 p-4 text-center">
          <p className="text-2xl font-bold">{health_history.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Health History</p>
        </div>
        <div className="rounded-lg border bg-gradient-to-br from-slate-50 to-white dark:from-slate-900/50 dark:to-slate-800/30 p-4 text-center">
          <p className="text-2xl font-bold">{current_medications.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Medications</p>
        </div>
        <div className="rounded-lg border bg-gradient-to-br from-slate-50 to-white dark:from-slate-900/50 dark:to-slate-800/30 p-4 text-center">
          <p className="text-2xl font-bold">{recent_labs.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Lab Results</p>
        </div>
        <div className="rounded-lg border bg-gradient-to-br from-red-50 to-amber-50 dark:from-red-950/30 dark:to-amber-950/20 border-amber-200 dark:border-amber-800 p-4 text-center">
          <p className="text-2xl font-bold text-amber-700 dark:text-amber-400">{abnormalCount}</p>
          <p className="text-xs text-muted-foreground mt-1">Abnormal Values</p>
        </div>
      </motion.div>

      {/* Two-Column Body */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Health History & Medications */}
        <div className="space-y-6">
          {/* Health History */}
          <motion.div variants={fadeUp}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-orange-400 to-amber-500 shadow-sm">
                    <ClipboardList className="w-4 h-4 text-white" />
                  </div>
                  Health History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {health_history.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2.5 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-3">{item.duration}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Current Medications */}
          <motion.div variants={fadeUp}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-500 shadow-sm">
                    <Pill className="w-4 h-4 text-white" />
                  </div>
                  Current Medications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-xs text-muted-foreground uppercase tracking-wider">
                        <th className="pb-2 font-medium">Drug</th>
                        <th className="pb-2 font-medium">Dose</th>
                        <th className="pb-2 font-medium">Freq</th>
                        <th className="pb-2 font-medium">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {current_medications.map((med, i) => (
                        <tr key={i} className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="py-2.5 font-medium text-foreground">{med.drug}</td>
                          <td className="py-2.5 text-muted-foreground">{med.dose}</td>
                          <td className="py-2.5 text-muted-foreground capitalize">{med.frequency}</td>
                          <td className="py-2.5 text-muted-foreground text-xs">{med.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column: Recent Labs */}
        <motion.div variants={fadeUp}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 shadow-sm">
                    <FlaskConical className="w-4 h-4 text-white" />
                  </div>
                  Recent Labs
                </CardTitle>
                <Badge variant="secondary" className="text-xs">Jan 2026</Badge>
              </div>
            </CardHeader>
            <CardContent>
              {/* Abnormal alert */}
              <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 mb-4">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  <span className="font-semibold">{abnormalCount} of {recent_labs.length} values</span> outside reference range
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-xs text-muted-foreground uppercase tracking-wider">
                      <th className="pb-2 font-medium">Test</th>
                      <th className="pb-2 font-medium text-right">Value</th>
                      <th className="pb-2 font-medium text-right">Ref</th>
                      <th className="pb-2 font-medium text-center">Flag</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent_labs.map((lab, i) => (
                      <tr
                        key={i}
                        className={`border-b border-border/40 last:border-0 transition-colors ${
                          lab.flag === 'critical'
                            ? 'bg-red-100/60 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-950/30'
                            : lab.flag !== 'normal'
                              ? 'bg-red-50/40 dark:bg-red-950/10 hover:bg-red-50/70 dark:hover:bg-red-950/20'
                              : 'hover:bg-muted/30'
                        }`}
                      >
                        <td className="py-2 text-foreground">{lab.test}</td>
                        <td className="py-2 text-right font-mono">
                          <span className={
                            lab.flag === 'critical' ? 'text-red-700 dark:text-red-400 font-bold' :
                            lab.flag === 'high' ? 'text-red-600 dark:text-red-400 font-semibold' :
                            lab.flag === 'low' ? 'text-blue-600 dark:text-blue-400 font-semibold' :
                            'text-foreground'
                          }>
                            {lab.value}
                          </span>
                          <span className="text-muted-foreground text-xs ml-1">{lab.unit}</span>
                        </td>
                        <td className="py-2 text-right text-xs text-muted-foreground">
                          {formatRefRange(lab.ref_low, lab.ref_high)}
                        </td>
                        <td className="py-2 text-center">
                          <LabFlagBadge flag={lab.flag} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* CTA Banner */}
      <PrismRiskBanner onClick={onNextScreen} />
    </motion.div>
  );
}
