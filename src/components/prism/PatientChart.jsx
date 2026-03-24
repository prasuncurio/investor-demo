import { motion } from 'framer-motion';
import { User, Calendar, Stethoscope, FileText, Pill, FlaskConical, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { screen1Data } from '@/data/prism-patient-data';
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
  if (hasLow && hasHigh) return `${ref_low} – ${ref_high}`;
  if (!hasLow && hasHigh) return `< ${ref_high}`;
  if (hasLow && !hasHigh) return `> ${ref_low}`;
  return '—';
}

function LabFlagBadge({ flag }) {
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

export default function PatientChart({ onNextScreen }) {
  const { patient, active_problems, current_medications, recent_labs } = screen1Data;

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
                  <h2 className="text-2xl font-bold tracking-tight">{patient.name}</h2>
                  <p className="text-muted-foreground">
                    {patient.age} yo · {patient.sex}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:ml-auto">
                <Badge className="bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/30 dark:text-teal-200 dark:border-teal-800">
                  BMI {patient.bmi}
                </Badge>
                <Badge className="bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-200 dark:border-purple-800">
                  {patient.menopausal_status} ({patient.menopause_type})
                </Badge>
                <Badge className="bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-200 dark:border-amber-800">
                  Menopause age {patient.menopause_age}
                </Badge>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground border-t pt-4">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-600" />
                Last visit: <span className="font-medium text-foreground">{patient.last_visit}</span>
              </span>
              <span className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-teal-600" />
                PCP: <span className="font-medium text-foreground">{patient.pcp}</span>
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Stats Row */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-lg border bg-gradient-to-br from-slate-50 to-white dark:from-slate-900/50 dark:to-slate-800/30 p-4 text-center">
          <p className="text-2xl font-bold">{active_problems.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Active Problems</p>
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
        {/* Left Column: Problems & Medications */}
        <div className="space-y-6">
          {/* Active Problems */}
          <motion.div variants={fadeUp}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-orange-400 to-amber-500 shadow-sm">
                    <FileText className="w-4 h-4 text-white" />
                  </div>
                  Active Problems
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {active_problems.map((problem, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2.5 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                        <span className="text-sm font-medium">{problem.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-3">{problem.date}</span>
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
                        <th className="pb-2 font-medium">Start</th>
                      </tr>
                    </thead>
                    <tbody>
                      {current_medications.map((med, i) => (
                        <tr key={i} className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="py-2.5 font-medium text-foreground">{med.drug}</td>
                          <td className="py-2.5 text-muted-foreground">{med.dose}</td>
                          <td className="py-2.5 text-muted-foreground capitalize">{med.frequency}</td>
                          <td className="py-2.5 text-muted-foreground text-xs">{med.start}</td>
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
                <Badge variant="secondary" className="text-xs">Nov 2025</Badge>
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
                          lab.flag !== 'normal'
                            ? 'bg-red-50/40 dark:bg-red-950/10 hover:bg-red-50/70 dark:hover:bg-red-950/20'
                            : 'hover:bg-muted/30'
                        }`}
                      >
                        <td className="py-2 text-foreground">{lab.test}</td>
                        <td className="py-2 text-right font-mono">
                          <span className={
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

      {/* PRISM Risk Assessment CTA */}
      <PrismRiskBanner onClick={onNextScreen} />
    </motion.div>
  );
}
