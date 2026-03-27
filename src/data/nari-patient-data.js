// Static data for Nari AI™ 4-screen clinical decision support demo
// Source of truth: docs/clinical-decision-prompt.md + docs/nari-demo-spec.md
// Patient 3 (NFER_PID 56001251) — 45F, BMI 34.1, Active Smoker, Hysterectomy
// SHAP values sourced from clinical-decision-prompt.md AI CV risk model (152,184 women)

export const patientData = {
  name: "Maria Santos",
  age: 45,
  sex: "Female",
  race: "White",
  bmi: 34.1,
  bp: "157/113",
  systolic_bp: 157,
  diastolic_bp: 113,
  smoking_status: "Active Smoker",
  surgical_history: "Hysterectomy",
  last_visit: "January 8, 2026",
  pcp: "Dr. Mark Dente",
  mace_event_years: 0.9,

  health_history: [
    { name: "Smoking", duration: "25 months", detail: "6 encounters" },
    { name: "Hypertension", duration: "23 months", detail: "12 encounters, uncontrolled" },
    { name: "Dyslipidemia", duration: "23 months", detail: "8 encounters, therapeutic inertia" },
    { name: "Obesity, Class I", duration: "20 months", detail: "BMI 34.1" },
    { name: "Type 2 Diabetes", duration: "2 months", detail: "1 encounter, untreated" },
    { name: "Hysterectomy", duration: "Surgical history", detail: "Complete" },
  ],

  current_medications: [
    { drug: "Atorvastatin", dose: "20mg", frequency: "daily", duration: "23 months" },
    { drug: "Valsartan", dose: "80mg", frequency: "daily", duration: "4 months" },
    { drug: "Hydrochlorothiazide", dose: "12.5mg", frequency: "daily", duration: "23 months" },
  ],

  recent_labs: [
    { test: "LDL Cholesterol", value: 186, unit: "mg/dL", ref_low: 0, ref_high: 100, flag: "high" },
    { test: "Non-HDL Cholesterol", value: 244, unit: "mg/dL", ref_low: 0, ref_high: 130, flag: "high" },
    { test: "Triglycerides", value: 289, unit: "mg/dL", ref_low: 0, ref_high: 150, flag: "high" },
    { test: "HDL Cholesterol", value: 46, unit: "mg/dL", ref_low: 50, ref_high: 999, flag: "low" },
    { test: "eGFR", value: 26, unit: "mL/min", ref_low: 90, ref_high: 999, flag: "critical" },
    { test: "Glucose", value: 100, unit: "mg/dL", ref_low: 70, ref_high: 100, flag: "normal" },
    { test: "Creatinine", value: 0.8, unit: "mg/dL", ref_low: 0.6, ref_high: 1.1, flag: "normal" },
    { test: "TSH", value: 0.5, unit: "mIU/L", ref_low: 0.4, ref_high: 4.0, flag: "normal" },
  ],

  // Pre-index lab trajectories (2-year lookback)
  lab_trajectories: {
    ldl: { from: 196, to: 186, period: "100mo to 23mo ago", trend: "decreasing", measurements: 10, range: "168\u2013227" },
    total_cholesterol: { from: 262, to: 290, period: "126mo to 23mo ago", trend: "stable", measurements: 16, range: "171\u2013340" },
    hdl: { from: 37, to: 46, period: "126mo to 23mo ago", trend: "stable", measurements: 16, range: "36\u201346" },
    triglycerides: { from: 376, to: 289, period: "100mo to 23mo ago", trend: "stable", measurements: 9, range: "236\u2013379" },
    hba1c: { from: 5.9, to: 5.9, period: "84mo ago", trend: "stable", measurements: 2, range: "5.9\u20135.9" },
    creatinine: { from: 0.7, to: 0.8, period: "129mo to 4mo ago", trend: "stable", measurements: 14, range: "0.7\u20130.9" },
    egfr: { from: 70, to: 85, period: "23mo to 4mo ago", trend: "increasing", measurements: 3, range: "70\u201387" },
  },
};

