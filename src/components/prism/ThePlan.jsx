import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Stethoscope,
  AlertTriangle,
  FileText,
  Users,
  Calendar,
  ClipboardList,
  Heart,
  BookOpen,
  RotateCcw,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import CopyButton from '@/components/modals/CopyButton';
import { screen5Data } from '@/data/prism-patient-data';

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const { header, urgent_alert, assessment, recommendations, monitoring, ehr_note, patient_summary, evidence_brief } = screen5Data;

const getPriorityColors = (priority) => {
  if (priority <= 2) {
    return {
      border: 'border-rose-200 dark:border-rose-900/50',
      circleFrom: 'from-rose-100/40',
      circleTo: 'to-red-100/40',
      darkCircleFrom: 'dark:from-rose-900/10',
      darkCircleTo: 'dark:to-red-900/10',
      circleFromSm: 'from-rose-50/50',
      circleToSm: 'to-red-50/50',
      darkCircleFromSm: 'dark:from-rose-900/5',
      darkCircleToSm: 'dark:to-red-900/5',
      badge: 'from-rose-500 to-red-600',
    };
  }
  if (priority <= 4) {
    return {
      border: 'border-amber-200 dark:border-amber-900/50',
      circleFrom: 'from-amber-100/40',
      circleTo: 'to-orange-100/40',
      darkCircleFrom: 'dark:from-amber-900/10',
      darkCircleTo: 'dark:to-orange-900/10',
      circleFromSm: 'from-amber-50/50',
      circleToSm: 'to-orange-50/50',
      darkCircleFromSm: 'dark:from-amber-900/5',
      darkCircleToSm: 'dark:to-orange-900/5',
      badge: 'from-amber-500 to-orange-600',
    };
  }
  return {
    border: 'border-emerald-200 dark:border-emerald-900/50',
    circleFrom: 'from-emerald-100/40',
    circleTo: 'to-teal-100/40',
    darkCircleFrom: 'dark:from-emerald-900/10',
    darkCircleTo: 'dark:to-teal-900/10',
    circleFromSm: 'from-emerald-50/50',
    circleToSm: 'to-teal-50/50',
    darkCircleFromSm: 'dark:from-emerald-900/5',
    darkCircleToSm: 'dark:to-teal-900/5',
    badge: 'from-emerald-500 to-teal-600',
  };
};

