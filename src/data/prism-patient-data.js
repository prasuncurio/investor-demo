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
