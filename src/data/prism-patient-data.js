// Static data for PRISM 5-screen clinical decision support demo
// Source of truth: docs/prism-build-spec.md
// Each screen's data is a named export

export const screen1Data = {
  patient: {
    name: "Sarah Mitchell",
    age: 51,
    sex: "Female",
    bmi: 28.3,
    menopausal_status: "Perimenopausal",
    menopause_type: "Surgical",
    menopause_age: 46,
    last_visit: "December 15, 2025",
    pcp: "Dr. Rebecca Torres",
  },
  active_problems: [
    { name: "Dyslipidemia", date: "March 2022" },
    { name: "Perimenopause (surgical)", date: "September 2023" },
    { name: "Mild Hypertension", date: "June 2024" },
    { name: "History of Gestational Diabetes", date: "2004" },
    { name: "Obesity, Class I", date: "January 2023" },
  ],
  current_medications: [
    { drug: "Atorvastatin", dose: "20mg", frequency: "daily", start: "April 2025" },
    { drug: "Calcium + Vitamin D", dose: "600mg/400IU", frequency: "daily", start: "January 2024" },
    { drug: "Multivitamin", dose: "1 tablet", frequency: "daily", start: "2020" },
  ],
  recent_labs: [
    { test: "LDL Cholesterol", value: 152, unit: "mg/dL", date: "Nov 2025", ref_low: 0, ref_high: 100, flag: "high" },
    { test: "HDL Cholesterol", value: 48, unit: "mg/dL", date: "Nov 2025", ref_low: 50, ref_high: 999, flag: "low" },
    { test: "Total Cholesterol", value: 228, unit: "mg/dL", date: "Nov 2025", ref_low: 0, ref_high: 200, flag: "high" },
    { test: "Triglycerides", value: 184, unit: "mg/dL", date: "Nov 2025", ref_low: 0, ref_high: 150, flag: "high" },
    { test: "HbA1c", value: 5.9, unit: "%", date: "Nov 2025", ref_low: 0, ref_high: 5.7, flag: "high" },
    { test: "Fasting Glucose", value: 108, unit: "mg/dL", date: "Nov 2025", ref_low: 70, ref_high: 100, flag: "high" },
    { test: "eGFR", value: 71, unit: "mL/min", date: "Nov 2025", ref_low: 90, ref_high: 999, flag: "low" },
    { test: "Creatinine", value: 1.02, unit: "mg/dL", date: "Nov 2025", ref_low: 0.6, ref_high: 1.1, flag: "normal" },
    { test: "TSH", value: 2.4, unit: "mIU/L", date: "Nov 2025", ref_low: 0.4, ref_high: 4.0, flag: "normal" },
    { test: "hsCRP", value: 3.8, unit: "mg/L", date: "Nov 2025", ref_low: 0, ref_high: 3.0, flag: "high" },
  ],
};