export default function ThePlan({ onGoToScreen }) {
  const [activeDoc, setActiveDoc] = useState(null);
  const [expandedRecs, setExpandedRecs] = useState(new Set());

  const toggleRec = (priority) => {
    setExpandedRecs((prev) => {
      const next = new Set(prev);
      if (next.has(priority)) {
        next.delete(priority);
      } else {
        next.add(priority);
      }
      return next;
    });
  };

  return (
    <motion.div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6"
      variants={stagger}
      initial="initial"
      animate="animate"
    >
      {/* Page Header */}
      <motion.div variants={fadeUp}>
        <h1 className="text-3xl font-bold tracking-tight">The Plan</h1>
        <p className="text-muted-foreground mt-1">
          Personalized, trajectory-aware care plan
        </p>
      </motion.div>

      {/* Care Plan Header Card */}
      <motion.div variants={fadeUp}>
        <Card className="relative overflow-hidden border-2 border-teal-200 dark:border-teal-900/50">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-teal-100/40 to-cyan-100/40 dark:from-teal-900/10 dark:to-cyan-900/10 rounded-full -translate-y-24 translate-x-24" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-teal-50/50 to-cyan-50/50 dark:from-teal-900/5 dark:to-cyan-900/5 rounded-full translate-y-16 -translate-x-16" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg relative">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 shadow-md">
                <Stethoscope className="w-4 h-4 text-white" />
              </div>
              {header.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="relative space-y-3">
            <p className="text-2xl font-bold">{header.patient_name}</p>
            <p className="text-sm text-muted-foreground">
              Generated {header.generated_date}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {header.grounding}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Urgent Alert Banner */}
      {urgent_alert.present && (
        <motion.div variants={fadeUp}>
          <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="p-1.5 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 shadow-md flex-shrink-0"
            >
              <AlertTriangle className="w-4 h-4 text-white" />
            </motion.div>
            <div>
              <p className="text-sm font-semibold text-amber-700 dark:text-amber-300">
                {urgent_alert.title}
              </p>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                {urgent_alert.message}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Clinical Assessment */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-slate-400 to-gray-500 shadow-sm">
                <FileText className="w-4 h-4 text-white" />
              </div>
              Clinical Assessment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-foreground">
              {assessment}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Priority Recommendations */}
      {recommendations.map((rec) => {
        const colors = getPriorityColors(rec.priority);
        const isExpanded = expandedRecs.has(rec.priority);
        return (
          <motion.div key={rec.priority} variants={fadeUp}>
            <Card className={`relative overflow-hidden border-2 ${colors.border}`}>
              <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${colors.circleFrom} ${colors.circleTo} ${colors.darkCircleFrom} ${colors.darkCircleTo} rounded-full -translate-y-24 translate-x-24`} />
              <div className={`absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br ${colors.circleFromSm} ${colors.circleToSm} ${colors.darkCircleFromSm} ${colors.darkCircleToSm} rounded-full translate-y-16 -translate-x-16`} />
              <CardHeader
                className="cursor-pointer select-none"
                onClick={() => toggleRec(rec.priority)}
              >
                <CardTitle className="flex items-center gap-2 text-lg relative">
                  <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${colors.badge} text-white text-sm font-bold flex items-center justify-center shadow-sm`}>
                    {rec.priority}
                  </div>
                  <span className="flex-1">{rec.title}</span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  </motion.div>
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1 relative">{rec.action}</p>
              </CardHeader>
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <CardContent className="relative space-y-4 pt-0">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {rec.rationale}
                      </p>

                      {/* Peer Evidence Callout */}
                      <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                        <Users className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-blue-700 dark:text-blue-300">
                          {rec.peer_evidence}
                        </p>
                      </div>

                      {/* Target + Timeline */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 rounded-lg bg-muted/50">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider">Target</p>
                          <p className="text-sm font-semibold font-mono mt-1">{rec.target}</p>
                        </div>
                        <div className="p-3 rounded-lg bg-muted/50">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider">Timeline</p>
                          <p className="text-sm font-semibold font-mono mt-1">{rec.timeline}</p>
                        </div>
                      </div>

                      {/* Escalation */}
                      <p className="text-xs text-muted-foreground italic leading-relaxed">
                        {rec.escalation}
                      </p>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        );
      })}

      {/* Monitoring Schedule */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 shadow-sm">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              Monitoring Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground uppercase tracking-wider">
                  <th className="pb-2 font-medium">Timeframe</th>
                  <th className="pb-2 font-medium">Action</th>
                  <th className="pb-2 font-medium hidden sm:table-cell">Reason</th>
                </tr>
              </thead>
              <tbody>
                {monitoring.map((item, i) => (
                  <tr key={i} className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="py-2.5 font-mono font-semibold text-foreground whitespace-nowrap pr-4">
                      {item.timeframe}
                    </td>
                    <td className="py-2.5 text-foreground pr-4">{item.action}</td>
                    <td className="py-2.5 text-muted-foreground text-xs hidden sm:table-cell">
                      {item.reason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </motion.div>

      {/* Documentation Actions */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* EHR Clinical Note */}
        <button onClick={() => setActiveDoc('ehr')} className="w-full group cursor-pointer text-left">
          <div className="relative overflow-hidden rounded-xl border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 dark:from-blue-950/30 dark:via-indigo-950/20 dark:to-blue-950/30 px-5 py-4 flex items-center gap-4 transition-all duration-300 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-lg hover:shadow-blue-100 dark:hover:shadow-blue-900/20">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100/40 dark:bg-blue-800/10 rounded-full -translate-y-20 translate-x-20" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-100/40 dark:bg-indigo-800/10 rounded-full translate-y-12 -translate-x-12" />
            <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-md flex-shrink-0">
              <ClipboardList className="w-5 h-5 text-white" />
            </div>
            <div className="relative">
              <p className="text-sm font-semibold text-blue-800 dark:text-blue-200">EHR Clinical Note</p>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">Copy-ready for Epic/Cerner</p>
            </div>
          </div>
        </button>

        {/* Patient Summary */}
        <button onClick={() => setActiveDoc('patient')} className="w-full group cursor-pointer text-left">
          <div className="relative overflow-hidden rounded-xl border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-r from-emerald-50 via-green-50 to-emerald-50 dark:from-emerald-950/30 dark:via-green-950/20 dark:to-emerald-950/30 px-5 py-4 flex items-center gap-4 transition-all duration-300 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-lg hover:shadow-emerald-100 dark:hover:shadow-emerald-900/20">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-100/40 dark:bg-emerald-800/10 rounded-full -translate-y-20 translate-x-20" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-100/40 dark:bg-green-800/10 rounded-full translate-y-12 -translate-x-12" />
            <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 shadow-md flex-shrink-0">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div className="relative">
              <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">Patient Summary</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">Plain-language letter</p>
            </div>
          </div>
        </button>

        {/* Evidence Brief */}
        <button onClick={() => setActiveDoc('evidence')} className="w-full group cursor-pointer text-left">
          <div className="relative overflow-hidden rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-gradient-to-r from-violet-50 via-purple-50 to-violet-50 dark:from-violet-950/30 dark:via-purple-950/20 dark:to-violet-950/30 px-5 py-4 flex items-center gap-4 transition-all duration-300 hover:border-violet-400 dark:hover:border-violet-600 hover:shadow-lg hover:shadow-violet-100 dark:hover:shadow-violet-900/20">
            <div className="absolute top-0 right-0 w-40 h-40 bg-violet-100/40 dark:bg-violet-800/10 rounded-full -translate-y-20 translate-x-20" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-100/40 dark:bg-purple-800/10 rounded-full translate-y-12 -translate-x-12" />
            <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 shadow-md flex-shrink-0">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div className="relative">
              <p className="text-sm font-semibold text-violet-800 dark:text-violet-200">Evidence Brief</p>
              <p className="text-xs text-violet-600 dark:text-violet-400 mt-0.5">30-second reference</p>
            </div>
          </div>
        </button>
      </motion.div>

      {/* Documentation Dialogs */}
      <Dialog open={activeDoc === 'ehr'} onOpenChange={(open) => !open && setActiveDoc(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>EHR Clinical Note</DialogTitle>
            <DialogDescription>Copy-ready assessment and plan for Epic/Cerner</DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto rounded-lg bg-muted/50 p-4">
            <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">{ehr_note}</pre>
          </div>
          <DialogFooter>
            <CopyButton text={ehr_note} label="Copy to Clipboard" />
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDoc === 'patient'} onOpenChange={(open) => !open && setActiveDoc(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Patient Summary Letter</DialogTitle>
            <DialogDescription>Plain-language summary for the patient</DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto rounded-lg bg-muted/50 p-4">
            <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">{patient_summary}</pre>
          </div>
          <DialogFooter>
            <CopyButton text={patient_summary} label="Copy to Clipboard" />
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDoc === 'evidence'} onOpenChange={(open) => !open && setActiveDoc(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Evidence Brief</DialogTitle>
            <DialogDescription>PRISM risk assessment summary with peer cohort evidence</DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto rounded-lg bg-muted/50 p-4">
            <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">{evidence_brief}</pre>
          </div>
          <DialogFooter>
            <CopyButton text={evidence_brief} label="Copy to Clipboard" />
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Start Over Footer */}
      <motion.button
        variants={fadeUp}
        onClick={() => onGoToScreen(1)}
        className="w-full group cursor-pointer"
      >
        <div className="relative overflow-hidden rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-gradient-to-r from-slate-50 via-gray-50 to-slate-50 dark:from-slate-950/30 dark:via-gray-950/20 dark:to-slate-950/30 px-6 py-5 flex items-center justify-between transition-all duration-300 hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-lg hover:shadow-slate-100 dark:hover:shadow-slate-900/20">
          <div className="absolute top-0 right-0 w-40 h-40 bg-slate-100/40 dark:bg-slate-800/10 rounded-full -translate-y-20 translate-x-20" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gray-100/40 dark:bg-gray-800/10 rounded-full translate-y-12 -translate-x-12" />
          <div className="relative flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-slate-400 to-gray-500 shadow-md">
              <RotateCcw className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-base font-semibold text-slate-800 dark:text-slate-200">Start Over</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Return to patient chart</p>
            </div>
          </div>
          <ChevronRight className="relative w-5 h-5 text-slate-600 dark:text-slate-400 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </motion.button>
    </motion.div>
  );
}