export const riskScoreData = {
  pce: {
    score: 5.2,
    category: "Borderline",
    label: "Standard (PCE)",
  },
  nari: {
    score: 18.7,
    category: "High Risk",
    label: "Nari AI\u2122 Enhanced",
  },
  why_difference: "Standard calculators miss treatment trajectory patterns, comorbidity interactions, and longitudinal risk acceleration. Nari AI\u2122 analyzes 2-year clinical trajectories, medication response patterns, and sex-specific phenotype matching across 152,184 women to reveal hidden risk.",

  // SHAP risk drivers from AI CV risk model (docs/clinical-decision-prompt.md)
  // Combined related factors; SHAP values summed for grouped domains
  shap_factors: [
    { name: "Hypertension", shap: -1.5287, severity: "critical", detail: "BP 157/113, 23mo uncontrolled; HCTZ + ARB inadequate at eGFR 26" },
    { name: "Lipid Metabolism & Treatment", shap: -0.6690, severity: "high", detail: "LDL 186, TG 289, HDL 46; atorvastatin 20mg \u00d7 23mo with no response" },
    { name: "Smoking", shap: -0.3310, severity: "high", detail: "Active smoker, 25 months" },
    { name: "Kidney Function", shap: -0.0392, severity: "moderate", detail: "eGFR 26 (was 85 four months ago)" },
    { name: "Diabetes Treatment", shap: -0.0036, severity: "moderate", detail: "T2D diagnosed 2mo ago, untreated" },
  ],
  risk_trajectory: [
    { month: "Aug 2024", score: 8.1, label: "Baseline" },
    { month: "Sep 2024", score: 8.4 },
    { month: "Oct 2024", score: 9.2 },
    { month: "Nov 2024", score: 10.1, label: "eGFR decline starts" },
    { month: "Dec 2024", score: 11.8 },
    { month: "Jan 2025", score: 13.5, label: "HTN uncontrolled" },
    { month: "Feb 2025", score: 15.2 },
    { month: "Mar 2025", score: 16.8, label: "Diabetes diagnosed" },
    { month: "Apr 2025", score: 17.4 },
    { month: "May 2025", score: 18.1 },
    { month: "Jun 2025", score: 18.7, label: "Current" },
  ],
  trajectory_inflection: {
    month: "Nov 2024",
    annotation: "Risk acceleration begins \u2014 eGFR crash detected",
  },
};

export const cohortData = {
  total_population: 152184,
  description: "women from Mayo Clinic longitudinal dataset",
  data_source: "Mayo Clinic",

  // Static phenotype
  static_phenotype: {
    name: "Dyslipidemia, Treated",
    n: 5763,
    mace_rate_5yr: 4.97,
    description: "Defined by lipid treatment as dominant SHAP theme",
  },

  // Temporal risk state
  temporal_state: {
    name: "Moderate-Risk B (Actively Managed)",
    n: 533,
    mace_rate: 4.7,
    description: "Determined by AI model analyzing medication patterns, lab trajectories, and diagnosis accumulation",
  },

  // Medication prevalence in phenotype
  medication_prevalence: {
    statin_ever: 100.0,
    statin_current: 44.5,
    antihypertensive_ever: 47.1,
    antihypertensive_current: 23.4,
    hrt_ever: 10.8,
    hrt_current: 4.6,
    metformin_ever: 24.2,
    metformin_current: 12.0,
    aspirin_ever: 4.3,
  },

  // Antihypertensive subclasses in phenotype
  antihypertensive_subclasses: {
    ace_inhibitor: 19.1,
    arb: 9.6,
    beta_blocker: 15.9,
    ccb: 7.1,
    diuretic: 15.9,
  },

  // Target achievement at 12 months in peer group
  target_achievement_12mo: [
    { target: "LDL < 100", tested_pct: 55.9, achieved_of_tested: 63.4, achieved_of_all: 35.5 },
    { target: "LDL < 70", tested_pct: 55.9, achieved_of_tested: 25.8, achieved_of_all: 14.4 },
    { target: "Total Cholesterol < 200", tested_pct: 59.3, achieved_of_tested: 73.1, achieved_of_all: 43.3 },
    { target: "HbA1c < 7", tested_pct: 79.9, achieved_of_tested: 51.4, achieved_of_all: 41.0 },
    { target: "Triglycerides < 150", tested_pct: 43.3, achieved_of_tested: 40.3, achieved_of_all: 17.4 },
  ],

  // Trajectory outlook for Moderate-Risk B patients
  trajectory_outlook: {
    at_12mo: { n: 519, to_C0: 1.0, to_C1: 2.5, to_C2_stabilize: 67.1, to_C3_progress: 28.7, to_C4: 0.8 },
    at_24mo: { n: 442, to_C1: 1.8, to_C2_stabilize: 50.7, to_C3_progress: 47.1, to_C4: 0.5 },
  },
};

