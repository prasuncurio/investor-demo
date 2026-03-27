import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Stethoscope,
  AlertTriangle,
  Heart,
  Activity,
  Wind,
  Droplets,
  Users,
  Calendar,
  ClipboardList,
  BookOpen,
  RotateCcw,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  ShieldAlert,
  Salad,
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
import { carePlanFullData } from '@/data/nari-patient-data';

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const { header, urgent_alert, towers, hrt_note, lifestyle, trajectory_outlook, monitoring, exports } = carePlanFullData;

const iconMap = {
  Heart,
  Activity,
  Wind,
  AlertTriangle,
  Droplets,
};

const getTowerColors = (urgency) => {
  if (urgency === 'critical') {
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
  if (urgency === 'high') {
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

function TowerCard({ tower, isExpanded, onToggle }) {
  const colors = getTowerColors(tower.urgency);
  const Icon = iconMap[tower.icon];

  return (
    <Card className={`relative overflow-hidden border-2 ${colors.border}`}>
      <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${colors.circleFrom} ${colors.circleTo} ${colors.darkCircleFrom} ${colors.darkCircleTo} rounded-full -translate-y-24 translate-x-24`} />
      <div className={`absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br ${colors.circleFromSm} ${colors.circleToSm} ${colors.darkCircleFromSm} ${colors.darkCircleToSm} rounded-full translate-y-16 -translate-x-16`} />
      <CardHeader className="cursor-pointer select-none" onClick={onToggle}>
        <CardTitle className="flex items-center gap-2 text-lg relative">
          <div className={`p-1.5 rounded-lg bg-gradient-to-br ${colors.badge} shadow-sm`}>
            <Icon className="w-4 h-4 text-white" />
          </div>
          <span className="flex-1">
            {tower.domain}
            {tower.urgency === 'critical' && (
              <span className="ml-2 inline-flex items-center bg-red-200 dark:bg-red-900/40 text-red-900 dark:text-red-200 border border-red-300 dark:border-red-700 text-[11px] px-2 py-0.5 rounded-md shadow-sm font-bold uppercase">
                Urgent
              </span>
            )}
          </span>
          <span className="text-xs text-muted-foreground font-normal whitespace-nowrap">SHAP {tower.shap_rank}</span>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          </motion.div>
        </CardTitle>
      </CardHeader>

      <CardContent className="relative space-y-4 pt-0">
        {/* ACTION PLAN — always visible */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-2">Action Plan</p>
          <ul className="space-y-1.5">
            {tower.action_plan.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
                <div>
                  <span className={item.highlight ? 'font-semibold text-red-700 dark:text-red-300' : 'font-medium text-foreground'}>
                    {item.action}
                  </span>
                  <span className="text-muted-foreground"> — {item.detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ESCALATION — always visible */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1.5">Escalation Triggers</p>
          {tower.escalation.map((esc, i) => (
            <p key={i} className="text-xs text-muted-foreground italic leading-relaxed">
              {esc}
            </p>
          ))}
        </div>
      </CardContent>

      {/* Collapsible Trajectory & Details */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <CardContent className="relative space-y-4 pt-0 border-t border-border/40 mt-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium pt-3">Trajectory & Details</p>

              {/* Trajectory */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Trajectory</p>
                <p className="text-sm leading-relaxed text-foreground">{tower.trajectory}</p>
              </div>

              {/* Current Position */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Current Position</p>
                <p className="text-sm text-muted-foreground">{tower.current_position}</p>
              </div>

              {/* Gap Analysis */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Gap Analysis</p>
                {tower.gap_analysis.map((g, i) => (
                  <div key={i} className="bg-muted/50 p-3 rounded-lg">
                    <p className="text-xs font-semibold text-foreground">{g.gap}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{g.detail}</p>
                  </div>
                ))}
              </div>

              {/* Peer Data */}
              <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                <Users className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-blue-700 dark:text-blue-300">{tower.peer_data}</p>
              </div>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export default function NariCarePlan({ onGoToScreen }) {
  const [expandedTowers, setExpandedTowers] = useState(new Set());
  const [activeDoc, setActiveDoc] = useState(null);
  const [lifestyleExpanded, setLifestyleExpanded] = useState(false);

  const toggleTower = (id) => {
    setExpandedTowers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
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
        <h1 className="text-3xl font-bold tracking-tight">Enhanced Care Plan</h1>
        <p className="text-muted-foreground mt-1">
          Trajectory-aware, peer-grounded action plan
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

      {/* Urgent Alert Banner — Critical (red) */}
      {urgent_alert.present && (
        <motion.div variants={fadeUp}>
          <div className="flex items-start gap-3 p-3 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="p-1.5 rounded-lg bg-gradient-to-br from-red-500 to-rose-600 shadow-md flex-shrink-0"
            >
              <AlertTriangle className="w-4 h-4 text-white" />
            </motion.div>
            <div>
              <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                {urgent_alert.title}
              </p>
              <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                {urgent_alert.message}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* HRT Contraindication Warning */}
      <motion.div variants={fadeUp}>
        <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 shadow-md flex-shrink-0">
            <ShieldAlert className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-amber-700 dark:text-amber-300">
              {hrt_note.title}
            </p>
            <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
              {hrt_note.message}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Action Plan Towers — 2x2 grid for towers 1-4 */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {towers.slice(0, 4).map((tower) => (
          <TowerCard
            key={tower.id}
            tower={tower}
            isExpanded={expandedTowers.has(tower.id)}
            onToggle={() => toggleTower(tower.id)}
          />
        ))}
      </motion.div>

      {/* Tower 5 — full width */}
      {towers[4] && (
        <motion.div variants={fadeUp}>
          <TowerCard
            tower={towers[4]}
            isExpanded={expandedTowers.has(towers[4].id)}
            onToggle={() => toggleTower(towers[4].id)}
          />
        </motion.div>
      )}

      {/* Lifestyle Section */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader className="cursor-pointer select-none" onClick={() => setLifestyleExpanded(!lifestyleExpanded)}>
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-green-500 shadow-sm">
                <Salad className="w-4 h-4 text-white" />
              </div>
              <span className="flex-1">Lifestyle Optimization</span>
              <motion.div
                animate={{ rotate: lifestyleExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              </motion.div>
            </CardTitle>
          </CardHeader>
          <AnimatePresence initial={false}>
            {lifestyleExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <CardContent className="space-y-3 pt-0">
                  {lifestyle.map((l, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-foreground">{l.item}:</span>{' '}
                        <span className="text-muted-foreground">{l.detail}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* Trajectory Outlook */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 shadow-sm">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              Trajectory Outlook
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-red-50 dark:bg-red-950/20 p-3 rounded-lg">
              <p className="text-sm">
                <span className="font-bold text-red-700 dark:text-red-300">{trajectory_outlook.without_intervention.percentage}</span>
                <span className="text-red-700 dark:text-red-300 ml-1">of peers without intervention {trajectory_outlook.without_intervention.description}</span>
              </p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-950/20 p-3 rounded-lg">
              <p className="text-sm">
                <span className="font-bold text-emerald-700 dark:text-emerald-300">{trajectory_outlook.with_intervention.percentage}</span>
                <span className="text-emerald-700 dark:text-emerald-300 ml-1">of peers with aggressive management {trajectory_outlook.with_intervention.description}</span>
              </p>
            </div>
            <p className="text-sm text-muted-foreground">{trajectory_outlook.context}</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Monitoring Timeline */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 shadow-sm">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              Unified Monitoring Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground uppercase tracking-wider">
                  <th className="pb-2 font-medium">Timeframe</th>
                  <th className="pb-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {monitoring.map((item, i) => (
                  <tr key={i} className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors align-top">
                    <td className="py-2.5 font-mono font-semibold text-foreground whitespace-nowrap pr-4">
                      {item.timeframe}
                    </td>
                    <td className="py-2.5 text-foreground">
                      <ul className="space-y-0.5">
                        {item.actions.map((action, j) => (
                          <li key={j} className="flex items-start gap-1.5 text-sm">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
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
            <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">{exports.ehr_note}</pre>
          </div>
          <DialogFooter>
            <CopyButton text={exports.ehr_note} label="Copy to Clipboard" />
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
            <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">{exports.patient_summary}</pre>
          </div>
          <DialogFooter>
            <CopyButton text={exports.patient_summary} label="Copy to Clipboard" />
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDoc === 'evidence'} onOpenChange={(open) => !open && setActiveDoc(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Evidence Brief</DialogTitle>
            <DialogDescription>Narii AI™ risk assessment summary with peer cohort evidence</DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto rounded-lg bg-muted/50 p-4">
            <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">{exports.evidence_brief}</pre>
          </div>
          <DialogFooter>
            <CopyButton text={exports.evidence_brief} label="Copy to Clipboard" />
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
