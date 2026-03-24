import { motion } from 'framer-motion';
import { User, Calendar, Stethoscope } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { screen1Data } from '@/data/prism-patient-data';
import PrismRiskBanner from './PrismRiskBanner';

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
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
      <Badge className="bg-red-100 text-red-700 border-red-200 text-[11px] px-1.5 py-0">
        HIGH
      </Badge>
    );
  }
  if (flag === 'low') {
    return (
      <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-[11px] px-1.5 py-0">
        LOW
      </Badge>
    );
  }
  return (
    <span className="text-[11px] text-muted-foreground">Normal</span>
  );
}

export default function PatientChart({ onNextScreen }) {
  const { patient, active_problems, current_medications, recent_labs } = screen1Data;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Patient Header */}
      <motion.div {...fadeIn} transition={{ duration: 0.4 }}>
        <Card className="border-border/60">
          <CardContent className="pt-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <User className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-foreground">{patient.name}</h1>
                  <p className="text-sm text-muted-foreground">
                    {patient.age}yo {patient.sex}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:ml-auto">
                <Badge variant="outline" className="text-xs font-normal">BMI {patient.bmi}</Badge>
                <Badge variant="outline" className="text-xs font-normal">{patient.menopausal_status} ({patient.menopause_type})</Badge>
                <Badge variant="outline" className="text-xs font-normal">Menopause age {patient.menopause_age}</Badge>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground border-t pt-3">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Last visit: {patient.last_visit}
              </span>
              <span className="flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5" />
                PCP: {patient.pcp}
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Two-Column Body */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Problems & Medications */}
        <div className="space-y-6">
          {/* Active Problems */}
          <motion.div {...fadeIn} transition={{ duration: 0.4, delay: 0.15 }}>
            <Card className="border-border/60">
              <CardHeader className="pb-0">
                <CardTitle className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Active Problems
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {active_problems.map((problem, i) => (
                    <li key={i} className="flex items-start justify-between text-sm border-l-2 border-muted-foreground/20 pl-3 py-0.5">
                      <span className="text-foreground">{problem.name}</span>
                      <span className="text-muted-foreground text-xs whitespace-nowrap ml-3">{problem.date}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          {/* Current Medications */}
          <motion.div {...fadeIn} transition={{ duration: 0.4, delay: 0.3 }}>
            <Card className="border-border/60">
              <CardHeader className="pb-0">
                <CardTitle className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Current Medications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-xs text-muted-foreground">
                        <th className="pb-2 font-medium">Drug</th>
                        <th className="pb-2 font-medium">Dose</th>
                        <th className="pb-2 font-medium">Freq</th>
                        <th className="pb-2 font-medium">Start</th>
                      </tr>
                    </thead>
                    <tbody>
                      {current_medications.map((med, i) => (
                        <tr key={i} className="border-b border-border/40 last:border-0">
                          <td className="py-2 font-medium text-foreground">{med.drug}</td>
                          <td className="py-2 text-muted-foreground">{med.dose}</td>
                          <td className="py-2 text-muted-foreground capitalize">{med.frequency}</td>
                          <td className="py-2 text-muted-foreground text-xs">{med.start}</td>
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
        <motion.div {...fadeIn} transition={{ duration: 0.4, delay: 0.2 }}>
          <Card className="border-border/60">
            <CardHeader className="pb-0">
              <CardTitle className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Recent Labs
                <span className="ml-2 text-xs font-normal text-muted-foreground/70">Nov 2025</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-xs text-muted-foreground">
                      <th className="pb-2 font-medium">Test</th>
                      <th className="pb-2 font-medium text-right">Value</th>
                      <th className="pb-2 font-medium text-right">Ref Range</th>
                      <th className="pb-2 font-medium text-center">Flag</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent_labs.map((lab, i) => (
                      <tr key={i} className="border-b border-border/40 last:border-0">
                        <td className="py-2 text-foreground">{lab.test}</td>
                        <td className="py-2 text-right font-mono">
                          <span className={
                            lab.flag === 'high' ? 'text-red-600 font-medium' :
                            lab.flag === 'low' ? 'text-blue-600 font-medium' :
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
    </div>
  );
}