export const screen3Data = {
  patient_timeline: {
    time_range: { start: "2020-01", end: "2025-12" },
    diagnoses: [
      { name: "Dyslipidemia", date: "2022-03" },
      { name: "Obesity, Class I", date: "2023-01" },
      { name: "Surgical Menopause", date: "2023-09" },
      { name: "Mild Hypertension", date: "2024-06" },
      { name: "Prediabetes (HbA1c 5.9)", date: "2025-08" },
    ],
    medications: [
      { drug: "Calcium + Vitamin D", start: "2024-01", end: null },
      { drug: "Atorvastatin 20mg", start: "2025-04", end: null },
    ],
    lab_trend: {
      test_name: "LDL Cholesterol",
      unit: "mg/dL",
      values: [
        { date: "2020-06", value: 98 },
        { date: "2021-01", value: 105 },
        { date: "2021-08", value: 108 },
        { date: "2022-03", value: 118 },
        { date: "2022-10", value: 125 },
        { date: "2023-05", value: 112 },
        { date: "2023-11", value: 128 },
        { date: "2024-04", value: 141 },
        { date: "2024-10", value: 155 },
        { date: "2025-04", value: 162 },
        { date: "2025-11", value: 152 },
      ],
      target_line: { value: 100, label: "LDL Target (<100)" },
    },
    risk_curve: [
      { date: "2020-06", score: 3.1 },
      { date: "2020-12", score: 3.4 },
      { date: "2021-06", score: 3.8 },
      { date: "2021-12", score: 4.2 },
      { date: "2022-06", score: 4.5 },
      { date: "2022-12", score: 4.8 },
      { date: "2023-06", score: 5.1 },
      { date: "2023-12", score: 6.8 },
      { date: "2024-06", score: 8.9 },
      { date: "2024-12", score: 10.7 },
      { date: "2025-06", score: 12.5 },
    ],
  },

  phenotype: {
    level1: {
      id: "C10",
      name: "Dyslipidemia, Treated",
      description:
        "Patients defined by elevated lipid burden, active statin therapy, and moderate metabolic comorbidity. Risk driven primarily by lipid trajectories and hormonal-metabolic interactions.",
      cohort_size: 5763,
      mace_rate_5yr: 3.2,
      population_avg_5yr: 2.2,
      key_features: [
        "Elevated LDL/Total Cholesterol",
        "Active statin use",
        "Moderate metabolic burden",
        "Menopause as risk accelerator",
      ],
    },
    level2: {
      id: "T2",
      name: "Delayed Responder",
      description:
        "Patients who show initial moderate-intensity treatment with slow escalation. Typically remain on starting statin dose for 6-12 months before adjustment. Respond positively when treatment is eventually intensified.",
      cohort_size: 2174,
      mace_rate_5yr: 3.8,
      differentiator:
        "Longer time to treatment escalation than other trajectory groups, but strong response when escalation occurs. 2x longer gap before intervention vs. 'Early Escalator' group.",
      other_trajectories: [
        {
          name: "Early Escalator",
          size: 666,
          mace_rate: 4.2,
          description: "Rapid treatment escalation within 3 months",
        },
        {
          name: "Monitor-Heavy",
          size: 2317,
          mace_rate: 2.8,
          description: "Frequent lab monitoring, conservative treatment",
        },
        {
          name: "Under-the-Radar",
          size: 533,
          mace_rate: 5.1,
          description: "Minimal follow-up, gaps in monitoring",
        },
        {
          name: "Complex Multi-Med",
          size: 73,
          mace_rate: 9.0,
          description: "Multiple medication classes, high comorbidity",
        },
      ],
    },
  },

  fork: {
    current_position:
      "8 months on Atorvastatin 20mg. LDL 152 mg/dL, still above target. No dose adjustment or additional agent.",
    path_a: {
      label: "Intervention Escalated at This Stage",
      description:
        "Patients in this trajectory who received statin dose increase, statin switch, or addition of ezetimibe within the next 3 months",
      n_patients: 847,
      outcomes: {
        target_achieved_12mo: { value: 68, target: "LDL < 130 mg/dL" },
        target_achieved_strict_12mo: { value: 42, target: "LDL < 100 mg/dL" },
        mace_rate_5yr: 2.1,
      },
    },
    path_b: {
      label: "Current Management Continued",
      description:
        "Patients in this trajectory with no treatment change in the subsequent 6 months",
      n_patients: 1327,
      outcomes: {
        target_achieved_12mo: { value: 31, target: "LDL < 130 mg/dL" },
        target_achieved_strict_12mo: { value: 14, target: "LDL < 100 mg/dL" },
        mace_rate_5yr: 4.8,
      },
    },
    evidence_statement:
      "Based on observed outcomes among 2,174 patients with matching phenotype and trajectory pattern. Mayo Clinic longitudinal dataset, 9+ year follow-up. These are observational outcomes, not causal estimates.",
    key_message:
      "Among patients in the same trajectory, those who received treatment intensification at this stage were more than twice as likely to achieve lipid targets and had significantly lower 5-year event rates.",
  },
};

export const screen4Data = {
  care_cadence: {
    trajectory_group: "Delayed Responder (T2, N=2,174)",
    interventions: [
      {
        name: "Statin at Index",
        pct_by_3mo: null,
        pct_by_6mo: null,
        pct_by_12mo: null,
        pct_at_index: 78,
        median_time: null,
        patient_status: "On atorvastatin 20mg since April 2025",
        patient_gap: false,
      },
      {
        name: "Statin Intensification",
        pct_by_3mo: 18,
        pct_by_6mo: 35,
        pct_by_12mo: 52,
        pct_at_index: null,
        median_time: 8.2,
        patient_status: "No dose adjustment at 8 months",
        patient_gap: true,
      },
      {
        name: "Non-Statin Lipid Agent (Ezetimibe/PCSK9i)",
        pct_by_3mo: 3,
        pct_by_6mo: 8,
        pct_by_12mo: 18,
        pct_at_index: null,
        median_time: 14.5,
        patient_status: "Not prescribed",
        patient_gap: false,
      },
      {
        name: "Lipid Panel Recheck",
        pct_by_3mo: 42,
        pct_by_6mo: 68,
        pct_by_12mo: 84,
        pct_at_index: null,
        median_time: 4.2,
        patient_status: "Last lipid panel 4 months ago",
        patient_gap: false,
      },
      {
        name: "Cardiology Referral",
        pct_by_3mo: 6,
        pct_by_6mo: 14,
        pct_by_12mo: 22,
        pct_at_index: null,
        median_time: null,
        patient_status: "No referral",
        patient_gap: false,
      },
      {
        name: "Nutrition/Lifestyle Referral",
        pct_by_3mo: 8,
        pct_by_6mo: 15,
        pct_by_12mo: 24,
        pct_at_index: null,
        median_time: null,
        patient_status: "No referral",
        patient_gap: false,
      },
    ],
  },
  milestones: {
    targets: [
      {
        name: "LDL < 130 mg/dL",
        at_3mo: { monitored: 42, at_target: 24 },
        at_6mo: { monitored: 68, at_target: 45 },
        at_12mo: { monitored: 84, at_target: 68 },
        at_24mo: { monitored: 78, at_target: 74 },
      },
      {
        name: "LDL < 100 mg/dL",
        at_3mo: { monitored: 42, at_target: 8 },
        at_6mo: { monitored: 68, at_target: 18 },
        at_12mo: { monitored: 84, at_target: 42 },
        at_24mo: { monitored: 78, at_target: 55 },
      },
      {
        name: "Total Cholesterol < 200 mg/dL",
        at_3mo: { monitored: 42, at_target: 32 },
        at_6mo: { monitored: 68, at_target: 48 },
        at_12mo: { monitored: 84, at_target: 58 },
        at_24mo: { monitored: 78, at_target: 65 },
      },
      {
        name: "Triglycerides < 150 mg/dL",
        at_3mo: { monitored: 38, at_target: 28 },
        at_6mo: { monitored: 62, at_target: 38 },
        at_12mo: { monitored: 76, at_target: 48 },
        at_24mo: { monitored: 72, at_target: 54 },
      },
      {
        name: "HbA1c < 5.7% (if metabolic condition)",
        at_3mo: { monitored: 28, at_target: 18 },
        at_6mo: { monitored: 45, at_target: 24 },
        at_12mo: { monitored: 62, at_target: 32 },
        at_24mo: { monitored: 58, at_target: 38 },
      },
    ],
    note: "Monitored % = had a lab drawn. At target % = had lab AND met target. Gaps between monitored and 100% represent patients with no lab data at that time point.",
  },
  provenance: {
    cohort_description: "Dyslipidemia, Treated (C10) | Delayed Responder (T2)",
    cohort_size: 2174,
    data_source: "Mayo Clinic longitudinal EHR",
    follow_up: "9+ years (median 7.2 years)",
    model_performance: "AUC 0.83–0.87",
    cohort_total: "152,000 women aged 45–55",
  },
};

