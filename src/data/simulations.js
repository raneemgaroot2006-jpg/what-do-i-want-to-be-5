// Career simulations. Every text is a [English, Arabic] pair; read it with tx(value, lang).
// Each option scores p = 2 (best), 1 (reasonable but not ideal) or 0 (risky).
// Best answers are deliberately not always in the same position.
export const tx = (pair, lang) => (lang === 'ar' ? pair[1] : pair[0]);

export const SIMS = [
  {
    id: 'doctor', icon: '🩺', careers: ['doctor'], category: 'health', minutes: 3,
    title: ['Doctor for a Day', 'طبيب ليوم واحد'],
    tagline: ['Diagnose a patient in the emergency room.', 'شخّص مريضاً في قسم الطوارئ.'],
    intro: [
      'Mr. Khalid, 52, walks into the emergency room holding his chest. Every decision you make matters. Ready, Doctor?',
      'يدخل السيد خالد، 52 عاماً، إلى الطوارئ ممسكاً بصدره. كل قرار تتخذه مهم. هل أنت مستعد يا دكتور؟',
    ],
    skills: {
      communication: ['Communication', 'التواصل'], testing: ['Choosing tests', 'اختيار الفحوصات'],
      diagnosis: ['Diagnosis', 'التشخيص'], care: ['Treatment & care', 'العلاج والرعاية'],
    },
    steps: [
      {
        skill: 'communication', title: ['First contact', 'اللقاء الأول'],
        scenario: [
          'Mr. Khalid says he has had chest pressure for 30 minutes, it spreads to his left arm, and he is sweating. What do you do first?',
          'يقول السيد خالد إنه يشعر بضغط في صدره منذ 30 دقيقة، وينتشر الألم إلى ذراعه اليسرى، وهو يتعرق. ماذا تفعل أولاً؟',
        ],
        hint: ['Chest pain with sweating can be urgent. Think: act fast, but stay calm and kind.', 'ألم الصدر مع التعرق قد يكون عاجلاً. فكّر: تحرّك بسرعة لكن بهدوء ولطف.'],
        options: [
          { p: 0, t: ['Ask him to wait in the waiting room until a bed is free', 'أطلب منه الانتظار في صالة الانتظار حتى يتوفر سرير'],
            fb: ['Chest pain like this can be a heart emergency. Waiting could be dangerous.', 'ألم الصدر بهذا الشكل قد يكون طارئاً قلبياً، والانتظار قد يكون خطيراً.'] },
          { p: 2, t: ['Calm him, ask a few key questions and connect him to a heart monitor right away', 'أطمئنه، وأسأله أسئلة أساسية قليلة، وأوصله بجهاز مراقبة القلب فوراً'],
            fb: ['Exactly. Doctors check the danger first and ask short, focused questions while reassuring the patient.', 'تماماً. الأطباء يتحققون من الخطر أولاً ويسألون أسئلة قصيرة ومركزة مع طمأنة المريض.'] },
          { p: 1, t: ['Take a full 20-minute medical history before doing any checks', 'آخذ التاريخ المرضي الكامل لمدة 20 دقيقة قبل أي فحص'],
            fb: ['History is important, but in an emergency the checks must start at the same time.', 'التاريخ المرضي مهم، لكن في الطوارئ يجب أن تبدأ الفحوصات في الوقت نفسه.'] },
        ],
      },
      {
        skill: 'testing', title: ['Choosing a test', 'اختيار الفحص'],
        scenario: [
          'The monitor shows an irregular heart rhythm. Which tests do you order first?',
          'يُظهر الجهاز نبضاً غير منتظم للقلب. ما الفحوصات التي تطلبها أولاً؟',
        ],
        hint: ['Pick the quick tests that look directly at the heart.', 'اختر الفحوصات السريعة التي تنظر مباشرة إلى القلب.'],
        options: [
          { p: 1, t: ['A full-body MRI scan', 'أشعة رنين مغناطيسي لكامل الجسم'],
            fb: ['An MRI is slow and expensive. It is not the first test for a possible heart attack.', 'الرنين بطيء ومكلف، وليس أول فحص عند الاشتباه بنوبة قلبية.'] },
          { p: 0, t: ['An X-ray of his knee', 'أشعة سينية للركبة'],
            fb: ['The knee is not related to his symptoms. Match the test to the problem.', 'الركبة لا علاقة لها بأعراضه. اختر الفحص المناسب للمشكلة.'] },
          { p: 2, t: ['An ECG (heart tracing) and a blood test for troponin', 'تخطيط قلب (ECG) وفحص دم لإنزيم التروبونين'],
            fb: ['Great choice. These are fast and show whether the heart muscle is under stress.', 'اختيار ممتاز. هذان الفحصان سريعان ويكشفان إن كان عضلة القلب متضررة.'] },
        ],
      },
      {
        skill: 'diagnosis', title: ['Reading the results', 'قراءة النتائج'],
        scenario: [
          'The ECG shows changes and the troponin level is high. What is the most likely diagnosis?',
          'يُظهر التخطيط تغيرات ومستوى التروبونين مرتفع. ما التشخيص الأرجح؟',
        ],
        hint: ['Put the symptoms and the results together. Which problem explains all of them?', 'اجمع الأعراض مع النتائج. أي مشكلة تفسّرها كلها؟'],
        options: [
          { p: 2, t: ['A heart attack (acute coronary syndrome)', 'نوبة قلبية (متلازمة الشريان التاجي الحادة)'],
            fb: ['Correct. Chest pain, arm pain, sweating, ECG changes and high troponin fit together.', 'صحيح. ألم الصدر والذراع والتعرق وتغيّر التخطيط وارتفاع التروبونين تتفق معاً.'] },
          { p: 0, t: ['A common cold', 'نزلة برد عادية'],
            fb: ['A cold does not raise troponin or change the ECG.', 'نزلة البرد لا ترفع التروبونين ولا تغيّر التخطيط.'] },
          { p: 1, t: ['Stomach acid reflux', 'ارتجاع حمض المعدة'],
            fb: ['Reflux can feel like chest pain, but it does not explain the high troponin.', 'الارتجاع قد يشبه ألم الصدر، لكنه لا يفسّر ارتفاع التروبونين.'] },
        ],
      },
      {
        skill: 'care', title: ['Treatment and care', 'العلاج والرعاية'],
        scenario: [
          'You need to act now. What is your plan?',
          'عليك التصرف الآن. ما خطتك؟',
        ],
        hint: ['A good doctor treats quickly, works with a team, and keeps the family informed.', 'الطبيب الجيد يعالج بسرعة، ويعمل مع فريق، ويُطلع الأسرة على الوضع.'],
        options: [
          { p: 1, t: ['Start emergency treatment but leave the family without any update', 'أبدأ العلاج الطارئ لكن لا أخبر العائلة بشيء'],
            fb: ['The treatment is right, but caring for a patient also means caring for the family.', 'العلاج صحيح، لكن الاهتمام بالمريض يشمل الاهتمام بأسرته أيضاً.'] },
          { p: 0, t: ['Give him antacids and send him home to rest', 'أعطيه مضاداً للحموضة وأرسله إلى البيت ليرتاح'],
            fb: ['Sending a heart attack patient home would be very dangerous.', 'إرسال مريض نوبة قلبية إلى البيت أمر خطير جداً.'] },
          { p: 2, t: ['Start the emergency heart protocol, call the cardiology team and explain calmly to him and his family', 'أبدأ بروتوكول القلب الطارئ، وأستدعي فريق القلب، وأشرح بهدوء له ولأسرته'],
            fb: ['Perfect. Fast treatment, teamwork and kind communication are what great doctors do.', 'ممتاز. العلاج السريع والعمل الجماعي والتواصل اللطيف هي ما يفعله الأطباء المتميزون.'] },
        ],
      },
    ],
  },

  {
    id: 'software', icon: '💻', careers: ['software', 'cyber', 'data'], category: 'tech', minutes: 4,
    title: ['Fix the Crash', 'أصلح العطل'],
    tagline: ['Debug a live app and choose a smart design.', 'عالج عطلاً في تطبيق حي واختر تصميماً ذكياً.'],
    intro: [
      "It is 3:05 pm. Your online shop's checkout page started crashing right after an update, and customers are waiting. You are the engineer on call.",
      'الساعة 3:05 عصراً. بدأت صفحة الدفع في متجرك الإلكتروني تتعطل بعد تحديث مباشرة، والعملاء ينتظرون. أنت المهندس المناوب.',
    ],
    skills: {
      triage: ['Staying calm under pressure', 'الهدوء تحت الضغط'], debugging: ['Debugging', 'تتبّع الأخطاء'],
      architecture: ['System design', 'تصميم الأنظمة'], quality: ['Quality & teamwork', 'الجودة والعمل الجماعي'],
    },
    steps: [
      {
        skill: 'triage', title: ['Stop the damage', 'أوقف الضرر'],
        scenario: [
          'Customers report that checkout crashes since the 3 pm update. What is your first move?',
          'يبلغ العملاء أن صفحة الدفع تتعطل منذ تحديث الساعة 3. ما أول خطوة لك؟',
        ],
        hint: ['First protect the users, then look for the cause.', 'احمِ المستخدمين أولاً، ثم ابحث عن السبب.'],
        options: [
          { p: 1, t: ['Investigate in the live system while customers keep seeing crashes', 'أحقق في النظام الحي بينما يستمر العملاء برؤية الأعطال'],
            fb: ['You will find the cause, but customers suffer the whole time. Protect them first.', 'ستجد السبب، لكن العملاء يتضررون طوال الوقت. احمِهم أولاً.'] },
          { p: 2, t: ['Roll back to the last stable version, then investigate calmly', 'أعيد النظام إلى آخر نسخة مستقرة ثم أحقق بهدوء'],
            fb: ['Smart. A rollback stops the pain quickly and gives you time to debug safely.', 'ذكي. التراجع يوقف المشكلة بسرعة ويمنحك وقتاً لتتبّع الخطأ بأمان.'] },
          { p: 0, t: ['Shut the whole website down for a week', 'أغلق الموقع بالكامل لمدة أسبوع'],
            fb: ['That is far too drastic and would cost the business a lot.', 'هذا إجراء مبالغ فيه وسيكلّف الشركة كثيراً.'] },
        ],
      },
      {
        skill: 'debugging', title: ['Find the bug', 'اعثر على الخطأ'],
        scenario: [
          'The logs show the crash only happens when a cart has more than 50 items. How do you continue?',
          'تُظهر السجلات أن العطل يحدث فقط عندما تحتوي السلة على أكثر من 50 منتجاً. كيف تتابع؟',
        ],
        hint: ['A bug you can repeat is a bug you can fix.', 'الخطأ الذي تستطيع إعادة إنتاجه تستطيع إصلاحه.'],
        options: [
          { p: 0, t: ['Wrap the code in try/catch so the error is hidden', 'أغلّف الكود بـ try/catch لإخفاء الخطأ'],
            fb: ['Hiding an error does not fix it, and customers still cannot pay.', 'إخفاء الخطأ لا يصلحه، والعملاء ما زالوا غير قادرين على الدفع.'] },
          { p: 2, t: ['Reproduce it with a 51-item cart, fix the root cause and write a test for it', 'أعيد المشكلة بسلة من 51 منتجاً، وأصلح السبب الجذري، وأكتب اختباراً لها'],
            fb: ['Exactly. Reproduce, fix the cause, then add a test so it never returns.', 'تماماً. أعد المشكلة، أصلح السبب، ثم أضف اختباراً حتى لا تعود.'] },
          { p: 1, t: ['Limit every cart to 50 items', 'أحدّد كل سلة بـ 50 منتجاً كحد أقصى'],
            fb: ['This works as a quick patch, but you have not understood the real problem.', 'هذا يعمل كحل سريع، لكنك لم تفهم المشكلة الحقيقية.'] },
        ],
      },
      {
        skill: 'architecture', title: ['Design for growth', 'صمّم للنمو'],
        scenario: [
          'The boss wants a "recommended for you" AI feature, and traffic may grow 10 times next year. What do you build?',
          'يريد المدير ميزة ذكاء اصطناعي «مقترحات لك»، وقد يزداد الزوار 10 أضعاف العام القادم. ماذا تبني؟',
        ],
        hint: ['Start simple, measure the results, then scale what works.', 'ابدأ ببساطة، وقِس النتائج، ثم وسّع ما ينجح.'],
        options: [
          { p: 0, t: ['Train a huge custom AI model from scratch before launching anything', 'أدرّب نموذج ذكاء اصطناعي ضخماً من الصفر قبل إطلاق أي شيء'],
            fb: ['This would take months and cost a fortune before you learn if users even want it.', 'سيستغرق أشهراً وتكلفة كبيرة قبل أن تعرف إن كان المستخدمون يريدونه.'] },
          { p: 1, t: ['Show a fixed list of the most popular products to everyone', 'أعرض قائمة ثابتة بأشهر المنتجات للجميع'],
            fb: ['Simple and safe, but it is not personal, so it misses the goal.', 'بسيط وآمن، لكنه غير مخصص لكل مستخدم فيفوّت الهدف.'] },
          { p: 2, t: ['Use a proven pre-trained model behind a simple API, measure results, and scale later', 'أستخدم نموذجاً جاهزاً مجرّباً خلف واجهة بسيطة، وأقيس النتائج، وأوسّع لاحقاً'],
            fb: ['Great engineering: ship small, learn from real users, and grow the system step by step.', 'هندسة رائعة: أطلق شيئاً صغيراً، وتعلّم من المستخدمين، ووسّع النظام خطوة بخطوة.'] },
        ],
      },
      {
        skill: 'quality', title: ['Ship it safely', 'انشر بأمان'],
        scenario: [
          'Your fix is ready. How do you release it?',
          'إصلاحك جاهز. كيف تنشره؟',
        ],
        hint: ['Professional teams check the work and release gradually.', 'الفرق المحترفة تراجع العمل وتنشره تدريجياً.'],
        options: [
          { p: 1, t: ['Test it yourself once and release to everyone', 'أختبره بنفسي مرة واحدة وأنشره للجميع'],
            fb: ['Better than nothing, but a second pair of eyes and a gradual rollout are safer.', 'أفضل من لا شيء، لكن مراجعة زميل ونشراً تدريجياً أكثر أماناً.'] },
          { p: 0, t: ['Push straight to everyone with no tests so it is fast', 'أنشره للجميع مباشرة بدون اختبارات ليكون سريعاً'],
            fb: ['This is how the first crash happened. Speed without checks creates new bugs.', 'هكذا حدث العطل الأول. السرعة بلا فحص تصنع أخطاء جديدة.'] },
          { p: 2, t: ['Run automated tests, ask a teammate for code review, and release to 10% of users first', 'أشغّل اختبارات آلية، وأطلب مراجعة من زميل، وأنشره أولاً لـ 10% من المستخدمين'],
            fb: ['Excellent. Tests, review and a gradual rollout are what reliable teams do.', 'ممتاز. الاختبارات والمراجعة والنشر التدريجي هي ما تفعله الفرق الموثوقة.'] },
        ],
      },
    ],
  },

  {
    id: 'architect', icon: '🏗️', careers: ['civil'], category: 'engineering', minutes: 3,
    title: ['Build the Community Library', 'ابنِ مكتبة الحي'],
    tagline: ['Balance safety, budget and the environment.', 'وازن بين السلامة والميزانية والبيئة.'],
    intro: [
      'A town wants a new library by the sea with a budget of SAR 5 million. As the lead engineer, you must keep people safe, stay on budget and protect the planet.',
      'تريد البلدة مكتبة جديدة على الساحل بميزانية 5 ملايين ريال. بصفتك المهندس المسؤول، عليك حماية الناس والالتزام بالميزانية وحماية البيئة.',
    ],
    skills: {
      safety: ['Structural safety', 'السلامة الإنشائية'], budget: ['Budget control', 'ضبط الميزانية'],
      sustainability: ['Sustainable design', 'التصميم المستدام'],
    },
    steps: [
      {
        skill: 'safety', title: ['Solid ground', 'أرض صلبة'],
        scenario: [
          'The soil survey shows soft, sandy ground. What foundation do you choose?',
          'تُظهر دراسة التربة أن الأرض رملية ورخوة. ما الأساس الذي تختاره؟',
        ],
        hint: ['The building is only as safe as what it stands on.', 'سلامة المبنى من سلامة ما يقف عليه.'],
        options: [
          { p: 0, t: ['Use the same shallow foundation as planned to save money', 'أستخدم الأساس السطحي نفسه كما هو مخطط لتوفير المال'],
            fb: ['On soft sand a shallow foundation can settle or crack. Safety cannot be traded for savings.', 'على الرمل الرخو قد يهبط الأساس السطحي أو يتشقق. لا يجوز مبادلة السلامة بالتوفير.'] },
          { p: 1, t: ['Over-build everything with the strongest, most expensive design possible', 'أبالغ في تقوية كل شيء بأقوى وأغلى تصميم ممكن'],
            fb: ['Very safe, but it wastes the budget. Good engineers design exactly what is needed.', 'آمن جداً لكنه يهدر الميزانية. المهندس الجيد يصمم ما هو مطلوب بدقة.'] },
          { p: 2, t: ['Use deep piles designed with a structural engineer for this soil', 'أستخدم خوازيق عميقة مصممة مع مهندس إنشائي لهذه التربة'],
            fb: ['Correct. The foundation is matched to the real ground conditions.', 'صحيح. الأساس مناسب لظروف الأرض الحقيقية.'] },
        ],
      },
      {
        skill: 'budget', title: ['Over budget', 'تجاوز الميزانية'],
        scenario: [
          'The costs are now 12% over budget. What do you do?',
          'أصبحت التكاليف أعلى من الميزانية بنسبة 12%. ماذا تفعل؟',
        ],
        hint: ['Cut what people will not miss. Never cut what keeps them safe.', 'اختصر ما لن يشعر به الناس. ولا تختصر ما يحميهم.'],
        options: [
          { p: 1, t: ['Ask the client for more money without offering any options', 'أطلب من العميل مبلغاً إضافياً دون تقديم أي خيارات'],
            fb: ['Sometimes necessary, but you should first show what you tried to save.', 'قد يكون ضرورياً أحياناً، لكن عليك أولاً أن تُظهر ما حاولت توفيره.'] },
          { p: 2, t: ['Keep all safety features, simplify the facade and use locally available materials', 'أبقي كل عناصر السلامة، وأبسّط الواجهة، وأستخدم مواد متوفرة محلياً'],
            fb: ['Smart. You saved money on appearance and transport, not on safety.', 'ذكي. وفّرت من الشكل والنقل، لا من السلامة.'] },
          { p: 0, t: ['Remove two fire exits to save construction cost', 'ألغي مخرجي طوارئ لتوفير تكلفة البناء'],
            fb: ['Never. Fire exits protect lives and are required by law.', 'مستحيل. مخارج الطوارئ تحمي الأرواح وهي مطلوبة نظاماً.'] },
        ],
      },
      {
        skill: 'sustainability', title: ['Green design', 'تصميم أخضر'],
        scenario: [
          'The town wants low energy bills in a hot climate. Which design do you propose?',
          'تريد البلدة فواتير طاقة منخفضة في مناخ حار. أي تصميم تقترح؟',
        ],
        hint: ['Reduce the heat first, then produce clean energy.', 'قلّل الحرارة أولاً، ثم أنتج طاقة نظيفة.'],
        options: [
          { p: 0, t: ['Huge glass walls facing the sun with no shading', 'جدران زجاجية ضخمة تواجه الشمس بدون تظليل'],
            fb: ['Looks modern but traps heat and makes cooling very expensive.', 'يبدو عصرياً لكنه يحبس الحرارة ويجعل التبريد مكلفاً جداً.'] },
          { p: 2, t: ['Shaded windows, good insulation, natural ventilation and rooftop solar panels', 'نوافذ مظللة، وعزل جيد، وتهوية طبيعية، وألواح شمسية على السطح'],
            fb: ['Excellent. You cut the heat first, then use the sun for clean power.', 'ممتاز. قلّلت الحرارة أولاً ثم استخدمت الشمس لتوليد طاقة نظيفة.'] },
          { p: 1, t: ['Install extra air conditioners in every room', 'أركّب مكيفات إضافية في كل غرفة'],
            fb: ['It cools the rooms but raises energy use. Design should reduce the need.', 'يبرّد الغرف لكنه يزيد استهلاك الطاقة. التصميم الجيد يقلّل الحاجة أصلاً.'] },
        ],
      },
    ],
  },

  {
    id: 'designer', icon: '🎨', careers: ['designer'], category: 'creative', minutes: 3,
    title: ['Redesign the Booking App', 'أعد تصميم تطبيق الحجز'],
    tagline: ['Fix a confusing user flow for a real client.', 'أصلح تجربة مستخدم مربكة لعميل حقيقي.'],
    intro: [
      'A bus company\'s app has a problem: people start booking a ticket but give up before paying. The client hires you as the UX designer to fix it.',
      'يعاني تطبيق شركة حافلات من مشكلة: يبدأ الناس حجز التذكرة لكنهم يتركونه قبل الدفع. وظّفتك الشركة كمصمم تجربة مستخدم لحلّها.',
    ],
    skills: {
      research: ['User research', 'أبحاث المستخدمين'], hierarchy: ['Visual hierarchy', 'التسلسل البصري'],
      clientwork: ['Working with clients', 'العمل مع العملاء'],
    },
    steps: [
      {
        skill: 'research', title: ['Understand the problem', 'افهم المشكلة'],
        scenario: [
          'In tests, most users quit at step 5 of 8 in the booking flow. What do you do first?',
          'في الاختبارات، يتوقف معظم المستخدمين عند الخطوة 5 من 8 في حجز التذكرة. ماذا تفعل أولاً؟',
        ],
        hint: ['Designers start by watching real people, not by guessing.', 'يبدأ المصممون بمراقبة الناس الحقيقيين، لا بالتخمين.'],
        options: [
          { p: 0, t: ['Change the brand colours to something more exciting', 'أغيّر ألوان العلامة التجارية إلى ألوان أكثر حماساً'],
            fb: ['Colours are not why people quit. You would be solving the wrong problem.', 'الألوان ليست سبب تركهم للتطبيق. ستحل مشكلة خاطئة.'] },
          { p: 1, t: ['Add a long tutorial pop-up before step 1', 'أضيف نافذة شرح طويلة قبل الخطوة 1'],
            fb: ['Explaining a confusing flow is weaker than simplifying it.', 'شرح مسار مربك أضعف من تبسيطه.'] },
          { p: 2, t: ['Watch users try it, find where they get confused and remove unneeded steps', 'أراقب المستخدمين وهم يجرّبون، وأحدد أين يرتبكون، وأحذف الخطوات غير الضرورية'],
            fb: ['Yes! Evidence first, then simplify. This is the heart of UX design.', 'نعم! الأدلة أولاً ثم التبسيط. هذا جوهر تصميم تجربة المستخدم.'] },
        ],
      },
      {
        skill: 'hierarchy', title: ['Guide the eye', 'وجّه العين'],
        scenario: [
          'On the payment screen, "Pay", "Cancel" and an advert all look equally important. How do you fix it?',
          'في شاشة الدفع، يبدو زر «ادفع» و«إلغاء» والإعلان بنفس الأهمية. كيف تصلح ذلك؟',
        ],
        hint: ['Ask yourself: what is the ONE thing the user should do here?', 'اسأل نفسك: ما الشيء الواحد الذي يجب أن يفعله المستخدم هنا؟'],
        options: [
          { p: 1, t: ['Make "Pay" slightly bigger but keep the same colour as the rest', 'أكبّر زر «ادفع» قليلاً مع إبقاء لونه مثل الباقي'],
            fb: ['A small step in the right direction, but size alone is not enough. Contrast matters too.', 'خطوة صغيرة في الاتجاه الصحيح، لكن الحجم وحده لا يكفي. التباين مهم أيضاً.'] },
          { p: 0, t: ['Make every button bigger and brighter so nothing is missed', 'أجعل كل الأزرار أكبر وأكثر سطوعاً حتى لا يفوت شيء'],
            fb: ['When everything shouts, nothing stands out.', 'عندما يصرخ كل شيء، لا يبرز أي شيء.'] },
          { p: 2, t: ['Make "Pay" the clear main button with strong contrast, and turn "Cancel" into a quiet text link', 'أجعل «ادفع» الزر الرئيسي بتباين قوي، وأحوّل «إلغاء» إلى رابط نصي هادئ'],
            fb: ['Perfect visual hierarchy: one clear primary action and quieter secondary ones.', 'تسلسل بصري مثالي: إجراء رئيسي واضح وإجراءات ثانوية أهدأ.'] },
        ],
      },
      {
        skill: 'clientwork', title: ['Talk to the client', 'تحدّث مع العميل'],
        scenario: [
          'The client loves a tiny, light-grey font because it looks "elegant". Many of the app\'s users are older adults. What do you say?',
          'يحب العميل خطاً صغيراً رمادياً فاتحاً لأنه يبدو «أنيقاً». كثير من مستخدمي التطبيق كبار في السن. ماذا تقول؟',
        ],
        hint: ['Respect the client, but let the user evidence guide the decision.', 'احترم العميل، ودع أدلة المستخدمين توجّه القرار.'],
        options: [
          { p: 0, t: ['Agree right away. The client is always right', 'أوافق فوراً. العميل دائماً على حق'],
            fb: ['Agreeing without thinking would hurt both the users and the client\'s business.', 'الموافقة دون تفكير ستضر المستخدمين وعمل العميل معاً.'] },
          { p: 1, t: ['Refuse and say you will not change your design', 'أرفض وأقول إنني لن أغيّر تصميمي'],
            fb: ['You are right about readability, but a good designer persuades with respect and options.', 'أنت محق في الوضوح، لكن المصمم الجيد يقنع بالاحترام وتقديم البدائل.'] },
          { p: 2, t: ['Show the test results and offer an elegant font that is still large with strong contrast', 'أعرض نتائج الاختبار وأقترح خطاً أنيقاً لكنه كبير وبتباين قوي'],
            fb: ['Great. You protected readability and kept the client\'s goal of an elegant look.', 'رائع. حافظت على وضوح القراءة وعلى هدف العميل في مظهر أنيق.'] },
        ],
      },
    ],
  },

  {
    id: 'business', icon: '📈', careers: ['entrepreneur'], category: 'business', minutes: 3,
    title: ['Launch Your Startup', 'أطلق مشروعك الناشئ'],
    tagline: ['Spend wisely, listen to customers, plan the launch.', 'أنفق بحكمة، واستمع للعملاء، وخطط للإطلاق.'],
    intro: [
      'You and two friends are starting "FreshBox", a healthy snack box for students. You have SAR 20,000. Every riyal counts.',
      'أنت وصديقان تبدؤون مشروع «فريش بوكس»، علبة وجبات خفيفة صحية للطلاب. لديكم 20,000 ريال، وكل ريال له قيمة.',
    ],
    skills: {
      budgeting: ['Budget planning', 'تخطيط الميزانية'], customers: ['Customer focus', 'التركيز على العميل'],
      strategy: ['Launch strategy', 'استراتيجية الإطلاق'],
    },
    steps: [
      {
        skill: 'budgeting', title: ['Spend your SAR 20,000', 'وزّع الـ 20,000 ريال'],
        scenario: [
          'How do you use your starting budget?',
          'كيف تستخدمون ميزانية البداية؟',
        ],
        hint: ['Test small first. Keep money in reserve for surprises.', 'جرّبوا بشكل صغير أولاً، واحتفظوا بمبلغ احتياطي للمفاجآت.'],
        options: [
          { p: 1, t: ['Put almost everything into online ads right away', 'أضع كل المبلغ تقريباً في إعلانات إلكترونية فوراً'],
            fb: ['Ads can help, but advertising an untested product wastes money fast.', 'الإعلانات قد تفيد، لكن الإعلان عن منتج لم يُختبر يهدر المال بسرعة.'] },
          { p: 2, t: ['Spend a small part to test with 20 customers, and keep a reserve for supplies and marketing', 'أنفق جزءاً صغيراً لتجربة المنتج مع 20 عميلاً، وأحتفظ باحتياطي للمواد والتسويق'],
            fb: ['Smart. Test cheaply, learn, and protect your cash.', 'ذكي. جرّب بتكلفة قليلة، وتعلّم، واحمِ سيولتك.'] },
          { p: 0, t: ['Spend SAR 15,000 on a fancy shop and logo before anyone has tasted the product', 'أنفق 15,000 ريال على محل فخم وشعار قبل أن يتذوق أحد المنتج'],
            fb: ['Too risky. Most of your money is gone before you know if customers like it.', 'مخاطرة كبيرة. سيذهب معظم مالك قبل أن تعرف إن كان العملاء يحبونه.'] },
        ],
      },
      {
        skill: 'customers', title: ['Listen to feedback', 'استمع للملاحظات'],
        scenario: [
          'Early customers say: "Tasty, but too expensive. Could the box be smaller?" What do you do?',
          'يقول العملاء الأوائل: «لذيذ لكنه غالٍ. هل يمكن أن تكون العلبة أصغر؟» ماذا تفعل؟',
        ],
        hint: ['Feedback is free advice. Turn it into a small experiment.', 'الملاحظات نصيحة مجانية. حوّلها إلى تجربة صغيرة.'],
        options: [
          { p: 0, t: ['Ignore them. They do not understand the quality', 'أتجاهلهم. إنهم لا يفهمون الجودة'],
            fb: ['Customers decide if a business survives. Ignoring them is the fastest way to fail.', 'العملاء هم من يقرر بقاء المشروع. تجاهلهم أسرع طريق للفشل.'] },
          { p: 1, t: ['Cut the price in half for everyone immediately', 'أخفّض السعر إلى النصف للجميع فوراً'],
            fb: ['It might attract buyers, but you could lose money on every box.', 'قد يجذب المشترين، لكنك قد تخسر في كل علبة.'] },
          { p: 2, t: ['Offer a smaller, cheaper box as a test and track which one sells better', 'أقدّم علبة أصغر وأرخص كتجربة وأتابع أيهما يبيع أكثر'],
            fb: ['Excellent. You listened, tested and let the data decide.', 'ممتاز. استمعت وجرّبت وتركت الأرقام تقرر.'] },
        ],
      },
      {
        skill: 'strategy', title: ['Plan the launch', 'خطط للإطلاق'],
        scenario: [
          'The smaller box sells well. How do you launch?',
          'العلبة الأصغر تبيع جيداً. كيف تطلقون المشروع؟',
        ],
        hint: ['Win one small place first, then grow.', 'انجح في مكان صغير أولاً، ثم توسّع.'],
        options: [
          { p: 1, t: ['Hold a big launch event that uses most of the remaining budget', 'أقيم حفل إطلاق كبيراً يستهلك معظم الميزانية المتبقية'],
            fb: ['Exciting, but a single expensive event is a big bet with little proof.', 'مثير، لكن حدثاً واحداً مكلفاً مخاطرة كبيرة بدليل قليل.'] },
          { p: 0, t: ['Launch in every city at the same time', 'أطلق في كل المدن في الوقت نفسه'],
            fb: ['Too many things can go wrong at once with a tiny team and budget.', 'قد تسوء أمور كثيرة معاً مع فريق وميزانية صغيرين.'] },
          { p: 2, t: ['Launch in one school with student ambassadors, collect reviews, then expand', 'أطلق في مدرسة واحدة مع سفراء من الطلاب، وأجمع التقييمات، ثم أتوسع'],
            fb: ['A focused launch builds proof and word of mouth before you spend more.', 'إطلاق مركّز يبني الدليل والسمعة قبل أن تنفق أكثر.'] },
        ],
      },
    ],
  },
];

export const getSim = (id) => SIMS.find((s) => s.id === id);
export const simForCareer = (careerId) => SIMS.find((s) => s.careers.includes(careerId));

/** Fit label thresholds shared by the result screen and the summary card. */
export const fitLevel = (percent) => (percent >= 80 ? 'high' : percent >= 50 ? 'mid' : 'low');
