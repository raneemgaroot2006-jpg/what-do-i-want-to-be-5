// Each option adds weights to career categories. `core: true` marks the two
// broadest options, kept when the interface narrows choices (Hick's Law adaptation).
// `ar` holds the Arabic text of the question / option.
export const QUESTIONS = [
  {
    id: 'q1', text: 'Which activity sounds most fun on a free afternoon?', ar: 'أي نشاط يبدو الأمتع في وقت فراغك؟',
    options: [
      { id: 'a', label: 'Building or fixing something with code or tools', ar: 'بناء أو إصلاح شيء بالكود أو الأدوات', w: { tech: 2, engineering: 1 }, core: true },
      { id: 'b', label: 'Helping a friend with a problem', ar: 'مساعدة صديق في حل مشكلة', w: { health: 1, education: 2 } },
      { id: 'c', label: 'Drawing, designing or making videos', ar: 'الرسم أو التصميم أو صناعة الفيديو', w: { creative: 3 }, core: true },
      { id: 'd', label: 'Planning a small business idea', ar: 'التخطيط لفكرة مشروع صغير', w: { business: 3 } },
    ],
  },
  {
    id: 'q2', text: 'Which school subject do you enjoy most?', ar: 'أي مادة دراسية تستمتع بها أكثر؟',
    options: [
      { id: 'a', label: 'Maths / Physics', ar: 'الرياضيات / الفيزياء', w: { engineering: 2, tech: 1 }, core: true },
      { id: 'b', label: 'Biology / Chemistry', ar: 'الأحياء / الكيمياء', w: { health: 3 } },
      { id: 'c', label: 'Computer Science', ar: 'علوم الحاسب', w: { tech: 3 }, core: true },
      { id: 'd', label: 'Languages / Social studies', ar: 'اللغات / الاجتماعيات', w: { education: 2, business: 1 } },
    ],
  },
  {
    id: 'q3', text: 'How do you prefer to work?', ar: 'كيف تفضّل أن تعمل؟',
    options: [
      { id: 'a', label: 'Alone, deeply focused', ar: 'وحدي وبتركيز عميق', w: { tech: 2, creative: 1 }, core: true },
      { id: 'b', label: 'In a team, sharing ideas', ar: 'ضمن فريق نتبادل فيه الأفكار', w: { business: 2, engineering: 1 } },
      { id: 'c', label: 'Directly with people who need help', ar: 'مباشرة مع أشخاص يحتاجون المساعدة', w: { health: 2, education: 2 }, core: true },
      { id: 'd', label: 'Leading and organising others', ar: 'قيادة الآخرين وتنظيمهم', w: { business: 2, engineering: 1 } },
    ],
  },
  {
    id: 'q4', text: 'What matters most in your future job?', ar: 'ما أهم شيء في وظيفتك المستقبلية؟',
    options: [
      { id: 'a', label: 'High demand and good salary', ar: 'طلب مرتفع وراتب جيد', w: { tech: 2, business: 1 }, core: true },
      { id: 'b', label: 'Making a real difference to people', ar: 'أن أصنع فرقاً حقيقياً في حياة الناس', w: { health: 2, education: 2 } },
      { id: 'c', label: 'Creative freedom', ar: 'الحرية الإبداعية', w: { creative: 3 }, core: true },
      { id: 'd', label: 'Building things that last', ar: 'بناء أشياء تدوم طويلاً', w: { engineering: 3 } },
    ],
  },
  {
    id: 'q5', text: 'When you face a hard problem, you usually…', ar: 'عندما تواجه مشكلة صعبة، فأنت غالباً…',
    options: [
      { id: 'a', label: 'Break it into logical steps', ar: 'تقسّمها إلى خطوات منطقية', w: { tech: 2, engineering: 2 }, core: true },
      { id: 'b', label: 'Look for patterns in information', ar: 'تبحث عن أنماط في المعلومات', w: { tech: 1, business: 2 } },
      { id: 'c', label: 'Ask others and talk it through', ar: 'تسأل الآخرين وتناقشها معهم', w: { education: 2, health: 1 }, core: true },
      { id: 'd', label: 'Try a creative, unusual idea', ar: 'تجرّب فكرة إبداعية غير مألوفة', w: { creative: 2, business: 1 } },
    ],
  },
];

// Turns answers {q1:'a',...} into category scores, then ranks careers.
export function scoreQuiz(answers, careers) {
  const cat = {};
  QUESTIONS.forEach((q) => {
    const opt = q.options.find((o) => o.id === answers[q.id]);
    if (opt) Object.entries(opt.w).forEach(([k, v]) => (cat[k] = (cat[k] || 0) + v));
  });
  const ranked = careers
    .map((c) => ({ id: c.id, score: cat[c.category] || 0 }))
    .sort((a, b) => b.score - a.score);
  const max = Math.max(1, ...ranked.map((r) => r.score));
  return ranked.map((r) => ({ ...r, percent: Math.round((r.score / max) * 100) }));
}
