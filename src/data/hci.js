// Single source of truth for the HCI mapping (used by the in-app "HCI Info" modal).
// English text is used in the README; `ar` is shown when the app language is Arabic.
export const HCI_MAPPING = [
  {
    feature: 'Dynamic Error Adaptation',
    logic: 'useCognitiveLoad hook counts failed attempts per field; live password checklist; supportive hints and Focus Mode after 2+ errors.',
    principle: "Nielsen's Heuristic #5 & #9: Error Prevention & Recovery",
    impact: 'Minimizes user frustration via proactive, clear correction guidance.',
    ar: {
      feature: 'التكيّف الديناميكي مع الأخطاء',
      logic: 'الـ hook المسمى useCognitiveLoad يعدّ المحاولات الفاشلة لكل حقل؛ قائمة شروط كلمة المرور مباشرة؛ تلميحات داعمة ووضع التركيز بعد خطأين أو أكثر.',
      principle: 'قاعدة نيلسن رقم 5 و 9: منع الأخطاء والتعافي منها',
      impact: 'يقلل إحباط المستخدم عبر إرشاد استباقي وواضح للتصحيح.',
    },
  },
  {
    feature: 'Cognitive Load Reduction',
    logic: 'On dwell-time trigger, secondary UI is hidden, other fields are dimmed, and quiz options narrow from 4 to 2.',
    principle: "Hick's Law & Miller's Law",
    impact: 'Simplifies decision-making and reduces mental load when hesitation is detected.',
    ar: {
      feature: 'تقليل الحمل المعرفي',
      logic: 'عند تجاوز زمن التردد: تُخفى العناصر الثانوية، تُخفَّت الحقول الأخرى، وتتقلص خيارات الاختبار من 4 إلى 2.',
      principle: 'قانون هيك وقانون ميلر',
      impact: 'يبسّط اتخاذ القرار ويقلل الجهد الذهني عند اكتشاف التردد.',
    },
  },
  {
    feature: 'Auto-Contrast for Accessibility',
    logic: 'Global CSS class "hc" on <html> is added when errors >= 3 or hesitations >= 2; manual Auto/On/Off override.',
    principle: 'Universal Design / WCAG Contrast Standards (1.4.3, 1.4.6)',
    impact: 'Assists users experiencing visual fatigue, stress, or confusion.',
    ar: {
      feature: 'التباين التلقائي لإمكانية الوصول',
      logic: 'تُضاف الفئة العامة "hc" إلى <html> عند 3 أخطاء أو أكثر أو حالتي تردد؛ مع تحكم يدوي (تلقائي / تشغيل / إيقاف).',
      principle: 'التصميم الشامل / معايير التباين في WCAG (1.4.3 و 1.4.6)',
      impact: 'يساعد المستخدمين الذين يعانون من إجهاد بصري أو توتر أو ارتباك.',
    },
  },
  {
    feature: 'Real-time Friction Telemetry',
    logic: 'Timers + onFocus/onBlur/onKeyDown/onChange listeners write timestamped events to a toggleable Friction Log overlay.',
    principle: 'Iterative Usability Evaluation',
    impact: 'Provides empirical data to identify and resolve UX friction points.',
    ar: {
      feature: 'رصد الاحتكاك لحظياً',
      logic: 'مؤقتات ومستمعات onFocus / onBlur / onKeyDown / onChange تسجّل أحداثاً مؤرخة في لوحة سجل الاحتكاك.',
      principle: 'التقييم التكراري لقابلية الاستخدام',
      impact: 'يوفّر بيانات فعلية لتحديد نقاط الاحتكاك في التجربة ومعالجتها.',
    },
  },
  {
    feature: 'Screen-reader Support (ARIA)',
    logic: 'aria-invalid, aria-describedby, role="alert", aria-live regions, role="timer", radio groups and a labelled dialog.',
    principle: 'WCAG 4.1.2 / 3.3.1 / 4.1.3; Nielsen #1 Visibility of System Status',
    impact: 'Adaptive changes and errors are announced to assistive technology, not only shown visually.',
    ar: {
      feature: 'دعم قارئات الشاشة (ARIA)',
      logic: 'خصائص aria-invalid و aria-describedby و role="alert" ومناطق aria-live و role="timer" ومجموعات الاختيار ونافذة حوار معنونة.',
      principle: 'WCAG 4.1.2 / 3.3.1 / 4.1.3؛ قاعدة نيلسن رقم 1: وضوح حالة النظام',
      impact: 'تُعلَن التغييرات والأخطاء للتقنيات المساعدة ولا تظهر بصرياً فقط.',
    },
  },
  {
    feature: 'Gender-based Colour Themes',
    logic: 'data-theme="blue|purple" swaps CSS variables; colour is never the only signal (icons and text accompany it).',
    principle: 'Personalisation; WCAG 1.4.1 Use of Colour',
    impact: 'Personal feel without hurting accessibility.',
    ar: {
      feature: 'ثيمات الألوان حسب الجنس',
      logic: 'الخاصية data-theme="blue|purple" تبدّل متغيرات CSS؛ واللون ليس الإشارة الوحيدة (تصاحبه أيقونات ونصوص).',
      principle: 'التخصيص؛ WCAG 1.4.1 استخدام اللون',
      impact: 'إحساس شخصي دون الإضرار بإمكانية الوصول.',
    },
  },
  {
    feature: 'Arabic / RTL Localisation',
    logic: 'Language state sets <html lang dir>; logical Tailwind utilities (start/end) mirror the layout; all text, data and chat replies exist in both languages.',
    principle: 'Inclusive Design; WCAG 3.1.1 Language of Page; Nielsen #2 Match between system and the real world',
    impact: 'Students can use the app in their own language with a correctly mirrored layout.',
    ar: {
      feature: 'دعم العربية واتجاه RTL',
      logic: 'حالة اللغة تضبط lang و dir في <html>؛ وأدوات Tailwind المنطقية (start/end) تعكس التخطيط؛ وكل النصوص والبيانات وردود الشات متوفرة باللغتين.',
      principle: 'التصميم الشامل؛ WCAG 3.1.1 لغة الصفحة؛ قاعدة نيلسن رقم 2: التطابق بين النظام والعالم الحقيقي',
      impact: 'يستخدم الطلاب التطبيق بلغتهم مع تخطيط معكوس بشكل صحيح.',
    },
  },
];
