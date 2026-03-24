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

export const screen5Data = {
  header: {
    title: "Personalized Cardiovascular Care Plan",
    patient_name: "Sarah Mitchell",
    generated_date: "December 18, 2025",
    grounding: "Informed by trajectory analysis of 2,174 similar patients, AHA/ACC 2018 guidelines, and individual SHAP risk decomposition",
  },

  urgent_alert: {
    present: true,
    severity: "warning",
    title: "Renal Function Trajectory Concern",
    message: "eGFR has declined from 82 to 71 mL/min over the past 14 months (rate: -9.4 mL/min/year). If this trajectory continues, Stage 3b CKD (eGFR <45) is projected within 3 years. Recommend nephrology referral, avoid nephrotoxic agents, and recheck renal function in 6-8 weeks.",
  },

  assessment: "Sarah Mitchell is a 51-year-old woman with surgically induced menopause (age 46) and undertreated dyslipidemia whose cardiovascular risk has accelerated significantly over the past 18 months. Her LDL remains 52% above target (152 vs. goal <100 mg/dL) despite 8 months on moderate-intensity statin therapy, and her blood pressure is trending upward at 138/86 without pharmacological management. Among 2,174 patients on a similar clinical trajectory, those who received treatment intensification at this stage were more than twice as likely to achieve lipid targets (68% vs. 31%) and had substantially lower 5-year event rates (2.1% vs. 4.8%). Her concurrent prediabetic trend (HbA1c 5.9%, fasting glucose 108) in the context of prior gestational diabetes places her at high risk for metabolic progression during the perimenopause transition.",

  recommendations: [
    {
      priority: 1,
      title: "Intensify Statin Therapy",
      action: "Increase atorvastatin from 20mg to 40mg daily, OR switch to rosuvastatin 20mg daily if tolerability is a concern.",
      rationale: "LDL 152 mg/dL after 8 months on moderate-intensity statin indicates insufficient response. LDL trajectory shows a 37% increase over 18 months coinciding with surgical menopause, suggesting estrogen withdrawal is accelerating lipid dysmetabolism. This is the single largest modifiable contributor to her elevated risk (+1.9% SHAP contribution from LDL trajectory).",
      peer_evidence: "Among patients in her trajectory group, 52% had statin intensification by 12 months. Those who did: 42% achieved LDL <100 at 12 months vs. 14% of those who did not.",
      target: "LDL < 100 mg/dL",
      timeline: "Recheck lipid panel in 8-12 weeks post-adjustment",
      escalation: "If LDL remains >130 at 12-week recheck, add ezetimibe 10mg daily. If LDL remains >100 on combination therapy, consider PCSK9 inhibitor referral.",
    },
    {
      priority: 2,
      title: "Initiate Antihypertensive Therapy",
      action: "Start amlodipine 5mg daily. Alternative: lisinopril 10mg daily (preferred if microalbuminuria present given renal trajectory).",
      rationale: "Blood pressure 138/86 mmHg and trending upward over 18 months with no pharmacological management. Untreated hypertension contributes +1.1% to her PRISM risk score. Given her eGFR trajectory (declining at 9.4 mL/min/year), an ACE inhibitor may offer renoprotective benefit.",
      peer_evidence: "34% of patients in her phenotype are on antihypertensive therapy. Among those with similar BP trajectory who initiated therapy at this stage, 72% achieved BP <130/80 within 6 months.",
      target: "BP < 130/80 mmHg",
      timeline: "Recheck BP in 4 weeks. If not at target, titrate or add second agent.",
      escalation: "If BP remains >140/90 after 8 weeks on monotherapy, add second agent from complementary class.",
    },
    {
      priority: 3,
      title: "Metabolic Surveillance and Prevention",
      action: "Order HbA1c and fasting glucose in 3 months. Order fasting lipid panel to include lipoprotein(a) if not previously measured. Consider metformin 500mg daily if HbA1c crosses 6.0%.",
      rationale: "HbA1c 5.9% with history of gestational diabetes (2004) places her at 60% lifetime risk of developing type 2 diabetes. Perimenopause accelerates insulin resistance through declining estrogen and shifting fat distribution. Gestational diabetes history contributes +1.8% to her PRISM risk score - a factor invisible to standard calculators.",
      peer_evidence: "Among patients in her phenotype with HbA1c in the 5.7-6.0% range, 38% progressed to frank diabetes within 24 months without intervention. 33% of her phenotype peers are on metformin.",
      target: "HbA1c < 5.7%",
      timeline: "Recheck metabolic panel in 3 months",
      escalation: "If HbA1c >= 6.0% or fasting glucose >= 110 on recheck, initiate metformin and refer to endocrinology.",
    },
    {
      priority: 4,
      title: "Renal Function Monitoring",
      action: "Recheck BMP with eGFR in 6-8 weeks. Order urine albumin-to-creatinine ratio (UACR). Refer to nephrology if eGFR declines further or UACR is elevated.",
      rationale: "eGFR declined from 82 to 71 mL/min over 14 months. This rate of decline (-9.4 mL/min/year) exceeds the normal age-related decline (~1 mL/min/year) by nearly 10x. Early detection and intervention can slow progression.",
      peer_evidence: "This rate of decline was detected from longitudinal trajectory analysis. Standard EHR alerts would not flag eGFR of 71 as concerning in isolation - it is the trajectory that reveals the risk.",
      target: "Stabilize eGFR decline to < 3 mL/min/year",
      timeline: "Recheck in 6-8 weeks, nephrology referral if continued decline",
      escalation: "If eGFR < 60 on recheck or UACR > 30 mg/g, urgent nephrology referral. Avoid NSAIDs. Adjust statin choice if needed for renal dosing.",
    },
    {
      priority: 5,
      title: "Lifestyle Optimization",
      action: "Referral to registered dietitian for Mediterranean dietary pattern counseling. Exercise prescription: 150 minutes/week moderate-intensity aerobic activity plus 2 sessions/week resistance training.",
      rationale: "BMI 28.3 with rising metabolic markers suggests lifestyle intervention can meaningfully complement pharmacotherapy. Mediterranean dietary pattern has demonstrated 30% CVD event reduction in women with her risk profile. Resistance training improves insulin sensitivity and counteracts perimenopause-related sarcopenia.",
      peer_evidence: "24% of patients in her trajectory group were referred to nutrition services by 12 months.",
      target: "BMI < 27, sustained physical activity",
      timeline: "Nutrition referral within 2 weeks. Exercise goals assessed at next visit.",
      escalation: "If BMI continues to rise or metabolic markers worsen despite lifestyle changes, consider GLP-1 receptor agonist for weight and metabolic benefit.",
    },
  ],

  monitoring: [
    { timeframe: "4 weeks", action: "Blood pressure recheck", reason: "Assess response to new antihypertensive" },
    { timeframe: "6-8 weeks", action: "BMP with eGFR, urine albumin-to-creatinine ratio", reason: "Monitor renal trajectory, assess for albuminuria" },
    { timeframe: "8-12 weeks", action: "Fasting lipid panel", reason: "Assess response to statin intensification" },
    { timeframe: "3 months", action: "HbA1c, fasting glucose", reason: "Metabolic progression surveillance" },
    { timeframe: "6 months", action: "Comprehensive reassessment - full labs, BP, weight, PRISM risk rescore", reason: "Evaluate trajectory response to interventions" },
    { timeframe: "12 months", action: "Full panel + PRISM trajectory update", reason: "Annual risk reassessment with updated trajectory analysis" },
  ],

  ehr_note: "ASSESSMENT:\nSarah Mitchell is a 51-year-old perimenopausal woman (surgical menopause age 46) with undertreated dyslipidemia, mild uncontrolled hypertension, prediabetes in the setting of prior gestational diabetes, and declining renal function. Curio PRISM cardiovascular risk assessment: 12.5% 5-year risk (High Risk), compared to PCE estimate of 5.4% (Borderline). The discrepancy is driven by risk factors not captured by standard calculators: surgical menopause, gestational diabetes history, LDL trajectory despite statin therapy, and untreated hypertension.\n\nRisk has accelerated over the past 18 months, coinciding with surgical menopause and progressive lipid/metabolic changes.\n\nAmong 2,174 patients with matching clinical phenotype and trajectory pattern (Mayo Clinic longitudinal dataset), those who received treatment intensification at this stage had 68% LDL target achievement at 12 months vs. 31% without intensification, and 5-year MACE rates of 2.1% vs. 4.8%.\n\nPLAN:\n1. Increase atorvastatin to 40mg daily. Target LDL <100. Recheck lipids in 8-12 weeks.\n2. Start amlodipine 5mg daily for hypertension. Target BP <130/80. Recheck in 4 weeks.\n3. Recheck HbA1c and fasting glucose in 3 months. Consider metformin if HbA1c >= 6.0%.\n4. Recheck BMP with eGFR in 6-8 weeks. Order UACR. Nephrology referral if continued decline.\n5. Nutrition referral for Mediterranean dietary pattern. Exercise prescription: 150 min/week aerobic + 2x/week resistance.\n\nRationale: Treatment plan informed by individual SHAP risk decomposition, AHA/ACC 2018 cholesterol management guidelines, and trajectory-matched peer cohort evidence from 2,174 similar patients.",

  patient_summary: "Dear Sarah,\n\nAfter a thorough review of your health records and risk assessment, I want to share some important findings and a plan to protect your heart health.\n\nYour cardiovascular risk is higher than standard screening tools suggest. Our advanced assessment found that your risk is about 12.5% over the next 5 years - which puts you in a higher risk category than the standard calculator indicated (5.4%). This is because standard tools miss several important factors in your case: the impact of your early surgical menopause, your history of gestational diabetes, the trend in your cholesterol levels, and your blood pressure.\n\nThe good news: we can see exactly what is driving your risk, and we have a clear plan to address each factor. Among thousands of women in a similar situation, those who took the steps we are recommending saw their cholesterol reach healthy levels more than twice as often, and their heart event risk dropped significantly.\n\nHere is what we recommend:\n\n1. Increase your cholesterol medication (atorvastatin) from 20mg to 40mg daily. We will recheck your cholesterol in about 2-3 months.\n\n2. Start a blood pressure medication (amlodipine 5mg). Your blood pressure has been creeping up and treating it now can make a meaningful difference.\n\n3. Monitor your blood sugar more closely given your gestational diabetes history. We will recheck in 3 months.\n\n4. Check your kidney function again in 6-8 weeks. We noticed a gradual change that we want to keep a close eye on.\n\n5. Meet with a dietitian about the Mediterranean diet, which has strong evidence for heart protection. Aim for 150 minutes of moderate exercise per week.\n\nPlease don't hesitate to reach out with any questions. These changes, taken together, can significantly improve your long-term health trajectory.\n\nBest regards,\nDr. Rebecca Torres",

  evidence_brief: "CURIO PRISM EVIDENCE BRIEF\nPatient: Sarah Mitchell | Date: December 18, 2025\n\nRisk Assessment:\n- PRISM 5-year CV risk: 12.5% (High Risk)\n- PCE 5-year CV risk: 5.4% (Borderline)\n- Model AUC: 0.83-0.87 (22-28% improvement over PCE)\n\nKey Risk Drivers (SHAP decomposition):\n1. Surgical menopause at age 46: +2.3%\n2. LDL trajectory (+37% over 18mo): +1.9%\n3. Gestational diabetes history: +1.8%\n4. Untreated hypertension: +1.1%\n\nPeer Cohort Evidence:\n- Phenotype: Dyslipidemia, Treated (C10, N=5,763)\n- Trajectory: Delayed Responder (T2, N=2,174)\n- Intervention escalation at this stage: 68% target achievement at 12mo, 2.1% 5yr MACE\n- No escalation: 31% target achievement, 4.8% 5yr MACE\n\nData Source: Mayo Clinic longitudinal EHR, 152,000 women aged 45-55, 9+ year follow-up\n\nGuideline Alignment: AHA/ACC 2018 Blood Cholesterol Management, ACC/AHA 2017 Hypertension\n\nNote: Peer cohort outcomes are observational. PRISM identifies risk patterns and care gaps; clinical judgment remains essential for treatment decisions.",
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
