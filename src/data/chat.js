// Canned "career counsellor": keyword matching in English AND Arabic, no external API.
// `t` (translate) and `careers` (already localized) come from the app context.

export const starterChips = (t, careers) => [
  t('chip.suit'),
  t('chip.about', { title: careers.find((c) => c.id === 'software').title }),
  t('chip.prepareMed'),
  t('chip.pay'),
  t('chip.confused'),
];

const norm = (s) => s.toLowerCase().replace(/[ًٌٍَُِّْ]/g, ''); // lowercase + strip Arabic diacritics

export function getReply(raw, { name, top, t, careers, lang }) {
  const x = norm(raw);
  const afterChips = [t('chip.suit'), t('chip.compare'), t('chip.pay'), t('chip.confused')];
  const who = name ? t(lang === 'ar' ? 'who.comma' : 'who.comma', { name }) : '';

  // 1) A specific career mentioned (English id/title or Arabic title words).
  const career = careers.find(
    (c) =>
      x.includes(c.id) ||
      x.includes(norm(c.title)) ||
      norm(c.title).split(/[ /]+/).some((w) => w.length > 3 && x.includes(w))
  );
  if (career) {
    return {
      text: t('bot.career', { icon: career.icon, title: career.title, summary: career.summary, education: career.education, outlook: career.outlook, skills: career.skills.join(t('sep')) }),
      chips: [t('chip.prepare', { title: career.title }), t('chip.compare'), t('chip.suit')],
    };
  }
  if (/prepare|study|how do i|how can i|path|become|كيف|استعد|أستعد|ادرس|أدرس|مسار|أصبح/.test(x)) {
    return { text: t('bot.prep'), chips: [t('chip.about', { title: careers.find((c) => c.id === 'doctor').title }), t('chip.about', { title: careers.find((c) => c.id === 'software').title }), t('chip.suit')] };
  }
  if (/salary|pay|money|earn|راتب|رواتب|دخل|يدفع|مال/.test(x)) {
    const list = careers.slice(0, 4).map((c) => `${c.title} (${c.salary})`).join('; ');
    return { text: t('bot.pay', { list }), chips: afterChips };
  }
  if (/confus|lost|don'?t know|not sure|help|stress|محتار|ضايع|ما أدري|ما ادري|مو متأكد|ساعد|مساعدة|تائه/.test(x)) {
    return { text: t('bot.confused', { who }), chips: [t('chip.suit'), t('chip.about', { title: careers.find((c) => c.id === 'teacher').title }), t('chip.pay')] };
  }
  if (/suit|match|recommend|best for me|which career|تناسب|يناسب|أنسب|انسب|ترشح|توصي/.test(x)) {
    if (top) {
      const c = careers.find((k) => k.id === top);
      return { text: t('bot.top', { icon: c.icon, title: c.title }), chips: [t('chip.about', { title: c.title }), t('chip.compare')] };
    }
    return { text: t('bot.noquiz'), chips: [t('chip.about', { title: careers.find((c) => c.id === 'software').title }), t('chip.confused')] };
  }
  if (/compare|difference|versus| vs |قارن|مقارنة|الفرق/.test(x)) {
    return { text: t('bot.compare'), chips: afterChips };
  }
  if (/^(hi|hello|hey|salam)|^(مرحبا|اهلا|أهلا|هلا|السلام)/.test(x)) {
    return { text: t('bot.hello', { who: name ? t('who.space', { name }) : '' }), chips: starterChips(t, careers) };
  }
  if (/thank|thx|شكرا|شكراً|يعطيك/.test(x)) {
    return { text: t('bot.thanks'), chips: afterChips };
  }
  return { text: t('bot.fallback'), chips: starterChips(t, careers) };
}
