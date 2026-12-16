/**
 * ============================================================================
 * ملف بيانات المشاريع (Projects Data Configuration)
 * ============================================================================
 * لإضافة مشروع جديد أو إعادة ترتيب المشاريع:
 * 1. عدّل قيمة `rank` للتحكم بترتيب الظهور في شبكة Bento (1 = البطاقة الرئيسية الكبرى).
 * 2. استخدم `featured: true` للمشروع المميز الأول ليظهر بحجم مضاعف (Hero Card).
 * 3. اختر التصنيف من القائمة المحددة في `ProjectCategory` ليتوافق مع شريط الفلترة.
 * 4. اكتب أسماء التقنيات داخل `techStack` بالإنجليزية؛ يتم عرضها تلقائياً من اليسار لليمين (LTR).
 */

export type ProjectCategory = 'ألعاب وتجارب 3D' | 'تطبيقات ويب' | 'أدوات ومحاكاة';

export type FilterCategory = 'الكل' | ProjectCategory;

export const FILTER_CATEGORIES: FilterCategory[] = [
  'الكل',
  'ألعاب وتجارب 3D',
  'تطبيقات ويب',
  'أدوات ومحاكاة',
];

export interface Project {
  /** المعرّف الفريد للمشروع */
  id: string;
  /** اسم المشروع */
  title: string;
  /** وصف موجز ومباشر يوضح القيمة الهندسية للمشروع */
  description: string;
  /** ترتيب المشروع في العرض (1 للأعلى أولوية، ثم 2 و3 للبطاقات المتوسطة) */
  rank: number;
  /** التصنيف المستخدم في أزرار التصفية */
  category: ProjectCategory;
  /** قائمة التقنيات المستخدمة (تُعرض باتجاه LTR) */
  techStack: string[];
  /** رابط المعاينة الحية للمشروع */
  liveUrl: string;
  /** رابط المستودع البرمجي على GitHub */
  githubUrl: string;
  /** يحدد ما إذا كان المشروع يحتل بطاقة الواجهة الرئيسية */
  featured: boolean;
  /** مسار صورة المعاينة البصرية الاختيارية */
  previewImage?: string;
  /** نقاط قوة هندسية مختصرة تظهر داخل نافذة التفاصيل */
  highlights?: string[];
  /** سنة الإطلاق أو التحديث الأخير */
  year?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'chaos-operation-blackout',
    title: 'Chaos — Operation Blackout',
    description:
      'لعبة تصويب تكتيكية ثلاثية الأبعاد (3D Tactical FPS) تعمل مباشرة عبر المتصفح بأداء سلس، مدعومة بمجسمات 3D واقعية ومؤثرات صوتية تفاعلية.',
    rank: 1,
    category: 'ألعاب وتجارب 3D',
    techStack: ['Three.js', 'WebGL', 'JavaScript', 'HTML5', '3D Assets'],
    liveUrl: 'https://ysshyshsyshssbisthbsbsh-gif.github.io/Chaos/',
    githubUrl: 'https://github.com/ysshyshsyshssbisthbsbsh-gif/Chaos',
    featured: true,
    previewImage: '/src/assets/images/chaos_operation_blackout_1797462261433.jpg',
    highlights: [
      'محرك عرض ثلاثي الأبعاد عبر WebGL يحافظ على سلاسة الإطارات داخل المتصفح.',
      'مجسمات 3D محسّنة مع إضاءة ديناميكية ومؤثرات صوتية مكانية تفاعلية.',
      'تحكم تكتيكي متجاوب ونظام واجهة قتالية (HUD) مصمم لسرعة الاستجابة.',
    ],
    year: '2026',
  },
  {
    id: 'apartment-3d',
    title: 'المعرض المعماري ثلاثي الأبعاد (3D Architectural Showcase)',
    description:
      'جولة افتراضية تفاعلية لاستعراض التصاميم الداخلية والمعمارية لشقة سكنية بتقنية ثلاثية الأبعاد تتيح التنقل السلس واستكشاف التفاصيل من أي جهاز.',
    rank: 2,
    category: 'تطبيقات ويب',
    techStack: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://ysshyshsyshssbisthbsbsh-gif.github.io/apartment-3d/',
    githubUrl: 'https://github.com/ysshyshsyshssbisthbsbsh-gif/apartment-3d',
    featured: false,
    previewImage: '/src/assets/images/arch_3d_showcase_1797462261169.jpg',
    highlights: [
      'تنقل حر بين الغرف والزوايا المعمارية عبر نقاط كاميرا سلسة.',
      'تجربة متجاوبة بالكامل تدعم اللمس على الهواتف والفأرة على الحواسيب.',
    ],
    year: '2026',
  },
  {
    id: 'physics-playground',
    title: 'ملعب الفيزياء والضوء (Physics & Light Playground)',
    description:
      'بيئة محاكاة تفاعلية لتجارب الفيزياء وانكسار الأشعة الضوئية، مزودة بنظام قوائم مبتكر وتجربة تحكم بصرية سلسة تعمل بكفاءة على الهواتف.',
    rank: 3,
    category: 'أدوات ومحاكاة',
    techStack: ['HTML5 Canvas', 'JavaScript', 'Physics Engine', 'CSS3'],
    liveUrl: 'https://ysshyshsyshssbisthbsbsh-gif.github.io/physics-playground/',
    githubUrl: 'https://github.com/ysshyshsyshssbisthbsbsh-gif/physics-playground',
    featured: false,
    previewImage: '/src/assets/images/physics_light_playground_1797462261228.jpg',
    highlights: [
      'حسابات لحظية لانكسار وانعكاس الأشعة عبر المنشورات والعدسات.',
      'نظام قوائم وإعدادات مرن مصمم للتحكم الدقيق عبر شاشات اللمس.',
    ],
    year: '2025',
  },
];
