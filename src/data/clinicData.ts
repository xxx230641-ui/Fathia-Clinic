export type Language = 'ar' | 'en';

export type ServiceCategory = 'all' | 'medical' | 'cosmetic' | 'hair';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface ClinicService {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  details: BilingualText;
  focusAreas: {
    ar: string[];
    en: string[];
  };
  hasRealPhoto?: boolean;
}

export interface WhyChooseItem {
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface GalleryFrame {
  id: string;
  type: 'photo' | 'composition';
  title: BilingualText;
  caption: BilingualText;
  imageSrc?: string;
  objectPosition?: string;
  imageTransformClass?: string;
  accent?: string;
}

export const CLINIC_INFO = {
  brandName: {
    ar: 'عيادة د. فتحية العواضي',
    en: 'Fathia Clinic',
  },
  shortName: {
    ar: 'عيادة فتحية',
    en: 'FATHIA CLINIC',
  },
  doctorName: {
    ar: 'د. فتحية جازم العواضي',
    en: 'Dr. Fathia Jazem Al-Awadhi',
  },
  specialty: {
    ar: 'استشارية الأمراض الجلدية والتجميل والعلاج بالليزر',
    en: 'Dermatology Consultant & Cosmetic',
  },
  introTagline: {
    ar: 'جمالكِ يستحق عناية استثنائية',
    en: 'Your Beauty Deserves Exceptional Care',
  },
  introSubtitle: {
    ar: 'استشارية الأمراض الجلدية والتجميل',
    en: 'Dermatology Consultant & Cosmetic',
  },
  officialBio: {
    ar: 'عيادة د. فتحية جازم العواضي — استشارية الأمراض الجلدية والتجميل والعلاج بالليزر، تقدم عناية طبية وتجميلية متكاملة في بيئة هادئة تراعي الخصوصية والدقة الطبية.',
    en: 'Dr. Fathia Jazem Al-Awadhi Clinic — Consultant in Dermatology, Cosmetics, and Laser Therapy, delivering integrated medical and aesthetic care in a calm, private clinical environment.',
  },
  address: {
    ar: 'جولة كنتاكي، تقاطع شارع الزبيري مع الدائري، جوار مطاعم البيت الراقي، الدور الأول من مبنى صيدلية إشراقة دواء، صنعاء، اليمن',
    en: "Kentucky Roundabout, Intersection of Al-Zubairi St. & Ring Road, next to Al-Bayt Al-Raqi Restaurants, 1st Floor of Eshraqat Dawaa Pharmacy Building, Sana'a, Yemen",
  },
  shortAddress: {
    ar: 'جولة كنتاكي، تقاطع شارع الزبيري مع الدائري — صنعاء',
    en: "Kentucky Roundabout, Al-Zubairi St. & Ring Rd — Sana'a",
  },
  phones: [
    {
      display: '+967 776 353 530',
      href: 'tel:+967776353530',
      whatsappHref: 'https://wa.me/967776353530',
      label: { ar: 'الواتساب والاستقبال', en: 'WhatsApp & Reception' },
    },
    {
      display: '+967 783 012 000',
      href: 'tel:+967783012000',
      whatsappHref: 'https://wa.me/967783012000',
      label: { ar: 'خط العيادة الثاني', en: 'Clinic Direct Line' },
    },
  ],
  social: {
    instagram: 'https://www.instagram.com/drfathiah_alawadhi',
    instagramHandle: '@drfathiah_alawadhi',
    facebook: 'https://www.facebook.com/share/1A9xsVctSb/',
    facebookName: {
      ar: 'عيادة د. فتحية العواضي - Fathia Clinic',
      en: 'Dr. Fathia Al-Awadhi - Fathia Clinic',
    },
  },
  maps: {
    embedUrl:
      'https://www.google.com/maps?q=%D8%AC%D9%88%D9%84%D8%A9+%D9%83%D9%86%D8%AA%D8%A7%D9%83%D9%8A+%D8%AA%D9%82%D8%A7%D8%B7%D8%B9+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%A7%D9%84%D8%B2%D8%A8%D9%8A%D8%B1%D9%8A+%D8%B5%D9%86%D8%B9%D8%A7%D8%A1&output=embed',
    externalUrl:
      'https://www.google.com/maps/search/?api=1&query=%D8%AC%D9%88%D9%84%D8%A9+%D9%83%D9%86%D8%AA%D8%A7%D9%83%D9%8A+%D8%AA%D9%82%D8%A7%D8%B7%D8%B9+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%A7%D9%84%D8%B2%D8%A8%D9%8A%D8%B1%D9%8A+%D8%B5%D9%86%D8%B9%D8%A7%D8%A1',
  },
} as const;

export const NAV_ITEMS: Array<{ id: string; label: BilingualText }> = [
  { id: 'about', label: { ar: 'عن العيادة', en: 'About' } },
  { id: 'doctor', label: { ar: 'الدكتورة', en: 'Consultant' } },
  { id: 'services', label: { ar: 'الخدمات', en: 'Services' } },
  { id: 'gallery', label: { ar: 'المعرض', en: 'Clinic Space' } },
  { id: 'faq', label: { ar: 'الأسئلة', en: 'FAQ' } },
];

export const SERVICE_CATEGORIES: Array<{
  id: ServiceCategory;
  label: BilingualText;
}> = [
  { id: 'all', label: { ar: 'جميع الخدمات', en: 'All Treatments' } },
  { id: 'medical', label: { ar: 'الجلدية السريرية', en: 'Clinical Dermatology' } },
  { id: 'cosmetic', label: { ar: 'التجميل والليزر', en: 'Cosmetic & Laser' } },
  { id: 'hair', label: { ar: 'الشعر والأظافر', en: 'Hair & Nails' } },
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'clinical-dermatology',
    number: '01',
    category: 'medical',
    categoryLabel: { ar: 'جلدية سريرية', en: 'Clinical Care' },
    title: {
      ar: 'علاج الأمراض الجلدية ومشاكل البشرة',
      en: 'Clinical Dermatology & Skin Conditions',
    },
    summary: {
      ar: 'تشخيص دقيق وعلاج طبي متكامل لحب الشباب، جفاف البشرة، الحساسية الجلدية، والالتهابات.',
      en: 'Accurate diagnosis and medical care for acne, skin dryness, allergies, and cutaneous infections.',
    },
    details: {
      ar: 'تقييم استشاري شامل لمختلف الحالات الجلدية المزمنة والحادة، بما يشمل حب الشباب، الجفاف، حساسية الجلد، والعدوى البكتيرية والفيروسية والفطرية، مع وضع خطة علاجية تراعي طبيعة البشرة.',
      en: 'Comprehensive consultant evaluation for acute and chronic skin conditions including acne, xerosis, allergic dermatitis, and bacterial, viral, or fungal infections with tailored medical plans.',
    },
    focusAreas: {
      ar: ['علاج حب الشباب', 'حساسية الجلد', 'جفاف البشرة', 'العدوى البكتيرية والفيروسية والفطرية'],
      en: ['Acne Management', 'Skin Allergies', 'Dry Skin Care', 'Bacterial, Viral & Fungal Infections'],
    },
  },
  {
    id: 'laser-therapy',
    number: '02',
    category: 'cosmetic',
    categoryLabel: { ar: 'العلاج بالليزر', en: 'Laser Medicine' },
    title: {
      ar: 'العلاج بأجهزة الليزر الطبية والتجميلية',
      en: 'Medical & Aesthetic Laser Therapy',
    },
    summary: {
      ar: 'تطبيقات الليزر الطبية والتجميلية بإشراف استشاري لتلبية الاحتياجات العلاجية والجمالية.',
      en: 'Consultant-supervised medical and cosmetic laser sessions tailored to clinical and aesthetic needs.',
    },
    details: {
      ar: 'استخدام أجهزة الليزر الطبية والتجميلية ضمن بروتوكولات مدروسة تتناسب مع لون البشرة وطبيعتها لتحقيق عناية آمنة وفعّالة.',
      en: 'Structured medical and cosmetic laser treatments designed around individual skin types and clinical safety standards.',
    },
    focusAreas: {
      ar: ['جلسات ليزر طبية', 'تطبيقات ليزر تجميلية', 'تقييم ما قبل الجلسة', 'متابعة بعد العلاج'],
      en: ['Medical Laser Protocols', 'Cosmetic Laser Sessions', 'Pre-Treatment Assessment', 'Post-Care Follow-Up'],
    },
    hasRealPhoto: true,
  },
  {
    id: 'prp-meso-biofiller',
    number: '03',
    category: 'cosmetic',
    categoryLabel: { ar: 'الحقن التجميلي', en: 'Regenerative Care' },
    title: {
      ar: 'البلازما والميزوثيرابي والبايو فيلر',
      en: 'PRP, Mesotherapy & Bio-Filler',
    },
    summary: {
      ar: 'حقن البلازما (PRP) وبلازما ماتريكس والميزوثيرابي والبايو فيلر لتجديد البشرة والشعر.',
      en: 'PRP, Plasma Matrix, Mesotherapy, and Bio-Filler treatments for skin vitality and hair support.',
    },
    details: {
      ar: 'إجراءات تجميلية وعلاجية متقدمة تشمل حقن البلازما (PRP) وبلازما ماتريكس والميزوثيرابي وحقن البايو فيلر لتحسين نضارة البشرة ودعم صحة الشعر بأسلوب طبي متوازن.',
      en: 'Targeted regenerative treatments including Platelet-Rich Plasma (PRP), Plasma Matrix, Mesotherapy, and Bio-Filler injections to restore natural skin radiance and support scalp health.',
    },
    focusAreas: {
      ar: ['حقن البلازما (PRP)', 'بلازما ماتريكس', 'الميزوثيرابي', 'حقن البايو فيلر'],
      en: ['PRP Therapy', 'Plasma Matrix', 'Mesotherapy', 'Bio-Filler Injections'],
    },
  },
  {
    id: 'wrinkles-rejuvenation',
    number: '04',
    category: 'cosmetic',
    categoryLabel: { ar: 'تجديد البشرة', en: 'Skin Renewal' },
    title: {
      ar: 'علاج التجاعيد وتجديد نضارة البشرة',
      en: 'Wrinkle Care & Skin Rejuvenation',
    },
    summary: {
      ar: 'رعاية تجميلية متخصصة للتخفيف من علامات التقدم في السن واستعادة إشراقة البشرة.',
      en: 'Thoughtful aesthetic care addressing fine lines, wrinkles, and overall skin luminosity.',
    },
    details: {
      ar: 'برامج عناية موجهة لعلاج التجاعيد وتحسين ملمس البشرة ومرونتها، مع الحفاظ على الملامح الطبيعية والتوازن الجمالي.',
      en: 'Individualized aesthetic programs designed to soften wrinkles and support skin elasticity while preserving natural facial harmony.',
    },
    focusAreas: {
      ar: ['علاج التجاعيد', 'تحسين ملمس البشرة', 'استعادة النضارة', 'عناية وقائية للبشرة'],
      en: ['Wrinkle Treatment', 'Texture Refinement', 'Radiance Restoration', 'Preventive Skin Care'],
    },
  },
  {
    id: 'pigmentation-care',
    number: '05',
    category: 'medical',
    categoryLabel: { ar: 'صبغة الجلد', en: 'Pigment Disorders' },
    title: {
      ar: 'علاج التصبغات والكلف والنمش والبهاق',
      en: 'Pigmentation, Melasma & Vitiligo Care',
    },
    summary: {
      ar: 'علاج اختلالات صبغة الجلد بما يشمل الكلف، النمش، التصبغات المكتسبة، وحالات البهاق.',
      en: 'Clinical protocols for pigment disorders including melasma, freckles, hyperpigmentation, and vitiligo.',
    },
    details: {
      ar: 'متابعة طبية دقيقة لاضطرابات صبغة الجلد بهدف توحيد اللون وعلاج الكلف والنمش والتصبغات وحالات البرص (البهاق) وفق تقييم استشاري مستمر.',
      en: 'Focused medical management for pigmentation disorders including melasma, freckles, uneven tone, and vitiligo with structured follow-up.',
    },
    focusAreas: {
      ar: ['علاج الكلف', 'علاج النمش', 'التصبغات الجلدية', 'علاج البهاق'],
      en: ['Melasma Care', 'Freckle Reduction', 'Hyperpigmentation', 'Vitiligo Management'],
    },
  },
  {
    id: 'hair-nail-care',
    number: '06',
    category: 'hair',
    categoryLabel: { ar: 'الشعر والأظافر', en: 'Hair & Nails' },
    title: {
      ar: 'صحة الشعر والأظافر وعلاج التساقط',
      en: 'Hair, Scalp & Nail Health',
    },
    summary: {
      ar: 'تشخيص وعلاج تساقط الشعر وحالات الصلع الوراثي وغير الوراثي ومشاكل الأظافر.',
      en: 'Diagnosis and treatment for hair loss, genetic and non-genetic alopecia, and nail disorders.',
    },
    details: {
      ar: 'فحص متخصص لفروة الرأس والأظافر لتحديد أسباب تساقط الشعر والصلع الوراثي وغير الوراثي ووضع بروتوكولات علاجية وتدعيمية متكاملة.',
      en: 'Specialized scalp and nail assessment to address hair shedding, hereditary and non-hereditary alopecia, and nail conditions.',
    },
    focusAreas: {
      ar: ['تساقط الشعر', 'الصلع الوراثي وغير الوراثي', 'عناية فروة الرأس', 'مشاكل الأظافر'],
      en: ['Hair Loss Treatment', 'Alopecia Care', 'Scalp Therapy', 'Nail Conditions'],
    },
  },
  {
    id: 'pediatric-pregnancy-derm',
    number: '07',
    category: 'medical',
    categoryLabel: { ar: 'الأطفال والحوامل', en: 'Pediatric & Maternal' },
    title: {
      ar: 'الأمراض الجلدية للأطفال والحوامل',
      en: 'Pediatric & Pregnancy Dermatology',
    },
    summary: {
      ar: 'رعاية جلدية دقيقة تراعي حساسية بشرة الأطفال والاحتياجات الآمنة خلال فترة الحمل.',
      en: 'Gentle, safety-first dermatological care tailored for children and expectant mothers.',
    },
    details: {
      ar: 'متابعة وعلاج المشاكل الجلدية لدى الأطفال والنساء الحوامل باستخدام خيارات علاجية آمنة ومدروسة تتناسب مع كل مرحلة.',
      en: 'Carefully calibrated dermatological diagnosis and safe treatment options specifically suited for pediatric skin and pregnancy.',
    },
    focusAreas: {
      ar: ['جلدية الأطفال', 'العناية بالبشرة أثناء الحمل', 'حساسية بشرة الطفل', 'خطط علاجية آمنة'],
      en: ['Pediatric Skin Conditions', 'Pregnancy-Safe Care', 'Childhood Eczema & Allergies', 'Gentle Protocols'],
    },
  },
  {
    id: 'wound-diabetic-foot',
    number: '08',
    category: 'medical',
    categoryLabel: { ar: 'العناية بالجروح', en: 'Wound Care' },
    title: {
      ar: 'علاج الجروح المتقدمة والقدم السكري',
      en: 'Advanced Wound & Diabetic Foot Care',
    },
    summary: {
      ar: 'متابعة طبية دقيقة للجروح المزمنة والمتقدمة ومشاكل القدم السكري.',
      en: 'Dedicated clinical treatment for complex wounds and diabetic foot dermatological care.',
    },
    details: {
      ar: 'رعاية طبية منظمة تهدف إلى دعم التئام الجروح المتقدمة والحد من المضاعفات الجلدية المرتبطة بالقدم السكري.',
      en: 'Structured medical wound management supporting recovery and preventing complications in advanced wounds and diabetic foot care.',
    },
    focusAreas: {
      ar: ['علاج الجروح المتقدمة', 'متابعة القدم السكري', 'الوقاية من الالتهابات', 'رعاية طبية دورية'],
      en: ['Complex Wound Care', 'Diabetic Foot Care', 'Infection Prevention', 'Ongoing Clinical Follow-Up'],
    },
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: {
      ar: 'تشخيص استشاري مباشر',
      en: 'Direct Consultant Assessment',
    },
    description: {
      ar: 'تتم كل استشارة وتقييم طبي بإشراف مباشر من د. فتحية جازم العواضي لضمان دقة التشخيص ووضوح الخطة العلاجية.',
      en: 'Every consultation and clinical evaluation is led directly by Dr. Fathia Jazem Al-Awadhi for clarity and accuracy.',
    },
  },
  {
    number: '02',
    title: {
      ar: 'تكامل الطب والتجميل',
      en: 'Integrated Medical & Aesthetic Care',
    },
    description: {
      ar: 'الجمع بين علاج الأمراض الجلدية السريرية والإجراءات التجميلية والليزر في مسار واحد متوازن.',
      en: 'Combining evidence-based clinical dermatology with laser and regenerative cosmetic care under one roof.',
    },
  },
  {
    number: '03',
    title: {
      ar: 'خصوصية وبيئة عيادة هادئة',
      en: 'Calm & Private Clinical Atmosphere',
    },
    description: {
      ar: 'مساحة استقبال وعلاج مصممة لتمنح المراجعين والزوار الراحة والخصوصية منذ لحظة الوصول.',
      en: 'A thoughtfully designed reception and treatment environment built around comfort, calm, and patient privacy.',
    },
  },
  {
    number: '04',
    title: {
      ar: 'موقع مركزي في قلب صنعاء',
      en: "Central Access in Sana'a",
    },
    description: {
      ar: 'تقع العيادة في جولة كنتاكي عند تقاطع شارع الزبيري مع الدائري لسهولة الوصول من مختلف مناطق العاصمة.',
      en: "Located at Kentucky Roundabout where Al-Zubairi Street meets Ring Road for convenient access across Sana'a.",
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-booking',
    question: {
      ar: 'كيف يمكنني حجز موعد في عيادة د. فتحية العواضي؟',
      en: 'How can I book an appointment at Fathia Clinic?',
    },
    answer: {
      ar: 'يمكنكم التواصل مباشرة عبر الواتساب على الرقم \u2066+967 776 353 530\u2069 أو الاتصال على أرقام العيادة \u2066+967 776 353 530\u2069 / \u2066+967 783 012 000\u2069 لتنسيق الموعد المناسب.',
      en: 'You can message us directly via WhatsApp on +967 776 353 530 or call +967 776 353 530 / +967 783 012 000 to schedule your visit.',
    },
  },
  {
    id: 'faq-location',
    question: {
      ar: 'أين تقع العيادة تحديداً في صنعاء؟',
      en: "Where is Fathia Clinic located in Sana'a?",
    },
    answer: {
      ar: 'تقع العيادة في صنعاء — جولة كنتاكي، تقاطع شارع الزبيري مع الدائري، جوار مطاعم البيت الراقي، الدور الأول من مبنى صيدلية إشراقة دواء.',
      en: "The clinic is located in Sana'a at Kentucky Roundabout (intersection of Al-Zubairi Street and Ring Road), next to Al-Bayt Al-Raqi Restaurants, on the 1st floor of Eshraqat Dawaa Pharmacy Building.",
    },
  },
  {
    id: 'faq-services',
    question: {
      ar: 'هل تشمل العيادة العلاج الطبي والجلدي أم التجميلي فقط؟',
      en: 'Does the clinic treat medical skin conditions as well as cosmetic concerns?',
    },
    answer: {
      ar: 'نعم، تقدم العيادة عناية طبية وتجميلية متكاملة تشمل الأمراض الجلدية السريرية، جلدية الأطفال والحوامل، تساقط الشعر والأظافر، التصبغات، الجروح والقدم السكري، إلى جانب العلاج بالليزر والبلازما والميزوثيرابي والبايو فيلر.',
      en: 'Yes. The clinic provides integrated medical and aesthetic care, covering clinical dermatology, pediatric and pregnancy skin care, hair and nail disorders, pigmentation, wound care, alongside laser therapy, PRP, mesotherapy, and bio-filler.',
    },
  },
  {
    id: 'faq-consultation',
    question: {
      ar: 'هل يتم تحديد الإجراء المناسب بعد الفحص المباشر؟',
      en: 'Is the treatment plan determined after an in-person consultation?',
    },
    answer: {
      ar: 'بالتأكيد، تبدأ كل حالة بتقييم استشاري مباشر من د. فتحية جازم العواضي لتحديد التشخيص الدقيق واختيار الإجراء الطبي أو التجميلي الأنسب لطبيعة البشرة أو الشعر.',
      en: 'Yes. Every visit begins with a direct consultation with Dr. Fathia Jazem Al-Awadhi to assess your skin or hair condition and recommend the most appropriate medical or aesthetic plan.',
    },
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'reception-panorama',
    type: 'photo',
    imageSrc: '/images/fathia-reception.jpg',
    objectPosition: 'center center',
    imageTransformClass: 'scale-100',
    title: {
      ar: 'قاعة الاستقبال الرئيسية',
      en: 'Main Reception Hall',
    },
    caption: {
      ar: 'صورة حقيقية لاستقبال عيادة د. فتحية العواضي بإضاءة هادئة وتفاصيل معمارية دافئة.',
      en: 'Authentic photograph of the Fathia Clinic reception desk, ambient lighting, and welcoming interior.',
    },
  },
  {
    id: 'fathia-signature-wall',
    type: 'photo',
    imageSrc: '/images/fathia-reception.jpg',
    objectPosition: '24% 38%',
    imageTransformClass: 'scale-[1.72] origin-[22%_36%]',
    title: {
      ar: 'جدارية الهوية البصرية FATHIA',
      en: 'FATHIA Signature Wall',
    },
    caption: {
      ar: 'لقطة مقربة من الصورة الحقيقية للعيادة تُظهر شعار FATHIA الذهبي داخل ركن الاستقبال.',
      en: 'Architectural close-up from the real clinic photograph highlighting the gold FATHIA emblem.',
    },
  },
  {
    id: 'clinic-lounge',
    type: 'photo',
    imageSrc: '/images/fathia-reception.jpg',
    objectPosition: '88% 48%',
    imageTransformClass: 'scale-[1.68] origin-[90%_48%]',
    title: {
      ar: 'ردهة الانتظار وممر العيادات',
      en: 'Waiting Lounge & Corridor',
    },
    caption: {
      ar: 'تفاصيل الممر الداخلي وصالة الانتظار كما تظهر في الصورة الواقعية للعيادة.',
      en: 'Interior corridor and patient waiting lounge captured in the real clinic photograph.',
    },
  },
  {
    id: 'botanical-identity-plate',
    type: 'composition',
    title: {
      ar: 'هوية اللافندر والزهرة الرباعية',
      en: 'Lavender & Four-Petal Identity',
    },
    caption: {
      ar: 'تكوين بصري مستلهم من الزهرة الرباعية في الشعار الرسمي لعيادة فتحية.',
      en: 'Bespoke visual composition inspired by the four-petal flower emblem in the official logo.',
    },
  },
];
