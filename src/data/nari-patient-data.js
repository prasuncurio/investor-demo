// Static data for Narii AI™ 4-screen clinical decision support demo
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
    label: "Narii AI\u2122 Enhanced",
  },
  why_difference: "Standard calculators miss treatment trajectory patterns, comorbidity interactions, and longitudinal risk acceleration. Narii AI\u2122 analyzes 2-year clinical trajectories, medication response patterns, and sex-specific phenotype matching across 152,184 women to reveal hidden risk.",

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
    ehr_note: "ASSESSMENT:\nMaria Santos is a 45-year-old woman with Stage 2 HTN (uncontrolled, 23mo), dyslipidemia (therapeutic inertia, 23mo), new-onset Type 2 diabetes (untreated, 2mo), eGFR 26 (was 85 four months ago), obesity (BMI 34.1), active smoking, and prior hysterectomy.\n\nNarii AI\u2122 Enhanced Risk: 18.7% (High Risk) vs. PCE: 5.2% (Borderline).\nTop SHAP drivers: Hypertension disease (-1.08), HTN treatment (-0.45), Lipid metabolism (-0.43), Smoking (-0.33).\nPhenotype: Dyslipidemia, Treated (N=5,763). Temporal: Moderate-Risk B (N=533).\n\nPLAN:\n1. STOP HCTZ. Increase valsartan 80\u2192160mg. Add amlodipine 5mg. Target BP <130/80.\n2. Switch atorvastatin 20mg \u2192 rosuvastatin 20mg. Add ezetimibe 10mg. Target LDL <100.\n3. Prescribe varenicline 1mg BID for smoking cessation.\n4. STAT labs: Cr, K+, urinalysis. URGENT nephrology referral.\n5. Order HbA1c. Start semaglutide 0.25mg. Consider SGLT2i post-nephrology.\n\nBased on analysis of 152,184 women from Mayo Clinic. Peer group (N=533): 67.1% stabilize with aggressive management vs 28.7% progress to higher risk without intervention.",
    patient_summary: "Dear Maria,\n\nAfter a comprehensive review of your health records using our advanced risk assessment, we have identified several important areas that need immediate attention.\n\nYour cardiovascular risk is significantly higher than standard screening suggests \u2014 18.7% compared to the 5.2% standard tools estimate. This is because standard tools miss the rapid changes happening in your kidney function, the interaction between your blood pressure, cholesterol, and diabetes, and the impact of smoking on your overall risk.\n\nWe need to make several medication changes right away and arrange some urgent tests. Your care team will walk you through each step.\n\nBest regards,\nDr. Mark Dente",
    evidence_brief: "NARII AI\u2122 EVIDENCE BRIEF\nPatient: Maria Santos | Date: January 2026\n\nRisk Assessment:\n- Narii AI\u2122 Enhanced 5-year CV risk: 18.7% (High Risk)\n- PCE 5-year CV risk: 5.2% (Borderline)\n\nTop Risk Drivers (SHAP values from AI model, 152,184 women):\n1. Hypertension (Disease): SHAP -1.08 — BP 157/113, 23mo uncontrolled\n2. Hypertension Treatment: SHAP -0.45 — HCTZ + ARB inadequate\n3. Lipid Metabolism (Disease): SHAP -0.43 — LDL 186, TG 289, HDL 46\n4. Smoking: SHAP -0.33 — Active smoker, 25 months\n5. Lipid Treatment: SHAP -0.24 — Atorvastatin 20mg \u00d7 23mo, LDL still 186\n6. Kidney Function: SHAP -0.04 — eGFR 26 (was 85 four months ago)\n7. Diabetes Treatment: SHAP -0.004 — T2D 2mo, untreated\n\nPhenotype: Dyslipidemia, Treated (N=5,763, 5yr MACE 4.97%)\nTemporal State: Moderate-Risk B, Actively Managed (N=533, MACE 4.7%)\n\nTrajectory Outlook:\n- Without intervention: 28.7% progress to higher risk within 12mo\n- With aggressive management: 67.1% stabilize risk profile",
  },
};

