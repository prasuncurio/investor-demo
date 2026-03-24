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