export const screen2Data = {
  risk_comparison: {
    pce: {
      score: 5.4,
      category: "Borderline",
      inputs_used: "Age, sex, race, total cholesterol, HDL, systolic BP, BP treatment, diabetes, smoking",
    },
    prism: {
      score: 12.5,
      category: "High Risk",
    },
    population_baseline: 2.2,
    population_baseline_label: "Average 5-year risk for women 45-55",
    n_missed_factors: 4,
    summary: "Standard calculators miss 4 risk factors driving this patient's cardiovascular risk.",
  },

  risk_bridge: {
    pce_visible_factors: [
      { name: "Age (51)", shap: 0.6 },
      { name: "Total Cholesterol (228)", shap: 0.9 },
      { name: "HDL (48)", shap: 0.5 },
      { name: "Systolic BP (138)", shap: 0.7 },
      { name: "No BP Treatment", shap: 0.3 },
      { name: "Diabetes History", shap: 0.2 },
    ],
    pce_invisible_factors: [
      {
        name: "Surgical Menopause at Age 46",
        value: "Yes - bilateral oophorectomy",
        shap: 2.3,
        severity: "critical",
      },
      {
        name: "LDL Trajectory",
        value: "+37% over 18 months despite statin",
        shap: 1.9,
        severity: "critical",
      },
      {
        name: "Gestational Diabetes History",
        value: "Diagnosed 2004, resolved postpartum",
        shap: 1.8,
        severity: "high",
      },
      {
        name: "Untreated Hypertension",
        value: "BP 138/86, no antihypertensive",
        shap: 1.1,
        severity: "high",
      },
    ],
    total_invisible_contribution: 7.1,
  },

  risk_trajectory: {
    data_points: [
      { date: "2020-06", label: "Jun 2020", score: 3.1 },
      { date: "2020-12", label: "Dec 2020", score: 3.4 },
      { date: "2021-06", label: "Jun 2021", score: 3.8 },
      { date: "2021-12", label: "Dec 2021", score: 4.2 },
      { date: "2022-06", label: "Jun 2022", score: 4.5 },
      { date: "2022-12", label: "Dec 2022", score: 4.8 },
      { date: "2023-06", label: "Jun 2023", score: 5.1 },
      { date: "2023-12", label: "Dec 2023", score: 6.8 },
      { date: "2024-06", label: "Jun 2024", score: 8.9 },
      { date: "2024-12", label: "Dec 2024", score: 10.7 },
      { date: "2025-06", label: "Jun 2025", score: 12.5 },
    ],
    inflection: {
      date: "2023-12",
      label: "Dec 2023",
      annotation: "Risk acceleration begins",
    },
    events_near_inflection: [
      "Surgical menopause documented (bilateral oophorectomy, age 46)",
      "LDL increased: 112 to 152 mg/dL over 18 months",
      "Blood pressure trending up: 124/78 to 138/86 mmHg",
      "Atorvastatin 20mg initiated (month 8 of trajectory)",
      "No antihypertensive medication started",
      "HbA1c drifting up: 5.6 to 5.9%",
    ],
    events_panel_footer: "No automated alert was generated during this period.",
  },
};