export const carePlanData = {
  towers: [
    {
      priority: 1,
      title: "Hypertension Management",
      action: "STOP HCTZ (ineffective at eGFR 26). Increase valsartan 80\u2192160mg. Add amlodipine 5mg.",
      rationale: "HCTZ is contraindicated at eGFR <30. BP 157/113 requires aggressive multi-drug approach.",
      target: "BP < 130/80 mmHg",
      timeline: "Recheck BP in 2 weeks",
      escalation: "If BP remains >140/90 after 4 weeks, add third agent.",
    },
    {
      priority: 2,
      title: "Dyslipidemia Intensification",
      action: "Switch atorvastatin 20mg \u2192 rosuvastatin 20mg. Add ezetimibe 10mg.",
      rationale: "LDL 186 after 23 months on suboptimal statin. Needs high-intensity statin + adjunctive therapy.",
      target: "LDL < 100 mg/dL",
      timeline: "Recheck lipids in 8-12 weeks",
      escalation: "If LDL remains >130, refer for PCSK9i evaluation.",
    },
    {
      priority: 3,
      title: "Smoking Cessation",
      action: "Prescribe varenicline 1mg BID. Referral to tobacco quitline.",
      rationale: "Active smoking is a major modifiable CV risk factor contributing +2.8% to enhanced risk score.",
      target: "Tobacco-free within 6 months",
      timeline: "Follow-up at 2 and 4 weeks",
      escalation: "If varenicline not tolerated, switch to bupropion + NRT combination.",
    },
    {
      priority: 4,
      title: "Kidney Function \u2014 URGENT",
      action: "STAT labs: Cr, K+, urinalysis. Urgent nephrology referral.",
      rationale: "eGFR catastrophic decline 85\u219226 in 4 months. Already at max escalation level.",
      target: "Stabilize eGFR decline",
      timeline: "STAT labs today, nephrology within 1 week",
      escalation: "Already at maximum urgency.",
    },
    {
      priority: 5,
      title: "Diabetes Management",
      action: "Order HbA1c today. Start GLP-1 RA (semaglutide 0.25mg). Consider SGLT2i after nephrology clearance.",
      rationale: "New-onset T2D untreated for 2 months. GLP-1 RA provides glycemic control + CV + renal benefit.",
      target: "HbA1c < 7.0%",
      timeline: "HbA1c today, follow-up in 3 months",
      escalation: "If HbA1c >8.0% at 3 months, add SGLT2i (pending nephrology).",
    },
  ],
  monitoring: [
    { timeframe: "Today", action: "STAT Cr, K+, urinalysis, HbA1c", reason: "Urgent renal assessment + diabetes baseline" },
    { timeframe: "1 week", action: "Nephrology consultation", reason: "eGFR 26 requires specialist evaluation" },
    { timeframe: "2 weeks", action: "BP recheck, smoking cessation follow-up", reason: "Assess response to new antihypertensive regimen" },
    { timeframe: "4 weeks", action: "Renal function recheck, BP follow-up", reason: "Monitor eGFR trajectory post-HCTZ discontinuation" },
    { timeframe: "8-12 weeks", action: "Fasting lipid panel", reason: "Assess response to rosuvastatin + ezetimibe" },
    { timeframe: "3 months", action: "HbA1c, comprehensive metabolic panel", reason: "Diabetes management assessment" },
  ],
  exports: {
    ehr_note: "ASSESSMENT:\nMaria Santos is a 45-year-old woman with Stage 2 HTN (uncontrolled, 23mo), dyslipidemia (therapeutic inertia, 23mo), new-onset Type 2 diabetes (untreated, 2mo), eGFR 26 (was 85 four months ago), obesity (BMI 34.1), active smoking, and prior hysterectomy.\n\nNari AI\u2122 Enhanced Risk: 18.7% (High Risk) vs. PCE: 5.2% (Borderline).\nTop SHAP drivers: Hypertension disease (-1.08), HTN treatment (-0.45), Lipid metabolism (-0.43), Smoking (-0.33).\nPhenotype: Dyslipidemia, Treated (N=5,763). Temporal: Moderate-Risk B (N=533).\n\nPLAN:\n1. STOP HCTZ. Increase valsartan 80\u2192160mg. Add amlodipine 5mg. Target BP <130/80.\n2. Switch atorvastatin 20mg \u2192 rosuvastatin 20mg. Add ezetimibe 10mg. Target LDL <100.\n3. Prescribe varenicline 1mg BID for smoking cessation.\n4. STAT labs: Cr, K+, urinalysis. URGENT nephrology referral.\n5. Order HbA1c. Start semaglutide 0.25mg. Consider SGLT2i post-nephrology.\n\nBased on analysis of 152,184 women from Mayo Clinic. Peer group (N=533): 67.1% stabilize with aggressive management vs 28.7% progress to higher risk without intervention.",
    patient_summary: "Dear Maria,\n\nAfter a comprehensive review of your health records using our advanced risk assessment, we have identified several important areas that need immediate attention.\n\nYour cardiovascular risk is significantly higher than standard screening suggests \u2014 18.7% compared to the 5.2% standard tools estimate. This is because standard tools miss the rapid changes happening in your kidney function, the interaction between your blood pressure, cholesterol, and diabetes, and the impact of smoking on your overall risk.\n\nWe need to make several medication changes right away and arrange some urgent tests. Your care team will walk you through each step.\n\nBest regards,\nDr. Mark Dente",
    evidence_brief: "NARI AI\u2122 EVIDENCE BRIEF\nPatient: Maria Santos | Date: January 2026\n\nRisk Assessment:\n- Nari AI\u2122 Enhanced 5-year CV risk: 18.7% (High Risk)\n- PCE 5-year CV risk: 5.2% (Borderline)\n\nTop Risk Drivers (SHAP values from AI model, 152,184 women):\n1. Hypertension (Disease): SHAP -1.08 — BP 157/113, 23mo uncontrolled\n2. Hypertension Treatment: SHAP -0.45 — HCTZ + ARB inadequate\n3. Lipid Metabolism (Disease): SHAP -0.43 — LDL 186, TG 289, HDL 46\n4. Smoking: SHAP -0.33 — Active smoker, 25 months\n5. Lipid Treatment: SHAP -0.24 — Atorvastatin 20mg \u00d7 23mo, LDL still 186\n6. Kidney Function: SHAP -0.04 — eGFR 26 (was 85 four months ago)\n7. Diabetes Treatment: SHAP -0.004 — T2D 2mo, untreated\n\nPhenotype: Dyslipidemia, Treated (N=5,763, 5yr MACE 4.97%)\nTemporal State: Moderate-Risk B, Actively Managed (N=533, MACE 4.7%)\n\nTrajectory Outlook:\n- Without intervention: 28.7% progress to higher risk within 12mo\n- With aggressive management: 67.1% stabilize risk profile",
  },
};

