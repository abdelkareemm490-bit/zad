import type { PortfolioItem } from '../types/academy';

/**
 * Pre-wired Portfolio Vault entries mapped to exact local paths under /portfolio/...
 * Related multi-page deliverables are grouped cleanly for Next/Previous inspection inside the Protected Preview Modal.
 * Zero download buttons are exposed anywhere in the UI.
 */
export const initialPortfolioData: PortfolioItem[] = [
  // --- RESEARCH ---
  {
    id: 'port-research-proposal',
    category: 'research',
    titleAr: 'خطة بحث دراسات عليا (Postgraduate Proposal)',
    titleEn: 'Postgraduate Research Proposal',
    subtitleAr: 'إعداد منهجي كامل مع صياغة الفجوة البحثية، المنهجية، وتوثيق APA محدث.',
    subtitleEn: 'Comprehensive proposal structure covering literature gap, methodology matrix, and APA citations.',
    stageLabelAr: 'دراسات عليا · ماجستير',
    stageLabelEn: 'Postgraduate · Master’s',
    toolsAr: 'APA 7th · Word · Mendeley',
    toolsEn: 'APA 7th · Word · Mendeley',
    pages: [
      {
        imageUrl: '/portfolio/research/01_postgraduate_proposal.jpg',
        fallbackImage: '/src/assets/images/zad_after_polished_1797522126307.jpg',
        captionAr: 'صفحة من خطة البحث المعتمدة — تنسيق أكاديمي محكم',
        captionEn: 'Approved postgraduate proposal page — structured academic layout',
      },
    ],
  },
  {
    id: 'port-management-consultancy',
    category: 'research',
    titleAr: 'تقرير استشاري إداري وتحليل استراتيجي',
    titleEn: 'Management Consultancy Analytical Report',
    subtitleAr: 'تحليل حالة إدارية متقدمة مع مصفوفات SWOT وPESTEL وتوصيات تنفيذية.',
    subtitleEn: 'Executive business case analysis integrating SWOT/PESTEL frameworks and measurable KPIs.',
    stageLabelAr: 'جامعي · إدارة أعمال',
    stageLabelEn: 'Undergrad · Business',
    toolsAr: 'Harvard Style · Strategic Analysis',
    toolsEn: 'Harvard Style · Strategic Analysis',
    pages: [
      {
        imageUrl: '/portfolio/research/02_management_consultancy.jpg',
        captionAr: 'معاينة التقرير الاستشاري الإداري',
        captionEn: 'Management consultancy report preview',
      },
    ],
  },
  {
    id: 'port-analytical-report',
    category: 'research',
    titleAr: 'تقرير بحثي تحليلي ومراجعة أدبيات',
    titleEn: 'Analytical Research Report & Synthesis',
    subtitleAr: 'دراسة تحليلية مقارنة مدعمة بجداول النتائج ومناقشة نقدية موثقة.',
    subtitleEn: 'Comparative analytical study backed by structured tables and critical literature discussion.',
    stageLabelAr: 'جامعي · دراسات عليا',
    stageLabelEn: 'Undergrad · Postgrad',
    toolsAr: 'Academic Research · Data Synthesis',
    toolsEn: 'Academic Research · Data Synthesis',
    pages: [
      {
        imageUrl: '/portfolio/research/03_analytical_research_report.jpg',
        captionAr: 'مقتطف من التقرير البحثي التحليلي',
        captionEn: 'Analytical research report spread',
      },
    ],
  },
  {
    id: 'port-arabic-portfolio',
    category: 'research',
    titleAr: 'ملف إنجاز أكاديمي عربي متكامل (صفحتان)',
    titleEn: 'Arabic Academic Portfolio (2 Pages)',
    subtitleAr: 'تصميم وتنسيق ملف إنجاز طلابي شامل يضم الغلاف الاحترافي وجدول المتابعة الأسبوعي.',
    subtitleEn: 'Structured Arabic student portfolio featuring a custom cover and weekly progress tracker.',
    stageLabelAr: 'ثانوي · جامعي',
    stageLabelEn: 'High School · Undergrad',
    toolsAr: 'تصميم تحريري · تنسيق عربي',
    toolsEn: 'Editorial Formatting · Arabic RTL',
    pages: [
      {
        imageUrl: '/portfolio/research/04_arabic_portfolio_cover.jpg',
        captionAr: 'الصفحة 1: غلاف ملف الإنجاز الأكاديمي العربي',
        captionEn: 'Page 1: Arabic Academic Portfolio Cover',
      },
      {
        imageUrl: '/portfolio/research/05_arabic_portfolio_weekly.jpg',
        captionAr: 'الصفحة 2: نموذج التوثيق والمتابعة الأسبوعية',
        captionEn: 'Page 2: Weekly Progress Documentation Sheet',
      },
    ],
  },

  // --- ENGINEERING ---
  {
    id: 'port-battery-cooling',
    category: 'engineering',
    titleAr: 'حزمة تبريد بطاريات — تصميم وتحليل حراري كامل',
    titleEn: 'Battery Cooling Package — Thermal Design',
    subtitleAr: 'تصميم نظام إدارة حرارية لحزمة بطاريات مع تقييم توزيع درجات الحرارة وكفاءة القنوات.',
    subtitleEn: 'Thermal management assembly evaluating cooling channel efficiency and thermal uniformity.',
    stageLabelAr: 'هندسة ميكانيكية وطاقة',
    stageLabelEn: 'Mechanical & Thermal Eng.',
    toolsAr: 'SolidWorks · ANSYS Thermal',
    toolsEn: 'SolidWorks · ANSYS Thermal',
    pages: [
      {
        imageUrl: '/portfolio/engineering/06_battery_cooling_package.jpg',
        captionAr: 'منظومة تبريد حزمة البطاريات — التجميع والتوزيع الحراري',
        captionEn: 'Battery cooling package assembly and thermal evaluation',
      },
    ],
  },
  {
    id: 'port-ansys-cfd',
    category: 'engineering',
    titleAr: 'محاكاة ديناميكا الموائع (ANSYS CFD Simulation)',
    titleEn: 'ANSYS CFD Fluid Flow Simulation',
    subtitleAr: 'دراسة خطوط التدفق وتوزيع الضغط والسرعة مع تحليل استقلالية الشبكة وتقرير فني.',
    subtitleEn: 'Streamline velocity, pressure drop contours, and convergence verification study.',
    stageLabelAr: 'جامعي · دراسات عليا',
    stageLabelEn: 'Undergrad · Postgrad',
    toolsAr: 'ANSYS Fluent · CFD Post',
    toolsEn: 'ANSYS Fluent · CFD Post',
    pages: [
      {
        imageUrl: '/portfolio/engineering/07_ansys_cfd_simulation.jpg',
        captionAr: 'نتائج محاكاة التدفق والسرعة في ANSYS CFD',
        captionEn: 'ANSYS CFD velocity and pressure contour visualization',
      },
    ],
  },
  {
    id: 'port-solidworks-loader',
    category: 'engineering',
    titleAr: 'تجميع آلية جرافة أمامية (SolidWorks Front Loader)',
    titleEn: 'SolidWorks Front Loader Assembly',
    subtitleAr: 'نمذجة ثلاثية الأبعاد كاملة للأذرع الهيدروليكية والمفاصل مع دراسة التداخل الحركي.',
    subtitleEn: 'Multi-part 3D mechanical assembly of hydraulic linkages and kinematic joint mates.',
    stageLabelAr: 'هندسة ميكانيكية',
    stageLabelEn: 'Mechanical Engineering',
    toolsAr: 'SolidWorks Assembly · Rendering',
    toolsEn: 'SolidWorks Assembly · Rendering',
    pages: [
      {
        imageUrl: '/portfolio/engineering/08_solidworks_front_loader.jpg',
        captionAr: 'نموذج التجميع ثلاثي الأبعاد للجرافة الأمامية',
        captionEn: '3D SolidWorks Front Loader mechanical assembly',
      },
    ],
  },
  {
    id: 'port-solidworks-parts',
    category: 'engineering',
    titleAr: 'نماذج ميكانيكية دقيقة — وصلة كاردان وقطعة أنابيب (صفحتان)',
    titleEn: 'Precision SolidWorks Parts — Universal Joint & Pipe (2 Views)',
    subtitleAr: 'تصميم قطع ميكانيكية قياسية بدقة أبعاد عالية جاهزة للتصنيع والتحليل الإجهادي.',
    subtitleEn: 'Parametric mechanical components built to engineering tolerances for FEA and manufacturing.',
    stageLabelAr: 'جامعي · تصميم ميكانيكي',
    stageLabelEn: 'Undergrad · CAD Design',
    toolsAr: 'SolidWorks · Parametric CAD',
    toolsEn: 'SolidWorks · Parametric CAD',
    pages: [
      {
        imageUrl: '/portfolio/engineering/09_solidworks_universal_joint.jpg',
        captionAr: 'نموذج 1: وصلة كاردان ميكانيكية (Universal Joint)',
        captionEn: 'View 1: Mechanical Universal Joint Assembly',
      },
      {
        imageUrl: '/portfolio/engineering/10_solidworks_pipe_part.jpg',
        captionAr: 'نموذج 2: تصميم قطعة الأنابيب القياسية (Pipe Part)',
        captionEn: 'View 2: Parametric Pipe Flange Part',
      },
    ],
  },
  {
    id: 'port-autocad-blueprint',
    category: 'engineering',
    titleAr: 'مخطط هندسي تنفيذي (AutoCAD Blueprint)',
    titleEn: 'AutoCAD Technical Blueprint',
    subtitleAr: 'رسومات ثنائية الأبعاد دقيقة بالمساقط والمحاور والأبعاد القياسية وجدول اللوحة.',
    subtitleEn: 'Dimensioned 2D CAD technical drawings with layered annotations and title block.',
    stageLabelAr: 'هندسة مدنية ومعمارية وميكانيكية',
    stageLabelEn: 'Civil, Architectural & Mech.',
    toolsAr: 'AutoCAD 2D · Technical Drafting',
    toolsEn: 'AutoCAD 2D · Technical Drafting',
    pages: [
      {
        imageUrl: '/portfolio/engineering/11_autocad_blueprint.jpg',
        captionAr: 'لوحة المخطط الهندسي التنفيذي ببرنامج AutoCAD',
        captionEn: 'Detailed AutoCAD technical blueprint sheet',
      },
    ],
  },

  // --- WEBSITES ---
  {
    id: 'port-arabic-eportfolio',
    category: 'websites',
    titleAr: 'واجهة ملف إنجاز رقمي عربي (Arabic E-Portfolio UI)',
    titleEn: 'Arabic Student E-Portfolio Interface',
    subtitleAr: 'منصة ويب عربية متجاوبة لعرض الأعمال والشهادات والمشاريع الطلابية بأناقة وسرعة.',
    subtitleEn: 'Responsive RTL digital portfolio web interface showcasing student credentials and artifacts.',
    stageLabelAr: 'مشاريع ويب طلابية',
    stageLabelEn: 'Student Web Showcase',
    toolsAr: 'React · Tailwind · RTL UI',
    toolsEn: 'React · Tailwind · RTL UI',
    pages: [
      {
        imageUrl: '/portfolio/websites/12_arabic_eportfolio_ui.jpg',
        captionAr: 'الواجهة الرئيسية لملف الإنجاز الرقمي العربي',
        captionEn: 'Arabic E-Portfolio main responsive layout',
      },
    ],
  },
  {
    id: 'port-arabic-media-site',
    category: 'websites',
    titleAr: 'موقع إعلامي وتعليمي عربي (واجهتان)',
    titleEn: 'Arabic Media & Content Hub (2 Views)',
    subtitleAr: 'تصميم وتطوير بوابة محتوى عربية متكاملة مع قائمة تنقل مرنة وتجربة قراءة مريحة.',
    subtitleEn: 'Modern Arabic editorial and media web portal with clean navigation hierarchy.',
    stageLabelAr: 'إعلام وتقنية معلومات',
    stageLabelEn: 'Media & Computer Science',
    toolsAr: 'Responsive Web · UI/UX',
    toolsEn: 'Responsive Web · UI/UX',
    pages: [
      {
        imageUrl: '/portfolio/websites/13_arabic_media_home.jpg',
        captionAr: 'الواجهة 1: الصفحة الرئيسية للموقع الإعلامي العربي',
        captionEn: 'View 1: Arabic Media Portal Home Page',
      },
      {
        imageUrl: '/portfolio/websites/14_arabic_media_menu.jpg',
        captionAr: 'الواجهة 2: قائمة الأقسام والتصفح المتجاوب',
        captionEn: 'View 2: Interactive Navigation Menu & Sections',
      },
    ],
  },
  {
    id: 'port-english-edu-site',
    category: 'websites',
    titleAr: 'منصة تعليمية إنجليزية متكاملة (3 واجهات)',
    titleEn: 'English Educational Platform (3 Views)',
    subtitleAr: 'موقع تعليمي تفاعلي يشمل واجهة افتتاحية قوية، قائمة تصفح منظمة، وأقسام للمحتوى والدورات.',
    subtitleEn: 'Full educational website featuring hero section, navigation drawer, and structured learning modules.',
    stageLabelAr: 'مشاريع تخرج برمجية',
    stageLabelEn: 'CS & EdTech Capstone',
    toolsAr: 'Frontend Dev · Interactive UI',
    toolsEn: 'Frontend Dev · Interactive UI',
    pages: [
      {
        imageUrl: '/portfolio/websites/15_english_edu_hero.jpg',
        captionAr: 'الواجهة 1: القسم الافتتاحي للمنصة التعليمية',
        captionEn: 'View 1: Educational Website Hero Banner',
      },
      {
        imageUrl: '/portfolio/websites/16_english_edu_menu.jpg',
        captionAr: 'الواجهة 2: نظام القوائم والوصول السريع',
        captionEn: 'View 2: Structured Navigation Menu',
      },
      {
        imageUrl: '/portfolio/websites/17_english_edu_sections.jpg',
        captionAr: 'الواجهة 3: أقسام المقررات والمحتوى التفاعلي',
        captionEn: 'View 3: Curriculum & Interactive Sections',
      },
    ],
  },

  // --- GRAPHICS & PRESENTATIONS ---
  {
    id: 'port-trifold-brochure',
    category: 'graphics',
    titleAr: 'مطوية توعوية ثلاثية (الوجهان الأمامي والخلفي)',
    titleEn: 'Tri-Fold Educational Brochure (Front & Back)',
    subtitleAr: 'تصميم طباعي متوازن بتوزيع معلوماتي واضح وهوية بصرية جاهزة للطباعة والفعاليات الجامعية.',
    subtitleEn: 'Print-ready tri-fold brochure combining clean typographic hierarchy with balanced column grids.',
    stageLabelAr: 'تصميم طباعي وفعاليات',
    stageLabelEn: 'Print & Campus Campaigns',
    toolsAr: 'Illustrator · Print Layout',
    toolsEn: 'Illustrator · Print Layout',
    pages: [
      {
        imageUrl: '/portfolio/graphics/18_trifold_brochure_front.jpg',
        captionAr: 'الوجه 1: التصميم الخارجي للمطوية الثلاثية',
        captionEn: 'Side 1: Tri-Fold Brochure Front Exterior',
      },
      {
        imageUrl: '/portfolio/graphics/19_trifold_brochure_back.jpg',
        captionAr: 'الوجه 2: التصميم الداخلي للمحتوى والإنفوجرافيك',
        captionEn: 'Side 2: Tri-Fold Brochure Interior Spread',
      },
    ],
  },
  {
    id: 'port-awareness-carousel',
    category: 'graphics',
    titleAr: 'سلسلة كاروسيل توعوية متكاملة (5 شرائح)',
    titleEn: 'Educational Awareness Carousel (5 Slides)',
    subtitleAr: 'سلسلة بصرية مترابطة من 5 شرائح بتسلسل قصصي يجذب القارئ ويختصر المفاهيم المعقدة.',
    subtitleEn: 'Cohesive 5-slide visual storytelling deck distilling complex academic topics into crisp frames.',
    stageLabelAr: 'محتوى رقمي ومبادرات',
    stageLabelEn: 'Digital Media & Initiatives',
    toolsAr: 'Visual Storytelling · Social Deck',
    toolsEn: 'Visual Storytelling · Social Deck',
    pages: [
      {
        imageUrl: '/portfolio/graphics/20_carousel_slide_1.jpg',
        captionAr: 'الشريحة 1 من 5: الغلاف والمدخل البصري',
        captionEn: 'Slide 1 of 5: Title & Visual Hook',
      },
      {
        imageUrl: '/portfolio/graphics/21_carousel_slide_2.jpg',
        captionAr: 'الشريحة 2 من 5: عرض الفكرة الأساسية',
        captionEn: 'Slide 2 of 5: Core Concept Breakdown',
      },
      {
        imageUrl: '/portfolio/graphics/22_carousel_slide_3.jpg',
        captionAr: 'الشريحة 3 من 5: المقارنة والأدلة',
        captionEn: 'Slide 3 of 5: Comparison & Evidence',
      },
      {
        imageUrl: '/portfolio/graphics/23_carousel_slide_4.jpg',
        captionAr: 'الشريحة 4 من 5: التطبيق العملي',
        captionEn: 'Slide 4 of 5: Practical Application',
      },
      {
        imageUrl: '/portfolio/graphics/24_carousel_slide_5.jpg',
        captionAr: 'الشريحة 5 من 5: الخلاصة والتوصية',
        captionEn: 'Slide 5 of 5: Summary & Key Takeaway',
      },
    ],
  },
  {
    id: 'port-academic-slides',
    category: 'graphics',
    titleAr: 'عروض PowerPoint أكاديمية — الإمام الغزالي والعمل الجماعي (شريحتان)',
    titleEn: 'Academic PowerPoint Slides — Al-Ghazali & Group Work (2 Slides)',
    subtitleAr: 'نماذج شرائح جامعية مصممة خصيصاً للمناقشات والعروض الصفية بتباين بصري راقٍ.',
    subtitleEn: 'Bespoke presentation slides tailored for humanities and seminar discussions.',
    stageLabelAr: 'علوم إنسانية · جامعي',
    stageLabelEn: 'Humanities · Undergrad',
    toolsAr: 'PowerPoint · Visual Hierarchy',
    toolsEn: 'PowerPoint · Visual Hierarchy',
    pages: [
      {
        imageUrl: '/portfolio/graphics/25_slide_alghazali.jpg',
        captionAr: 'الشريحة 1: عرض تقديمي عن منهج الإمام الغزالي',
        captionEn: 'Slide 1: Al-Ghazali Academic Presentation Slide',
      },
      {
        imageUrl: '/portfolio/graphics/26_slide_group_work.jpg',
        captionAr: 'الشريحة 2: عرض مهارات العمل الجماعي وإدارة الفرق',
        captionEn: 'Slide 2: Teamwork & Group Dynamics Slide',
      },
    ],
  },

  // --- AI MEDIA ---
  {
    id: 'port-ai-video-scenes',
    category: 'ai_media',
    titleAr: 'مشاهد سينمائية تعليمية بالذكاء الاصطناعي (لقطتان)',
    titleEn: 'AI Educational Documentary Scenes (2 Frames)',
    subtitleAr: 'إنتاج لقطات بصرية سينمائية مخصصة للعروض الجامعية والفيديوهات العلمية والتوعوية.',
    subtitleEn: 'Cinematic AI-directed visual frames crafted for university presentations and science explainers.',
    stageLabelAr: 'استوديو الفيديو والذكاء الاصطناعي',
    stageLabelEn: 'AI Video & Motion Studio',
    toolsAr: 'AI Direction · Motion Editing',
    toolsEn: 'AI Direction · Motion Editing',
    pages: [
      {
        imageUrl: '/portfolio/ai_media/27_ai_video_scene_1.jpg',
        fallbackImage: '/src/assets/images/zad_ai_cinema_science_1797522125927.jpg',
        captionAr: 'المشهد 1: لقطة بصرية علمية سينمائية بالذكاء الاصطناعي',
        captionEn: 'Scene 1: AI Science Documentary Frame',
      },
      {
        imageUrl: '/portfolio/ai_media/28_ai_video_scene_2.jpg',
        fallbackImage: '/src/assets/images/zad_ai_cinema_motion_1797522128598.jpg',
        captionAr: 'المشهد 2: لقطة موشن وهندسة بصرية متقدمة',
        captionEn: 'Scene 2: AI Engineering & Motion Visualization Frame',
      },
    ],
  },
];
