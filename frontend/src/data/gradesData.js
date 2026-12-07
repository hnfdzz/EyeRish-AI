export const DR_GRADES = [
  {
    grade: 0,
    label: 'No DR',
    fullTitle: 'No Apparent Diabetic Retinopathy',
    riskLevel: 'Minimal Risk',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    barColor: 'bg-emerald-500',
    description:
      'Your retina looks healthy with no visible signs of diabetes-related blood vessel damage.',
    clinicalFindings: [
      'No microaneurysms (tiny red capillary bulges), retinal bleeding, or fatty deposits are visible.',
      'Retinal blood vessels appear normal in shape and thickness with a clear central macula.',
      'No abnormal new blood vessel growth or swelling is detected on the retinal surface.',
    ],
    pathophysiology:
      'Blood vessels in the retina remain strong and sealed, delivering oxygen normally without fluid leakage.',
    screeningInterval: 'Once every 12 months (annual routine checkup).',
    sourceStandard: 'International Clinical Diabetic Retinopathy (ICDR) Scale - Level 0 (AAO / ETDRS)',
    nextSteps: [
      'Continue routine yearly eye exams with pupil dilation to keep tracking your retinal health.',
      'Keep blood sugar (HbA1c), blood pressure, and cholesterol within your doctor’s target range.',
      'Visit an eye doctor sooner if you ever notice sudden dark spots (floaters) or blurry vision.',
    ],
  },
  {
    grade: 1,
    label: 'Mild',
    fullTitle: 'Mild Non-Proliferative Diabetic Retinopathy (NPDR)',
    riskLevel: 'Low Risk',
    badgeColor: 'bg-teal-50 text-teal-800 border-teal-200',
    barColor: 'bg-teal-500',
    description:
      'Very early signs of retinal change are present, limited strictly to tiny microscopic bulges in blood vessels (microaneurysms).',
    clinicalFindings: [
      'Microaneurysms only: microscopic red dots where tiny retinal blood vessel walls have slightly weakened and bulged.',
      'No larger retinal bleeding (hemorrhages), yellow lipid deposits, or blocked blood vessels are present.',
      'Vision usually feels completely normal at this stage, making regular screening essential.',
    ],
    pathophysiology:
      'High blood sugar gradually weakens the supporting cells of tiny retinal capillaries, causing small pinpoint bulges without major leakage yet.',
    screeningInterval: 'Every 6 to 12 months.',
    sourceStandard: 'International Clinical Diabetic Retinopathy (ICDR) Scale — Level 1 (AAO / ETDRS)',
    nextSteps: [
      'Book a follow-up eye exam with an eye specialist within 6–12 months to ensure changes stay stable.',
      'Work with your doctor to tighten blood sugar and blood pressure control—early action can stop progression.',
      'Report any subtle distortion or waviness when reading straight lines.',
    ],
  },
  {
    grade: 2,
    label: 'Moderate',
    fullTitle: 'Moderate Non-Proliferative Diabetic Retinopathy (NPDR)',
    riskLevel: 'Moderate Risk',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    barColor: 'bg-amber-500',
    description:
      'Blood vessels nourishing the retina are becoming blocked or leaky, leaving visible small spots of bleeding and fluid deposits.',
    clinicalFindings: [
      'Intraretinal hemorrhages: small dot-and-blot or flame-shaped red spots caused by minor blood leakage inside retinal layers.',
      'Hard exudates: distinct yellow-white spots formed when fats and proteins leak out of weakened vessels.',
      'Cotton-wool spots: small, fluffy white patches showing localized areas where tiny blood vessels have narrowed.',
    ],
    pathophysiology:
      'Weakened vessel walls lose their seal and begin leaking fluid, proteins, and small amounts of blood into surrounding retinal tissue.',
    screeningInterval: 'Every 3 to 6 months.',
    sourceStandard: 'International Clinical Diabetic Retinopathy (ICDR) Scale — Level 2 (AAO / ETDRS)',
    nextSteps: [
      'See an ophthalmologist or retina specialist within 3–6 months for a full dilated eye checkup.',
      'Ask for an OCT retinal scan to make sure fluid is not swelling the center of your vision (macular edema).',
      'Review your diabetes, blood pressure, and cholesterol medications closely with your physician.',
    ],
  },
  {
    grade: 3,
    label: 'Severe',
    fullTitle: 'Severe Non-Proliferative Diabetic Retinopathy (NPDR)',
    riskLevel: 'High Risk',
    badgeColor: 'bg-orange-50 text-orange-800 border-orange-200',
    barColor: 'bg-orange-500',
    description:
      'Many retinal blood vessels are now blocked, depriving large areas of the retina of oxygen and signaling the eye to grow fragile new vessels.',
    clinicalFindings: [
      'Widespread bleeding (4-2-1 Rule): More than 20 microaneurysms or blood spots across all four sections of the retina.',
      'Venous beading: Main retinal veins look swollen and uneven (like a string of sausages) in at least two sections.',
      'IRMA (abnormal bypass vessels): Twisted, dilated capillary loops trying to reroute blood around blocked areas in at least one section.',
    ],
    pathophysiology:
      'Extensive blockage starves the retina of oxygen (hypoxia), triggering strong chemical signals (VEGF) with roughly a 50% risk of advancing to Stage 4 within a year.',
    screeningInterval: 'Urgent specialist visit within 2 to 4 weeks.',
    sourceStandard: 'International Clinical Diabetic Retinopathy (ICDR) Scale — Level 3 / ETDRS 4-2-1 Rule',
    nextSteps: [
      'Schedule an appointment with a retina specialist within 2–4 weeks do not wait for your vision to blur.',
      'Discuss preventive laser treatment or eye injections with your specialist to stop fragile new vessels from forming.',
      'Avoid heavy straining or high-impact activities until a retina doctor confirms your blood vessels are stable.',
    ],
  },
  {
    grade: 4,
    label: 'Proliferative DR',
    fullTitle: 'Proliferative Diabetic Retinopathy (PDR)',
    riskLevel: 'Critical Risk',
    badgeColor: 'bg-rose-50 text-rose-800 border-rose-200',
    barColor: 'bg-rose-600',
    description:
      'Advanced stage where the oxygen-starved retina grows abnormal, fragile new blood vessels that can easily bleed and threaten eyesight.',
    clinicalFindings: [
      'Neovascularization (NVD / NVE): Fragile, web-like new blood vessels growing abnormally on the optic nerve or retinal surface.',
      'Vitreous or preretinal hemorrhage: Blood leaking from these fragile new vessels into the clear gel inside the eye, causing dark floaters or haze.',
      'Scar tissue formation: Fibrous tissue growing alongside new vessels that can pull on the retina and risk retinal detachment.',
    ],
    pathophysiology:
      'Severe oxygen shortage forces the retina to grow fragile emergency blood vessels that rupture easily and form scar tissue capable of pulling the retina out of place.',
    screeningInterval: 'Immediate / Urgent retina specialist care (within days).',
    sourceStandard: 'International Clinical Diabetic Retinopathy (ICDR) Scale — Level 4 (AAO / ETDRS)',
    nextSteps: [
      'Contact a retina specialist immediately—prompt medical treatment is critical to protect your remaining vision.',
      'Discuss proven sight-saving treatments such as anti-VEGF eye injections, laser therapy (PRP), or vitrectomy surgery.',
      'Treat sudden dark cobwebs, floating red/black spots, or a dark curtain over your vision as an eye emergency.',
    ],
  },
];