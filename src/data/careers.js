// Salary / outlook values are illustrative (for a student prototype), not official statistics.
// Each career has English fields plus an `ar` object that overrides them in Arabic.
export const CAREERS = [
  {
    id: 'software', title: 'Software Developer', icon: '💻', category: 'tech',
    summary: 'Designs and builds apps, websites and systems that millions of people use.',
    salary: 'SAR 9k – 25k / month', education: "Bachelor's in Computer Science / SE", outlook: 'Very high demand',
    difficulty: 4, skills: ['Problem solving', 'Programming', 'Teamwork', 'Logic'],
    day: 'Plan features, write and review code, fix bugs, and test with real users.',
    ar: {
      title: 'مطوّر برمجيات', summary: 'يصمم ويبني تطبيقات ومواقع وأنظمة يستخدمها الملايين.',
      salary: '9 – 25 ألف ريال شهرياً', education: 'بكالوريوس علوم الحاسب / هندسة البرمجيات', outlook: 'طلب مرتفع جداً',
      skills: ['حل المشكلات', 'البرمجة', 'العمل الجماعي', 'التفكير المنطقي'],
      day: 'يخطط للمزايا، يكتب الكود ويراجعه، يصلح الأخطاء، ويختبر مع مستخدمين حقيقيين.',
    },
  },
  {
    id: 'cyber', title: 'Cybersecurity Analyst', icon: '🛡️', category: 'tech',
    summary: 'Protects people and organisations from hackers and data leaks.',
    salary: 'SAR 10k – 28k / month', education: "Bachelor's in Cybersecurity / IT", outlook: 'Very high demand',
    difficulty: 4, skills: ['Networking', 'Analytical thinking', 'Attention to detail', 'Ethics'],
    day: 'Monitor threats, investigate incidents, test systems and train staff.',
    ar: {
      title: 'محلل أمن سيبراني', summary: 'يحمي الأفراد والمؤسسات من المخترقين وتسريب البيانات.',
      salary: '10 – 28 ألف ريال شهرياً', education: 'بكالوريوس الأمن السيبراني / تقنية المعلومات', outlook: 'طلب مرتفع جداً',
      skills: ['الشبكات', 'التفكير التحليلي', 'الدقة', 'الأخلاقيات'],
      day: 'يراقب التهديدات، يحقق في الحوادث، يختبر الأنظمة ويدرّب الموظفين.',
    },
  },
  {
    id: 'data', title: 'Data Scientist', icon: '📊', category: 'tech',
    summary: 'Finds patterns in data to help organisations make better decisions.',
    salary: 'SAR 11k – 30k / month', education: "Bachelor's in Statistics / CS / Maths", outlook: 'High demand',
    difficulty: 5, skills: ['Statistics', 'Python', 'Storytelling', 'Curiosity'],
    day: 'Clean data, build models, and explain the results to decision makers.',
    ar: {
      title: 'عالم بيانات', summary: 'يكتشف الأنماط في البيانات ليساعد المؤسسات على اتخاذ قرارات أفضل.',
      salary: '11 – 30 ألف ريال شهرياً', education: 'بكالوريوس الإحصاء / علوم الحاسب / الرياضيات', outlook: 'طلب مرتفع',
      skills: ['الإحصاء', 'بايثون', 'سرد القصص بالبيانات', 'حب الاستطلاع'],
      day: 'ينظّف البيانات، يبني النماذج، ويشرح النتائج لصنّاع القرار.',
    },
  },
  {
    id: 'doctor', title: 'Medical Doctor', icon: '🩺', category: 'health',
    summary: 'Diagnoses and treats illness and helps people stay healthy.',
    salary: 'SAR 15k – 45k / month', education: 'Medical degree + residency (7+ years)', outlook: 'High demand',
    difficulty: 5, skills: ['Empathy', 'Memory', 'Stress handling', 'Communication'],
    day: 'See patients, order tests, make diagnoses and work with a care team.',
    ar: {
      title: 'طبيب', summary: 'يشخّص الأمراض ويعالجها ويساعد الناس على البقاء بصحة جيدة.',
      salary: '15 – 45 ألف ريال شهرياً', education: 'بكالوريوس الطب + الإقامة (7 سنوات فأكثر)', outlook: 'طلب مرتفع',
      skills: ['التعاطف', 'الحفظ', 'تحمل الضغط', 'التواصل'],
      day: 'يقابل المرضى، يطلب الفحوصات، يضع التشخيص ويعمل مع فريق رعاية.',
    },
  },
  {
    id: 'pharmacist', title: 'Pharmacist', icon: '💊', category: 'health',
    summary: 'Prepares medicines and advises patients on using them safely.',
    salary: 'SAR 9k – 20k / month', education: 'Doctor of Pharmacy (PharmD)', outlook: 'Stable demand',
    difficulty: 4, skills: ['Chemistry', 'Accuracy', 'Communication', 'Responsibility'],
    day: 'Check prescriptions, advise patients, manage stock and safety.',
    ar: {
      title: 'صيدلي', summary: 'يجهّز الأدوية وينصح المرضى باستخدامها بأمان.',
      salary: '9 – 20 ألف ريال شهرياً', education: 'دكتور صيدلة (PharmD)', outlook: 'طلب مستقر',
      skills: ['الكيمياء', 'الدقة', 'التواصل', 'تحمل المسؤولية'],
      day: 'يراجع الوصفات، ينصح المرضى، ويدير المخزون وسلامة الأدوية.',
    },
  },
  {
    id: 'entrepreneur', title: 'Business Analyst', icon: '📈', category: 'business',
    summary: 'Studies how a business works and recommends how to grow it.',
    salary: 'SAR 8k – 22k / month', education: "Bachelor's in Business / IS", outlook: 'High demand',
    difficulty: 3, skills: ['Leadership', 'Analysis', 'Presentation', 'Planning'],
    day: 'Meet stakeholders, analyse numbers, write proposals and track results.',
    ar: {
      title: 'محلل أعمال', summary: 'يدرس كيف تعمل الشركة ويقترح طرق نموها.',
      salary: '8 – 22 ألف ريال شهرياً', education: 'بكالوريوس إدارة أعمال / نظم المعلومات', outlook: 'طلب مرتفع',
      skills: ['القيادة', 'التحليل', 'العرض والتقديم', 'التخطيط'],
      day: 'يلتقي بالأطراف المعنية، يحلل الأرقام، يكتب المقترحات ويتابع النتائج.',
    },
  },
  {
    id: 'designer', title: 'UX / Graphic Designer', icon: '🎨', category: 'creative',
    summary: 'Creates visuals and experiences that are beautiful and easy to use.',
    salary: 'SAR 7k – 18k / month', education: "Bachelor's in Design / HCI or strong portfolio", outlook: 'Growing demand',
    difficulty: 3, skills: ['Creativity', 'Empathy', 'Visual thinking', 'Feedback handling'],
    day: 'Sketch ideas, build prototypes, run user tests and refine designs.',
    ar: {
      title: 'مصمم تجربة مستخدم / جرافيك', summary: 'يبتكر تصاميم وتجارب جميلة وسهلة الاستخدام.',
      salary: '7 – 18 ألف ريال شهرياً', education: 'بكالوريوس التصميم / HCI أو ملف أعمال قوي', outlook: 'طلب متنامٍ',
      skills: ['الإبداع', 'التعاطف', 'التفكير البصري', 'تقبّل الملاحظات'],
      day: 'يرسم الأفكار، يبني النماذج الأولية، يجري اختبارات المستخدمين ويحسّن التصاميم.',
    },
  },
  {
    id: 'civil', title: 'Civil Engineer', icon: '🏗️', category: 'engineering',
    summary: 'Plans and supervises roads, bridges, towers and city infrastructure.',
    salary: 'SAR 8k – 24k / month', education: "Bachelor's in Civil Engineering", outlook: 'High demand',
    difficulty: 4, skills: ['Maths', 'Spatial thinking', 'Project management', 'Safety mindset'],
    day: 'Survey sites, review drawings, manage contractors and check quality.',
    ar: {
      title: 'مهندس مدني', summary: 'يخطط ويشرف على الطرق والجسور والأبراج والبنية التحتية للمدن.',
      salary: '8 – 24 ألف ريال شهرياً', education: 'بكالوريوس الهندسة المدنية', outlook: 'طلب مرتفع',
      skills: ['الرياضيات', 'التفكير المكاني', 'إدارة المشاريع', 'الحرص على السلامة'],
      day: 'يزور المواقع، يراجع المخططات، يدير المقاولين ويتحقق من الجودة.',
    },
  },
  {
    id: 'teacher', title: 'Teacher', icon: '📚', category: 'education',
    summary: 'Helps students learn, grow and discover what they are good at.',
    salary: 'SAR 7k – 16k / month', education: "Bachelor's in Education / subject degree", outlook: 'Stable demand',
    difficulty: 3, skills: ['Patience', 'Communication', 'Creativity', 'Leadership'],
    day: 'Prepare lessons, teach, give feedback and support students one-to-one.',
    ar: {
      title: 'معلم', summary: 'يساعد الطلاب على التعلم والنمو واكتشاف ما يتقنونه.',
      salary: '7 – 16 ألف ريال شهرياً', education: 'بكالوريوس التربية / تخصص المادة', outlook: 'طلب مستقر',
      skills: ['الصبر', 'التواصل', 'الإبداع', 'القيادة'],
      day: 'يحضّر الدروس، يشرح، يقدّم الملاحظات ويدعم الطلاب فردياً.',
    },
  },
];

/** Returns the career with Arabic fields applied when lang === 'ar'. */
export const localize = (c, lang) => (c && lang === 'ar' && c.ar ? { ...c, ...c.ar } : c);
export const getCareer = (id) => CAREERS.find((c) => c.id === id);
