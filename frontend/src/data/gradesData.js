export const DR_GRADES = [
  {
    grade: 0,
    label: 'No DR',
    shortTitle: 'No Diabetic Retinopathy',
    riskLevel: 'Low Risk',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    barColor: 'bg-emerald-500',
    description:
      'No abnormalities or microaneurysms characteristic of diabetic retinopathy were detected in this fundus image.',
    nextSteps: [
      'Keep a yearly comprehensive eye exam if you live with diabetes.',
      'Maintain healthy blood sugar, blood pressure, and cholesterol levels.',
      'Consult an ophthalmologist promptly if you notice sudden blurry vision or floaters.',
    ],
  },
  {
    grade: 1,
    label: 'Mild',
    shortTitle: 'Mild Non-Proliferative DR',
    riskLevel: 'Mild Risk',
    badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
    barColor: 'bg-teal-500',
    description:
      'Early stage characterized by small areas of balloon-like swelling in the retina’s tiny blood vessels (microaneurysms).',
    nextSteps: [
      'Schedule a routine follow-up with an eye-care specialist within 6–12 months.',
      'Monitor glycemic control closely with your primary physician.',
      'Use this screening output purely as educational reference, not a clinical diagnosis.',
    ],
  },
  {
    grade: 2,
    label: 'Moderate',
    shortTitle: 'Moderate Non-Proliferative DR',
    riskLevel: 'Moderate Risk',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    barColor: 'bg-amber-500',
    description:
      'Blood vessels that nourish the retina may swell, distort, and lose their ability to transport blood properly.',
    nextSteps: [
      'Consult a qualified ophthalmologist or retina specialist within 3–6 months.',
      'Discuss closer retinal monitoring and systemic diabetes management.',
      'Do not delay professional evaluation even if your vision still feels normal.',
    ],
  },
  {
    grade: 3,
    label: 'Severe',
    shortTitle: 'Severe Non-Proliferative DR',
    riskLevel: 'High Risk',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    barColor: 'bg-orange-500',
    description:
      'Many more blood vessels are blocked, depriving blood supply to areas of the retina and signaling the body to grow new vessels.',
    nextSteps: [
      'Seek prompt evaluation from a retina specialist within 2–4 weeks.',
      'Discuss preventive clinical interventions before proliferative changes occur.',
      'Bring your full medical and diabetes history to your eye consultation.',
    ],
  },
  {
    grade: 4,
    label: 'Proliferative DR',
    shortTitle: 'Proliferative Diabetic Retinopathy (PDR)',
    riskLevel: 'Critical Risk',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    barColor: 'bg-rose-600',
    description:
      'Advanced stage where fragile new blood vessels grow along the retina and vitreous gel, carrying high risk of bleeding and vision loss.',
    nextSteps: [
      'Seek urgent consultation with an ophthalmologist or retina specialist immediately.',
      'Timely clinical treatment is essential to protect remaining vision.',
      'Do not rely on this academic prototype to guide treatment decisions.',
    ],
  },
];