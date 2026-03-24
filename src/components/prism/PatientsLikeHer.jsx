import { motion } from 'framer-motion';
import {
  Calendar,
  Target,
  Database,
  Stethoscope,
  ChevronRight,
  AlertCircle,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { screen4Data } from '@/data/prism-patient-data';

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const { care_cadence, milestones, provenance } = screen4Data;

const achievementColor = (value) => {
  if (value > 60) return 'text-emerald-600 dark:text-emerald-400';
  if (value >= 30) return 'text-amber-600 dark:text-amber-400';
  return 'text-rose-600 dark:text-rose-400';
};

const timePoints = [
  { key: 'at_3mo', label: '3 mo' },
  { key: 'at_6mo', label: '6 mo' },
  { key: 'at_12mo', label: '12 mo' },
  { key: 'at_24mo', label: '24 mo' },
];

export default function PatientsLikeHer({ onGoToScreen }) {
  return (
    <motion.div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6"
      variants={stagger}
      initial="initial"
      animate="animate"
    >
      {/* Page Header */}
      <motion.div variants={fadeUp}>
        <h1 className="text-3xl font-bold tracking-tight">Patients Like Her</h1>
        <p className="text-muted-foreground mt-1">
          Evidence from 2,174 patients with matching phenotype and trajectory pattern
        </p>
      </motion.div>

      {/* Section 1: Care Cadence */}
      <motion.div variants={fadeUp}>
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-100/40 to-indigo-100/40 dark:from-blue-900/10 dark:to-indigo-900/10 rounded-full -translate-y-24 translate-x-24" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-900/5 dark:to-indigo-900/5 rounded-full translate-y-16 -translate-x-16" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg relative">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-500 shadow-sm">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              Care Cadence
            </CardTitle>
            <p className="text-sm text-muted-foreground relative">
              {care_cadence.trajectory_group}
            </p>
          </CardHeader>
          <CardContent className="relative">
            {/* Desktop table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-xs text-muted-foreground uppercase tracking-wider">
                    <th className="pb-2 font-medium pr-4">Intervention</th>
                    <th className="pb-2 font-medium text-center px-2 hidden sm:table-cell">3 mo</th>
                    <th className="pb-2 font-medium text-center px-2 hidden sm:table-cell">6 mo</th>
                    <th className="pb-2 font-medium text-center px-2 hidden sm:table-cell">12 mo</th>
                    <th className="pb-2 font-medium text-center px-2 hidden sm:table-cell">Median</th>
                    <th className="pb-2 font-medium text-right pl-4">Patient Status</th>
                  </tr>
                </thead>
                <tbody>
                  {care_cadence.interventions.map((item, i) => (
                    <motion.tr
                      key={item.name}
                      className={`border-b border-border/40 last:border-0 transition-colors ${
                        item.patient_gap
                          ? 'bg-amber-50/80 dark:bg-amber-950/20'
                          : 'hover:bg-muted/30'
                      }`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                    >
                      <td className="py-3 font-medium text-foreground pr-4">
                        <div className="flex items-center gap-2">
                          {item.patient_gap && (
                            <motion.div
                              animate={{ scale: [1, 1.15, 1] }}
                              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            >
                              <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                            </motion.div>
                          )}
                          <span>{item.name}</span>
                        </div>
                      </td>
                      <td className="py-3 text-center px-2 hidden sm:table-cell">
                        {item.pct_at_index != null ? (
                          <Badge className="bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-200 dark:border-blue-800 text-xs">
                            {item.pct_at_index}% at index
                          </Badge>
                        ) : item.pct_by_3mo != null ? (
                          <PctBar value={item.pct_by_3mo} delay={0.4 + i * 0.08} />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="py-3 text-center px-2 hidden sm:table-cell">
                        {item.pct_by_6mo != null ? (
                          <PctBar value={item.pct_by_6mo} delay={0.5 + i * 0.08} />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="py-3 text-center px-2 hidden sm:table-cell">
                        {item.pct_by_12mo != null ? (
                          <PctBar value={item.pct_by_12mo} delay={0.6 + i * 0.08} />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="py-3 text-center px-2 hidden sm:table-cell">
                        {item.median_time != null ? (
                          <span className="text-xs font-mono text-muted-foreground">
                            {item.median_time} mo
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="py-3 text-right pl-4">
                        {item.patient_gap ? (
                          <Badge className="bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-200 dark:border-amber-800 text-xs">
                            {item.patient_status}
                          </Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">{item.patient_status}</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Gap callout */}
            <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 mt-4">
              <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-amber-700 dark:text-amber-300 font-medium">
                52% of similar patients had statin intensification by 12 months — Sarah has had none at 8 months.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Section 2: Milestone Achievement */}
      <motion.div variants={fadeUp}>
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-emerald-100/40 to-teal-100/40 dark:from-emerald-900/10 dark:to-teal-900/10 rounded-full -translate-y-24 translate-x-24" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-900/5 dark:to-teal-900/5 rounded-full translate-y-16 -translate-x-16" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg relative">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 shadow-sm">
                <Target className="w-4 h-4 text-white" />
              </div>
              Milestone Achievement
            </CardTitle>
          </CardHeader>
          <CardContent className="relative space-y-4">
            {/* Desktop matrix table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-xs text-muted-foreground uppercase tracking-wider">
                    <th className="pb-2 font-medium pr-4">Target</th>
                    {timePoints.map((tp) => (
                      <th key={tp.key} className="pb-2 font-medium text-center px-3">
                        {tp.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {milestones.targets.map((target, i) => (
                    <motion.tr
                      key={target.name}
                      className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                    >
                      <td className="py-3 font-medium text-foreground pr-4 min-w-[180px]">
                        {target.name}
                      </td>
                      {timePoints.map((tp) => {
                        const cell = target[tp.key];
                        return (
                          <td key={tp.key} className="py-3 text-center px-3">
                            <div className="flex flex-col items-center">
                              <span className={`text-base font-bold font-mono ${achievementColor(cell.at_target)}`}>
                                {cell.at_target}%
                              </span>
                              <span className="text-[10px] text-muted-foreground">
                                {cell.monitored}% monitored
                              </span>
                            </div>
                          </td>
                        );
                      })}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Explanatory note */}
            <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50">
              <CheckCircle2 className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                {milestones.note}
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Section 3: Data Provenance */}
      <motion.div variants={fadeUp}>
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-slate-100/40 to-gray-100/40 dark:from-slate-900/10 dark:to-gray-900/10 rounded-full -translate-y-24 translate-x-24" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-slate-50/50 to-gray-50/50 dark:from-slate-900/5 dark:to-gray-900/5 rounded-full translate-y-16 -translate-x-16" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg relative">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-slate-400 to-gray-500 shadow-sm">
                <Database className="w-4 h-4 text-white" />
              </div>
              Data Provenance
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Cohort</p>
                <p className="text-sm font-semibold font-mono mt-1">{provenance.cohort_description}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Patients</p>
                <p className="text-2xl font-bold font-mono mt-1">{provenance.cohort_size.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Source</p>
                <p className="text-sm font-semibold font-mono mt-1">{provenance.data_source}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Follow-up</p>
                <p className="text-sm font-semibold font-mono mt-1">{provenance.follow_up}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Model Performance</p>
                <p className="text-sm font-semibold font-mono mt-1">{provenance.model_performance}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Population</p>
                <p className="text-sm font-semibold font-mono mt-1">{provenance.cohort_total}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* CTA: Generate Care Plan */}
      <motion.button variants={fadeUp} onClick={() => onGoToScreen(5)} className="w-full group cursor-pointer">
        <div className="relative overflow-hidden rounded-xl border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-r from-emerald-50 via-green-50 to-emerald-50 dark:from-emerald-950/30 dark:via-green-950/20 dark:to-emerald-950/30 px-6 py-5 flex items-center justify-between transition-all duration-300 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-lg hover:shadow-emerald-100 dark:hover:shadow-emerald-900/20">
          <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-100/40 dark:bg-emerald-800/10 rounded-full -translate-y-20 translate-x-20" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-100/40 dark:bg-green-800/10 rounded-full translate-y-12 -translate-x-12" />
          <div className="relative flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 shadow-md">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-base font-semibold text-emerald-800 dark:text-emerald-200">Generate Care Plan</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">Create a personalized treatment recommendation</p>
            </div>
          </div>
          <ChevronRight className="relative w-5 h-5 text-emerald-600 dark:text-emerald-400 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </motion.button>
    </motion.div>
  );
}

function PctBar({ value, delay = 0 }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs font-mono font-semibold">{value}%</span>
      <div className="w-full max-w-[60px] h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ delay, duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