// Screen 3 — Narii AI Enhanced Care Plan (Hero Screen)
// Full tower schema from docs/nari-demo-spec.md Section 3.2
// Clinical content from docs/v1-v2-annotation-patient3.md (v2 care plan)
export const carePlanFullData = {
  header: {
    title: 'Narii AI™ Enhanced Care Plan',
    patient_name: 'Maria Santos',
    generated_date: 'January 8, 2026',
    grounding: 'Trajectory-aware care plan grounded in analysis of 2,317 similar women from Mayo Clinic longitudinal dataset. Each recommendation is informed by peer treatment patterns, target achievement rates, and escalation evidence.',
  },

  urgent_alert: {
    present: true,
    severity: 'critical',
    title: 'CRITICAL: Kidney Function Emergency',
    message: 'eGFR crashed from 85 to 26 mL/min in 4 months. This is a catastrophic, acute-on-chronic decline requiring STAT labs and urgent nephrology referral TODAY.',
  },

  towers: [
    {
      id: 'kidney',
      domain: 'Kidney Function',
      icon: 'AlertTriangle',
      shap_rank: '#6',
      urgency: 'critical',
      action_plan: [
        { action: 'STAT labs TODAY', detail: 'Creatinine, BUN, K+, Bicarb, urinalysis with microalbumin-to-creatinine ratio', highlight: true },
        { action: 'URGENT nephrology referral TODAY', detail: 'Patient must be seen within days, not weeks', highlight: true },
        { action: 'Full medication reconciliation', detail: 'Review all medications including OTC — strictly avoid NSAIDs' },
      ],
      escalation: [
        'Already at maximum escalation — depending on STAT lab results (e.g., severe hyperkalemia, uremic symptoms), nephrologist may recommend immediate hospital admission',
      ],
      trajectory: 'Lab history shows stable creatinine (0.7–0.9) and reassuring eGFR that increased from 70 to 85 mL/min as of 4 months ago.',
      current_position: 'eGFR 26.0 mL/min — catastrophic, acute-on-chronic decline over last 4 months. Index creatinine of 0.8 is stale and inconsistent with current eGFR.',
      gap_analysis: [
        { gap: 'CRITICAL Diagnostic Gap', detail: 'Precipitous eGFR drop from 85 to 26 is an undefined medical emergency — cause unknown, requires immediate investigation' },
        { gap: 'Monitoring Gap', detail: 'Creatinine value is >4 months old and does not reflect current renal status' },
      ],
      peer_data: 'This level of eGFR decline is atypical in the peer cohort and represents a medical emergency requiring specialist evaluation.',
    },
    {
      id: 'hypertension',
      domain: 'Hypertension',
      icon: 'Heart',
      shap_rank: '#1 & #2',
      urgency: 'high',
      action_plan: [
        { action: 'STOP HCTZ 12.5mg', detail: 'Ineffective at eGFR 26 — thiazides largely useless below eGFR 30', highlight: true },
        { action: 'Increase valsartan 80→160mg daily', detail: 'ARB is renal-protective; current dose is starting dose, max 320mg/day' },
        { action: 'Start amlodipine 5mg daily', detail: 'CCB highly effective with ARB, safe in advanced CKD. 7.1% of peers on CCB.' },
        { action: 'Recheck Cr/K+ in 7–10 days', detail: 'Significant medication changes + severe CKD require urgent monitoring' },
      ],
      escalation: [
        'If BP >140/90 after 2–4 weeks → increase amlodipine to 10mg daily',
        'If BP still >130/80 after 4 weeks → add loop diuretic or beta-blocker in consultation with Nephrology',
      ],
      trajectory: 'Diagnosed 23 months ago. Initial therapy with HCTZ 12.5mg was started at that time. Due to persistent hypertension, valsartan 80mg was added 4 months ago. This history demonstrates therapeutic inertia and inadequate response over a nearly 2-year period.',
      current_position: 'BP 157/113 mmHg — Stage 2, severely uncontrolled, despite two agents.',
      gap_analysis: [
        { gap: 'Control Gap', detail: 'BP 157/113, dangerously elevated and far from ACC/AHA goal of <130/80 mmHg' },
        { gap: 'Therapeutic Efficacy Gap', detail: 'HCTZ is ineffective at eGFR <30 — contributes to polypharmacy without benefit' },
        { gap: 'Dosing Gap', detail: 'Valsartan 80mg is starting dose; max is 320mg/day — significant room for up-titration' },
      ],
      peer_data: '47.1% of peer group has been on an antihypertensive. Her case represents failure of management, not failure of initiation. The key gap is the lack of timely and effective intensification.',
    },
    {
      id: 'dyslipidemia',
      domain: 'Dyslipidemia',
      icon: 'Activity',
      shap_rank: '#3 & #5',
      urgency: 'high',
      action_plan: [
        { action: 'Switch atorvastatin 20mg → rosuvastatin 20mg', detail: 'High-intensity statin needed after 23 months of suboptimal therapy', highlight: true },
        { action: 'Add ezetimibe 10mg daily', detail: 'Guideline-directed combination for patients unable to reach goal on statin alone' },
        { action: 'Recheck lipid panel in 6–8 weeks', detail: 'Assess efficacy of new dual-therapy regimen' },
      ],
      escalation: [
        'If LDL >70 on rosuvastatin 20mg + ezetimibe → increase rosuvastatin to 40mg daily',
        'If LDL still elevated despite max statin + ezetimibe → referral for PCSK9 inhibitor therapy',
        'If TG >200 after LDL addressed → consider icosapent ethyl 2g BID (REDUCE-IT trial)',
      ],
      trajectory: 'Diagnosed 23 months ago and started on atorvastatin 20mg (moderate-intensity). Over 23 months, LDL has remained severely elevated (range 168–227 mg/dL). No titration of lipid therapy since initiation.',
      current_position: 'Profoundly abnormal lipid panel: LDL 186, Non-HDL 244, Triglycerides 289 mg/dL.',
      gap_analysis: [
        { gap: 'Therapeutic Inertia Gap', detail: 'Suboptimal statin dose for 23 months with no documented intensification despite zero response' },
        { gap: 'Control Gap', detail: 'LDL 186 is more than double the <100 target (or <70 for high-risk patients)' },
        { gap: 'Peer Achievement Gap', detail: '35.5% of peers achieved LDL <100 by 12 months; 14.4% achieved <70. Patient has achieved neither.' },
        { gap: 'Hypertriglyceridemia Gap', detail: 'TG 289 (goal <150). Only 17.4% of peers achieved target.' },
      ],
      peer_data: '100% of her peer group has been on a statin; 44.5% currently on one. 35.5% achieved LDL <100 by 12 months. She remains in the higher-risk, lower-achieving segment.',
    },
    {
      id: 'smoking',
      domain: 'Smoking Cessation',
      icon: 'Wind',
      shap_rank: '#4',
      urgency: 'high',
      action_plan: [
        { action: 'Prescribe varenicline 1mg BID', detail: 'Most effective single agent; safe in CKD. 1-week titration schedule.' },
        { action: 'Referral to quitline / cessation program', detail: 'Behavioral support alongside pharmacotherapy' },
        { action: 'Follow-up in 2–4 weeks', detail: 'Assess progress, manage side effects, reinforce plan' },
      ],
      escalation: [
        'If unable to quit with varenicline alone → add nicotine patch for combination therapy',
      ],
      trajectory: 'Active smoking documented for 25 months across 6 encounters. No cessation medications prescribed and no formal referral made.',
      current_position: 'Active smoker — a potent, modifiable driver of cardiovascular and renal risk.',
      gap_analysis: [
        { gap: 'Management Gap', detail: 'Despite being a top-5 risk driver, no evidence of active management across 6 encounters — missed opportunity at multiple visits' },
      ],
      peer_data: 'Smoking is particularly harmful in women and interacts synergistically with her other risk factors (hypertension, diabetes). Active management is critical.',
    },
    {
      id: 'diabetes',
      domain: 'Diabetes Management',
      icon: 'Droplets',
      shap_rank: '#7',
      urgency: 'moderate',
      action_plan: [
        { action: 'Order HbA1c today', detail: 'Only HbA1c on record is 7 years old (5.9%). Need current baseline.' },
        { action: 'Start semaglutide 0.25mg weekly', detail: 'GLP-1 RA provides glycemic control + CV benefit + weight loss; safe at current eGFR' },
        { action: 'Consider SGLT2i after nephrology clearance', detail: 'Dapagliflozin approved down to eGFR 25 — beneficial for renal protection but needs specialist input given acute kidney injury' },
        { action: 'Recheck HbA1c in 3 months', detail: 'Assess therapeutic response and adjust' },
      ],
      escalation: [
        'If HbA1c not at goal (<7.0%) in 3 months → add SGLT2 inhibitor (if cleared by nephrology)',
      ],
      trajectory: 'Very recent diagnosis, appearing only 2 months before index date. Historical HbA1c from 7 years ago was 5.9%. No diabetes medications have been started.',
      current_position: 'New diagnosis of T2D, fasting glucose 100 mg/dL, no current treatment.',
      gap_analysis: [
        { gap: 'Monitoring Gap', detail: 'Only HbA1c on record is 7 years old — baseline A1c at diagnosis is critical' },
        { gap: 'Treatment Gap', detail: 'T2D with compelling indications (high ASCVD risk, CKD, obesity) but on zero therapy' },
        { gap: 'Peer Achievement Gap', detail: '79.9% of peers tested for HbA1c by 12 months; 41% achieve <7%. She has not been tested or treated.' },
      ],
      peer_data: '24.2% of peers have ever been on metformin; 12.0% currently. Given her CKD and obesity profile, GLP-1 RA is preferred first-line over metformin.',
    },
  ],

  hrt_note: {
    title: 'HRT Contraindication',
    message: 'Given active smoking, severely uncontrolled hypertension, and profound dyslipidemia, systemic hormone replacement therapy is absolutely contraindicated due to unacceptably high risk of thromboembolic events and stroke. Important: clarify hysterectomy date and whether oophorectomy was performed — early menopause (<45 years) is a potent ASCVD risk enhancer.',
  },

  lifestyle: [
    { item: 'Nutrition', detail: 'Urgent dietitian referral — DASH diet (for HTN) that is carbohydrate-controlled (for T2D/weight) and sodium/potassium/phosphorus-restricted (for Stage 4 CKD).' },
    { item: 'Physical Activity', detail: '150 minutes/week of moderate-intensity aerobic activity (e.g., brisk walking) as tolerated. Aids BP, glycemic control, and weight management.' },
    { item: 'Weight Management', detail: 'Target gradual weight reduction with combined dietary and exercise intervention. GLP-1 RA (semaglutide) will also support weight loss.' },
  ],

  trajectory_outlook: {
    without_intervention: { percentage: '28.7%', description: 'progress to a higher-risk state within 12 months' },
    with_intervention: { percentage: '67.1%', description: 'successfully stabilize their risk profile' },
    context: 'Based on peer group data for "Moderate-Risk B (Actively Managed)" patients (N=519 at 12 months). Acting decisively now is critical to preventing the MACE event that her risk model predicts.',
  },

  monitoring: [
    {
      timeframe: 'Within 24 hours',
      actions: [
        'STAT labs: Creatinine, BUN, K+, Bicarb, urinalysis with microalbumin',
        'Order HbA1c',
        'Place urgent nephrology referral',
        'Medication changes: Stop HCTZ, increase valsartan to 160mg, start amlodipine 5mg, switch to rosuvastatin 20mg, start ezetimibe 10mg',
        'Prescribe varenicline; refer to dietitian and cessation program',
      ],
    },
    {
      timeframe: '1–2 weeks',
      actions: [
        'Recheck creatinine and K+ (monitor ARB intensification effect)',
        'BP check to assess initial response',
        'Smoking cessation follow-up',
      ],
    },
    {
      timeframe: '1–2 months',
      actions: [
        'Recheck lipid panel (6–8 weeks) for rosuvastatin/ezetimibe response',
        'Assess BP control and medication tolerance',
        'Smoking cessation progress review',
      ],
    },
    {
      timeframe: '3 months',
      actions: [
        'Recheck HbA1c for diabetes therapy response',
        'Comprehensive review with nephrology',
        'Escalate HTN/Lipid/Diabetes therapy if goals not met',
      ],
    },
    {
      timeframe: '6 months',
      actions: [
        'Recheck TSH with Free T4',
        'Routine check of all risk factors (BP, lipids, A1c, smoking status)',
      ],
    },
    {
      timeframe: '12 months',
      actions: [
        'Annual comprehensive review of all targets and therapies',
        'Compare progress against peer benchmarks for target achievement',
      ],
    },
  ],

  exports: {
    ehr_note: `ASSESSMENT:
Maria Santos is a 45-year-old woman with hysterectomy, actively smoking, with severely uncontrolled Stage 2 hypertension (157/113), profound dyslipidemia (LDL 186, Non-HDL 244, TG 289), new Type 2 Diabetes (untreated), and Stage 4 CKD (eGFR 26 — catastrophic decline from 85 in 4 months). Narii AI\u2122 Enhanced Risk Score: 18.7% 5-year risk (High Risk), vs PCE estimate of 5.2% (Borderline).

CRITICAL FINDING: eGFR trajectory shows decline from 85 to 26 mL/min in 4 months — medical emergency requiring urgent nephrology referral and STAT labs today.

PLAN:
1. HYPERTENSION: Discontinue HCTZ (ineffective at eGFR 26). Increase valsartan 80\u2192160mg. Start amlodipine 5mg. Target BP <130/80. Recheck Cr/K+ in 7-10 days.
2. LIPID: Switch atorvastatin 20mg to rosuvastatin 20mg. Add ezetimibe 10mg. Target LDL <70. Recheck lipids 6-8 weeks.
3. SMOKING: Prescribe varenicline 1mg BID. Quitline referral. Follow-up 2-4 weeks.
4. KIDNEY: STAT labs today (Cr, BUN, K+, UA). URGENT nephrology referral (days, not weeks). Avoid NSAIDs.
5. DIABETES: Order HbA1c today. Start semaglutide 0.25mg weekly. Consider SGLT2i after nephrology clearance. Recheck HbA1c 3 months.

HRT absolutely contraindicated (active smoking + uncontrolled HTN).

Rationale: Treatment plan informed by trajectory analysis and peer cohort evidence from 2,317 similar women (Mayo Clinic longitudinal dataset). Peer data shows 67.1% stabilize risk profile with aggressive intervention vs 28.7% who progress to higher-risk state without.`,

    patient_summary: `Dear Maria,

After a thorough review of your health records and advanced risk assessment, I want to share some important findings and a plan to protect your health.

Our advanced Narii AI\u2122 assessment found that your cardiovascular risk is significantly higher than standard screening tools suggest \u2014 18.7% compared to the 5.2% that standard tools estimate. This is because standard tools miss the rapid changes happening in your kidney function, the interaction between your blood pressure, cholesterol, and diabetes, and the impact of smoking on your overall risk.

We need to take action on several fronts right away:

1. Your blood pressure medication needs to be adjusted \u2014 one of your current medications (HCTZ) isn\u2019t effective for you anymore, so we\u2019re stopping it and adjusting your other medications.
2. Your cholesterol medication needs to be changed to a more effective option, and we\u2019re adding a second medication to help.
3. We strongly recommend starting a smoking cessation program with medication support.
4. We need to check your kidney function urgently \u2014 there\u2019s been a significant change that requires immediate attention and a specialist referral.
5. We need to check and manage your blood sugar with a new medication.

Among thousands of women in a similar situation, those who took aggressive action like what we\u2019re recommending saw their risk stabilize in 67% of cases.

Please don\u2019t hesitate to reach out with questions. Acting now is critical.

Best regards,
Dr. Mark Dente`,

    evidence_brief: `NARII AI\u2122 EVIDENCE BRIEF
Patient: Maria Santos | Date: January 2026

Risk Assessment:
- Narii AI\u2122 5-year CV risk: 18.7% (High Risk)
- PCE 5-year CV risk: 5.2% (Borderline)

Key Risk Drivers (SHAP decomposition, 152,184 women):
1. Hypertension (Disease): SHAP -1.08 \u2014 BP 157/113, 23mo uncontrolled
2. Hypertension Treatment: SHAP -0.45 \u2014 HCTZ + ARB inadequate at eGFR 26
3. Lipid Metabolism (Disease): SHAP -0.43 \u2014 LDL 186, TG 289, HDL 46
4. Smoking: SHAP -0.33 \u2014 Active smoker, 25 months, zero intervention
5. Lipid Treatment: SHAP -0.24 \u2014 Atorvastatin 20mg \u00d7 23mo, LDL still 186
6. Kidney Function: SHAP -0.04 \u2014 eGFR 26 (was 85 four months ago)
7. Diabetes Treatment: SHAP -0.004 \u2014 T2D 2mo, untreated

Phenotype: Dyslipidemia, Treated (C10, N=5,763, 5yr MACE 4.97%)
Temporal State: Moderate-Risk B, Actively Managed (N=533, MACE 4.7%)

Critical Findings:
- HCTZ must be discontinued (ineffective at eGFR 26)
- Atorvastatin 20mg unchanged for 23 months despite LDL 186 (therapeutic inertia)
- eGFR catastrophic decline 85\u219226 in 4 months (medical emergency)
- Smoking documented 25 months / 6 encounters with zero intervention
- HRT absolutely contraindicated (active smoking + uncontrolled HTN)

Trajectory Outlook:
- Without intervention: 28.7% progress to higher risk within 12mo
- With aggressive management: 67.1% stabilize risk profile

Data Source: Mayo Clinic longitudinal EHR, 152,184 women. Peer group N=2,317.
Note: Peer cohort outcomes are observational. Clinical judgment remains essential.`,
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
