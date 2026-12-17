import type { ExplanationItem } from '../types/academy';

export const initialExplanationsData: ExplanationItem[] = [
  {
    id: 'exp-physics-kinematics',
    stage: 'high_school',
    subject: 'physics',
    format: 'worked_solution',
    titleAr: 'حركة المقذوفات بزاوية — حل مسألة اختبار نهائي بالخطوات',
    titleEn: 'Projectile Motion at an Angle — Step-by-Step Exam Solution',
    excerptAr:
      'تحليل المركبة الأفقية والرأسية للسرعة وحساب أقصى ارتفاع والمدى الأفقي لطلاب المرحلة الثانوية دون حفظ قوانين متشابكة.',
    excerptEn:
      'Decomposing horizontal and vertical velocity components to find peak height and range without memorizing tangled formulas.',
    durationOrLengthAr: '4 خطوات نموذجية',
    durationOrLengthEn: '4 Worked Steps',
    steps: [
      {
        labelAr: '1. تحليل السرعة الابتدائية (v₀ = 24 m/s, θ = 35°)',
        labelEn: '1. Decompose Initial Velocity (v₀ = 24 m/s, θ = 35°)',
        contentAr: 'نفصل الحركة إلى محور أفقي منتظم السرعة ومحور رأسي يتأثر بعجلة الجاذبية g = 9.8 m/s².',
        contentEn: 'Split motion into constant-velocity horizontal travel and gravity-governed vertical travel (g = 9.8 m/s²).',
        formula: 'v₀x = 24 cos(35°) = 19.66 m/s  |  v₀y = 24 sin(35°) = 13.77 m/s',
      },
      {
        labelAr: '2. زمن الوصول لأقصى ارتفاع وزمن التحليق الكلي',
        labelEn: '2. Time to Peak Height & Total Flight Time',
        contentAr: 'عند أقصى ارتفاع تنعدم المركبة الرأسية للسرعة (vy = 0)، ويكون زمن التحليق ضعف زمن الصعود.',
        contentEn: 'At apex, vertical velocity becomes zero (vy = 0); total flight time doubles the ascent time.',
        formula: 't_peak = 13.77 / 9.8 = 1.405 s  ⇒  T_total = 2.81 s',
      },
      {
        labelAr: '3. حساب أقصى ارتفاع (H) والمدى الأفقي (R)',
        labelEn: '3. Compute Maximum Height (H) & Horizontal Range (R)',
        contentAr: 'نعوض مباشرة في معادلة المسافة الرأسية والأفقية للحصول على النتيجة النهائية بالوحدات القياسية.',
        contentEn: 'Substitute directly into vertical and horizontal displacement equations with SI units.',
        formula: 'H = v₀y² / (2g) = 9.67 m  |  R = v₀x · T_total = 55.24 m',
      },
    ],
    keyTakeawaysAr: [
      'ارسم محاور x و y قبل كتابة أي معادلة لتجنب الخلط في الإشارات.',
      'المركبة الأفقية vx ثابتة طوال المسار بإهمال مقاومة الهواء.',
    ],
    keyTakeawaysEn: [
      'Sketch x and y axes first to prevent sign mistakes.',
      'Horizontal velocity vx stays constant when air drag is negligible.',
    ],
  },
  {
    id: 'exp-chem-organic',
    stage: 'high_school',
    subject: 'chemistry',
    format: 'summary_sheet',
    titleAr: 'خريطة تفاعلات الكيمياء العضوية — الألكانات والكحولات والأحماض',
    titleEn: 'Organic Chemistry Reaction Map — Alkanes, Alcohols & Acids',
    excerptAr:
      'ورقة مراجعة بصرية مركّزة تربط بين تفاعلات الإضافة والاستبدال والأكسدة مع شروط التفاعل والعوامل الحفازة المطلوبة في الامتحان.',
    excerptEn:
      'Focused visual sheet linking addition, substitution, and oxidation pathways with exact catalysts tested in final exams.',
    durationOrLengthAr: 'ملخص مراجعة بصري',
    durationOrLengthEn: 'Visual Revision Sheet',
    steps: [
      {
        labelAr: 'مسار الألكينات → الكحولات (الإماهة الحفزية)',
        labelEn: 'Alkene → Alcohol Pathway (Catalytic Hydration)',
        contentAr: 'إضافة الماء إلى الإيثين بوجود حمض الفوسفوريك H₃PO₄ عند 300°C تنتج الإيثانول مباشرة.',
        contentEn: 'Adding steam to ethene over H₃PO₄ catalyst at 300°C yields ethanol cleanly.',
        formula: 'C₂H₄ + H₂O —(H₃PO₄, 300°C)→ C₂H₅OH',
      },
      {
        labelAr: 'الأكسدة المتدرجة للكحولات الأولية',
        labelEn: 'Stepwise Oxidation of Primary Alcohols',
        contentAr: 'أكسدة جزئية تعطي ألدهيد، وأكسدة تامة بوجود K₂Cr₂O₇ المحمّض تعطي حمض كربوكسيلي مع تغير اللون من البرتقالي للأخضر.',
        contentEn: 'Distillation gives an aldehyde; reflux with acidified K₂Cr₂O₇ gives a carboxylic acid (orange → green shift).',
        formula: 'R-CH₂OH →[O] R-CHO →[O] R-COOH',
      },
      {
        labelAr: 'تفاعل الأسترة والتمييز العملي',
        labelEn: 'Esterification & Practical Identification',
        contentAr: 'حمض كربوكسيلي + كحول بوجود H₂SO₄ المركز يكوّن إستر ذو رائحة مميزة وماء.',
        contentEn: 'Carboxylic acid + alcohol with concentrated H₂SO₄ produces a fragrant ester and water.',
        formula: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O',
      },
    ],
    keyTakeawaysAr: [
      'احفظ ألوان الكواشف (برمنجنات البوتاسيوم وثاني كرومات البوتاسيوم) لأنها محور أسئلة التمييز.',
      'تأكد من موازنة ذرات الهيدروجين والأكسجين في معادلات الأكسدة.',
    ],
    keyTakeawaysEn: [
      'Memorize reagent color shifts (KMnO₄ and K₂Cr₂O₇) for exam distinction questions.',
      'Verify hydrogen and oxygen balance across every oxidation step.',
    ],
  },
  {
    id: 'exp-math-calc-exam',
    stage: 'high_school',
    subject: 'math',
    format: 'worked_solution',
    titleAr: 'مراجعة ليلة الامتحان: التكامل بالتعويض ومساحة المنحنى',
    titleEn: 'Final Exam Revision: Integration by Substitution & Area',
    excerptAr:
      'نموذج حل اختبار شامل يوضح متى نختار التكامل بالتعويض وكيف نحسب المساحة المحصورة بين منحنيين بدقة كاملة.',
    excerptEn:
      'Past-paper walkthrough explaining how to pick the optimal u-substitution and compute bounded areas without sign errors.',
    durationOrLengthAr: 'نموذج امتحان محلول',
    durationOrLengthEn: 'Solved Past Paper',
    steps: [
      {
        labelAr: '1. اختيار التعويض المناسب u',
        labelEn: '1. Select the Optimal u-Substitution',
        contentAr: 'لإيجاد تكامل ∫ 6x(x² + 1)² dx نلاحظ أن مشتقة ما بداخل القوس هي 2x، لذا نضع u = x² + 1.',
        contentEn: 'For ∫ 6x(x² + 1)² dx, notice the derivative of the inner expression is 2x, so let u = x² + 1.',
        formula: 'u = x² + 1  ⇒  du = 2x dx  ⇒  6x dx = 3 du',
      },
      {
        labelAr: '2. التكامل وإعادة المتغير الأصلي',
        labelEn: '2. Integrate & Back-Substitute',
        contentAr: 'نكامل بالنسبة إلى u ثم نعوض بقيمة x² + 1 مع التحقق بالاشتقاق السريع.',
        contentEn: 'Integrate with respect to u, restore x² + 1, and verify by quick differentiation.',
        formula: '∫ 3u² du = u³ + C = (x² + 1)³ + C',
      },
    ],
    keyTakeawaysAr: [
      'تغيير حدود التكامل المحدود إلى قيم u يوفر خطوة الرجوع ويقلل أخطاء التعويض.',
    ],
    keyTakeawaysEn: [
      'Converting definite integral limits into u-values saves time and eliminates substitution slips.',
    ],
  },
  {
    id: 'exp-engineering-thermo',
    stage: 'undergraduate',
    subject: 'engineering',
    format: 'worked_solution',
    titleAr: 'التحليل الحراري لتبريد حزمة بطاريات — أساسيات ANSYS CFD',
    titleEn: 'Battery Pack Thermal Cooling — ANSYS CFD Fundamentals',
    excerptAr:
      'شرح منهجي لضبط شروط الحدود (Boundary Conditions)، حساب رقم رينولدز، وتقييم هبوط الضغط ودرجة الحرارة القصوى للخلايا.',
    excerptEn:
      'Methodical setup of boundary conditions, Reynolds number calculation, pressure drop, and peak cell temperature evaluation.',
    durationOrLengthAr: 'شرح هندسي تطبيقي',
    durationOrLengthEn: 'Applied Engineering Guide',
    steps: [
      {
        labelAr: '1. تحديد الحمل الحراري ومعامل التدفق',
        labelEn: '1. Define Heat Generation & Flow Regime',
        contentAr: 'نحسب التدفق الكتلي لسائل التبريد بناءً على الطاقة المبددة Q والفرق الحراري المسموح ΔT = 5 K.',
        contentEn: 'Calculate coolant mass flow rate from dissipated heat Q and target temperature rise ΔT = 5 K.',
        formula: 'ṁ = Q / (c_p · ΔT) = 420 / (4182 × 5) = 0.0201 kg/s',
      },
      {
        labelAr: '2. ضبط الشبكة (Mesh Independence) في ANSYS',
        labelEn: '2. Mesh Independence Study in ANSYS',
        contentAr: 'نختبر 3 كثافات للشبكة حتى يقل التغير في درجة الحرارة القصوى عن 0.5% مع y+ < 1 عند الجدران.',
        contentEn: 'Compare 3 mesh densities until peak cell temperature varies by <0.5% with boundary-layer y+ < 1.',
        formula: 'ΔT_max error = |312.4 - 312.1| / 312.1 = 0.096% (Converged)',
      },
    ],
    keyTakeawaysAr: [
      'لا تعتمد نتائج المحاكاة قبل إرفاق جدول استقلالية الشبكة (Mesh Independence).',
    ],
    keyTakeawaysEn: [
      'Always document a Mesh Independence table before finalizing CFD conclusions.',
    ],
  },
  {
    id: 'exp-spss-regression',
    stage: 'postgraduate',
    subject: 'statistics',
    format: 'summary_sheet',
    titleAr: 'تفسير جدول الانحدار الخطي المتعدد في SPSS بأسلوب APA',
    titleEn: 'Interpreting Multiple Linear Regression in SPSS (APA Style)',
    excerptAr:
      'دليل عملي لطلاب الماجستير والدكتوراه لقراءة قيم R² وANOVA وBeta وVIF وتحويل مخرجات SPSS إلى فقرة نتائج أكاديمية متكاملة.',
    excerptEn:
      'Practical postgraduate guide turning raw SPSS output (R², F-test, Beta, VIF) into a publication-ready APA results paragraph.',
    durationOrLengthAr: 'دليل تحليل SPSS',
    durationOrLengthEn: 'SPSS APA Walkthrough',
    steps: [
      {
        labelAr: '1. فحص جودة النموذج الكلي (Model Summary & ANOVA)',
        labelEn: '1. Check Overall Model Fit (Model Summary & ANOVA)',
        contentAr: 'قيمة R² = 0.64 تعني أن المتغيرات المستقلة تفسر 64% من التباين، ومعنوية الاختبار Sig. < 0.001 تثبت صلاحية النموذج.',
        contentEn: 'R² = 0.64 indicates predictors explain 64% of variance, with F(3, 146) = 86.4, p < .001 confirming fit.',
        formula: 'F(3, 146) = 86.42, p < .001, Adjusted R² = .632',
      },
      {
        labelAr: '2. فحص التداخل الخطي (Multicollinearity — VIF)',
        labelEn: '2. Verify Absence of Multicollinearity (VIF)',
        contentAr: 'جميع قيم معامل تضخم التباين VIF أقل من 5 (تتراوح بين 1.18 و2.04)، ما يؤكد عدم وجود تداخل خطي مضلل.',
        contentEn: 'All Variance Inflation Factors remain below 5 (range 1.18–2.04), confirming clean predictor independence.',
        formula: 'VIF_max = 2.04 < 5.0  |  Tolerance_min = 0.49 > 0.20',
      },
    ],
    keyTakeawaysAr: [
      'اعتمد على المعامل المعياري Standardized Beta عند مقارنة قوة تأثير المتغيرات المختلفة.',
    ],
    keyTakeawaysEn: [
      'Use Standardized Beta weights when comparing relative predictor strength.',
    ],
  },
  {
    id: 'exp-python-dsa',
    stage: 'undergraduate',
    subject: 'programming',
    format: 'worked_solution',
    titleAr: 'خوارزمية البحث الثنائي وتحليل التعقيد الزمني في Python',
    titleEn: 'Binary Search & Time Complexity Analysis in Python',
    excerptAr:
      'شرح عملي لكتابة خوارزمية Binary Search نظيفة وخالية من أخطاء الحدود، مع مقارنة الأداء O(log n) مقابل البحث الخطي O(n).',
    excerptEn:
      'Writing bug-free iterative Binary Search in Python and proving O(log n) efficiency vs. O(n) linear scan.',
    durationOrLengthAr: 'كود + تحليل تعقيد',
    durationOrLengthEn: 'Code + Complexity',
    steps: [
      {
        labelAr: '1. تنفيذ الدالة التكرارية بدون استهلاك إضافي للذاكرة',
        labelEn: '1. Iterative Implementation with O(1) Space',
        contentAr: 'نضبط المؤشرين left و right ونقلص مجال البحث للنصف في كل تكرار حتى إيجاد العنصر أو انتهاء المجال.',
        contentEn: 'Maintain left/right pointers and halve the search interval on each pass until the target matches.',
        formula:
          'def binary_search(arr, target):\n  lo, hi = 0, len(arr) - 1\n  while lo <= hi:\n    mid = lo + (hi - lo) // 2\n    if arr[mid] == target: return mid\n    if arr[mid] < target: lo = mid + 1\n    else: hi = mid - 1\n  return -1',
      },
      {
        labelAr: '2. تحليل التعقيد الزمني والمكاني',
        labelEn: '2. Time & Space Complexity Proof',
        contentAr: 'بعد k خطوة يصبح حجم المجال n / 2^k = 1، ومنها k = log₂(n) مما يضمن سرعة فائقة للبيانات المرتبة.',
        contentEn: 'After k iterations the remaining slice is n / 2^k = 1, giving k = log₂(n) comparisons.',
        formula: 'Time: O(log n)  |  Auxiliary Space: O(1)',
      },
    ],
    keyTakeawaysAr: [
      'تأكد دائماً من اختبار الحالات الحدية: مصفوفة فارغة، أول عنصر، وآخر عنصر.',
    ],
    keyTakeawaysEn: [
      'Always unit-test edge cases: empty list, first index, last index, and missing target.',
    ],
  },
  {
    id: 'exp-translation-academic',
    stage: 'postgraduate',
    subject: 'translation',
    format: 'summary_sheet',
    titleAr: 'الترجمة الأكاديمية الدقيقة — تحويل المصطلحات البحثية دون حرفية',
    titleEn: 'Precision Academic Translation — Avoiding Literal Pitfalls',
    excerptAr:
      'مقارنة تطبيقية بين الترجمة الآلية الحرفية والترجمة الأكاديمية المحررة لملخصات رسائل الماجستير والأوراق العلمية المحكّمة.',
    excerptEn:
      'Side-by-side transformation of machine-translated abstracts into natural, publication-ready bilingual academic prose.',
    durationOrLengthAr: 'نماذج مقارنة وتحرير',
    durationOrLengthEn: 'Bilingual Editing Guide',
    steps: [
      {
        labelAr: 'مثال تطبيقي: صياغة فرضية بحثية',
        labelEn: 'Example: Rendering a Research Hypothesis',
        contentAr:
          'بدلاً من الترجمة الحرفية الركيكة "هذه الورقة تنظر في تأثير..." نستخدم الصياغة المحكمة: "تتناول هذه الدراسة أثر التحول الرقمي على كفاءة الأداء المؤسسي".',
        contentEn:
          'Replace literal calques with idiomatic academic register: "This study investigates the mediating impact of digital governance on institutional efficiency."',
      },
      {
        labelAr: 'توحيد مسرد المصطلحات (Terminology Consistency)',
        labelEn: 'Terminology Glossary Consistency',
        contentAr: 'نثبّت ترجمة المصطلح المفتاحي في كامل البحث (مثل: Reliability = الثبات، Validity = الصدق) لضمان اتساق لجنة التحكيم.',
        contentEn: 'Lock core terms across chapters (e.g., Reliability vs. Validity) to meet peer-review editorial standards.',
      },
    ],
    keyTakeawaysAr: [
      'مراجعة التراكيب المبنية للمجهول والروابط المنطقية ترفع جودة القبول في المجلات المحكمة.',
    ],
    keyTakeawaysEn: [
      'Refining logical transitions and voice elevates clarity for peer-reviewed journals.',
    ],
  },
  {
    id: 'exp-research-proposal',
    stage: 'postgraduate',
    subject: 'research',
    format: 'summary_sheet',
    titleAr: 'هيكلة خطة البحث العلمي (Research Proposal) المقبولة من المرة الأولى',
    titleEn: 'Structuring a First-Pass Approved Research Proposal',
    excerptAr:
      'مخطط عملي يربط الفجوة البحثية بأسئلة الدراسة والمنهجية وأدوات جمع البيانات بأسلوب أكاديمي محكم.',
    excerptEn:
      'Blueprint aligning the literature gap, research questions, methodology matrix, and sampling design.',
    durationOrLengthAr: 'مخطط خطة بحث',
    durationOrLengthEn: 'Proposal Framework',
    steps: [
      {
        labelAr: '1. صياغة الفجوة البحثية في 3 جمل محكمة',
        labelEn: '1. Framing the Research Gap in 3 Tight Sentences',
        contentAr: 'نبدأ بما أثبتته الدراسات السابقة، ثم نوضح القصور السياقي أو المنهجي، ثم نحدد مساهمة دراستك بوضوح.',
        contentEn: 'State established consensus, pinpoint the methodological/contextual gap, then declare your exact contribution.',
      },
      {
        labelAr: '2. مصفوفة مواءمة الأسئلة مع أدوات التحليل',
        labelEn: '2. Question-to-Method Alignment Matrix',
        contentAr: 'كل سؤال بحثي يجب أن يقابله متغير قابل للقياس وأداة إحصائية أو نوعية محددة مسبقاً.',
        contentEn: 'Every research question maps 1-to-1 to a measurable construct and defined statistical or qualitative test.',
      },
    ],
    keyTakeawaysAr: [
      'التوثيق المحدث (آخر 5 سنوات) يمنح خطة البحث قوة فورية أمام اللجنة.',
    ],
    keyTakeawaysEn: [
      'Anchoring literature citations within the last 5 years strengthens committee review.',
    ],
  },
  {
    id: 'exp-design-slides-video',
    stage: 'undergraduate',
    subject: 'design',
    format: 'video',
    titleAr: 'أسرار تصميم شرائح مناقشة مشروع التخرج بجاذبية بصرية',
    titleEn: 'Designing High-Impact Capstone Defense Presentations',
    excerptAr:
      'شرح مرئي قصير لقاعدة الهرم البصري، توزيع المساحات البيضاء، وتحويل الجداول الكثيفة إلى شرائح واضحة أمام لجنة المناقشة.',
    excerptEn:
      'Visual walkthrough of visual hierarchy, whitespace balance, and converting dense tables into clear defense slides.',
    durationOrLengthAr: 'فيديو شرح · 02:45',
    durationOrLengthEn: 'Explainer · 02:45',
    imageUrl: '/src/assets/images/zad_after_polished_1797522126307.jpg',
    videoUrl: '',
    steps: [
      {
        labelAr: 'قاعدة الفكرة الواحدة لكل شريحة',
        labelEn: 'One Core Message Per Slide Rule',
        contentAr: 'استبدل الفقرات الطويلة بـ 3 نقاط مركزة مع رسم بياني بارز يوجّه عين الممتحن مباشرة للنتيجة.',
        contentEn: 'Replace wall-of-text paragraphs with 3 crisp takeaways paired with a single focal data visual.',
      },
      {
        labelAr: 'توحيد الشبكة اللونية (60-30-10)',
        labelEn: '60-30-10 Color Discipline',
        contentAr: 'خلفية نظيفة بنسبة 60%، لون أساسي هادئ 30%، ولون إبراز واحد 10% للرقم أو الاستنتاج الأهم.',
        contentEn: '60% clean neutral canvas, 30% structural surface, and 10% accent strictly on the headline takeaway.',
      },
    ],
    keyTakeawaysAr: [
      'لا تنسَ اختبار وضوح الخط على شاشة العرض (حد أدنى 18pt للنصوص الأساسية).',
    ],
    keyTakeawaysEn: [
      'Always keep body slide copy at least 18pt for projector readability.',
    ],
  },
];