// Screen 2 — Analysis Animation data
// All values grounded in docs/v1-v2-annotation-patient3.md and docs/clinical-decision-prompt.md
const maxAbsShap = 1.5287;
export const screen2AnimationData = {
  riskFactors: riskScoreData.shap_factors.map((f) => ({
    ...f,
    absShap: Math.abs(f.shap),
    barPct: Math.max(3, (Math.abs(f.shap) / maxAbsShap) * 100),
    displayShap: Math.abs(f.shap).toFixed(2),
  })),

  cohortFunnel: [
    {
      label: "Total Population",
      sublabel: "Mayo Clinic Women's CV Dataset",
      count: cohortData.total_population,
      barPct: 100,
    },
    {
      label: "C10: Dyslipidemia, Treated",
      sublabel: "Phenotype match",
      count: cohortData.static_phenotype.n,
      barPct: parseFloat(((cohortData.static_phenotype.n / cohortData.total_population) * 100).toFixed(1)),
    },
    {
      label: "Moderate-Risk B (Actively Managed)",
      sublabel: "Risk cluster",
      count: cohortData.temporal_state.n,
      barPct: Math.max(2, parseFloat(((cohortData.temporal_state.n / cohortData.total_population) * 100).toFixed(2))),
    },
  ],

  maceRate: cohortData.temporal_state.mace_rate,

  carePlanSteps: [
    "Reading 533 treatment patterns...",
    "Analyzing intervention outcomes...",
    "Detecting care gaps and therapeutic inertia...",
    "Cross-referencing AHA/ACC/KDIGO guidelines...",
    "Synthesizing personalized recommendations...",
  ],

  timing: {
    phase1Duration: 2500,
    phase2Duration: 3500,
    phase3Duration: 2500,
    autoAdvanceDelay: 800,
  },
};
