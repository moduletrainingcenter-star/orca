/* ORCA Private Discovery — shared question bank, scoring & brief generator (site + admin) */
(function (root) {
  var o = function (v, en, ar, sub) { return { v: v, en: en, ar: ar, sub: sub }; };

  var ATMOS = [
    { v: 'limestone', en: 'Limestone & Linen', ar: 'الحجر الجيري والكتان', mood: ['quiet', 'tactile', 'sunlit'], moodAr: ['هدوء', 'ملمس', 'مشمس'], pal: ['#E9E1D3', '#CBB99A', '#8C7B63', '#3B352E'] },
    { v: 'walnut', en: 'Walnut & Bronze', ar: 'الجوز والبرونز', mood: ['warm', 'enveloping', 'evening'], moodAr: ['دفء', 'احتواء', 'مسائي'], pal: ['#2B1D14', '#6B4A32', '#B08D57', '#E5D3B3'] },
    { v: 'charcoal', en: 'Charcoal & Concrete', ar: 'الفحم والخرسانة', mood: ['strict', 'architectural', 'bold'], moodAr: ['صرامة', 'معماري', 'جرأة'], pal: ['#15171A', '#3A3F45', '#7C838A', '#D8DADC'] },
    { v: 'terracotta', en: 'Desert Terracotta', ar: 'التراكوتا الصحراوية', mood: ['earthy', 'sun-baked', 'grounded'], moodAr: ['ترابي', 'دافئ بالشمس', 'ثابت'], pal: ['#C57B57', '#E2B48C', '#F1E2CC', '#6E3F2A'] },
    { v: 'forest', en: 'Forest & Oak', ar: 'الغابة والبلوط', mood: ['restorative', 'calm', 'natural'], moodAr: ['استشفاء', 'سكينة', 'طبيعي'], pal: ['#1F3A2E', '#4F6B52', '#B9A27A', '#EFE8DA'] },
    { v: 'marble', en: 'Marble & Brass', ar: 'الرخام والنحاس', mood: ['classic', 'ceremonial', 'refined'], moodAr: ['كلاسيكي', 'احتفالي', 'راقٍ'], pal: ['#F4F1EC', '#CFC8BC', '#A58140', '#1A1A1C'] },
    { v: 'midnight', en: 'Midnight & Ink', ar: 'منتصف الليل والحبر', mood: ['nocturnal', 'composed', 'intimate'], moodAr: ['ليلي', 'متزن', 'حميمي'], pal: ['#0E1B2C', '#26405E', '#8FA3B8', '#E8E2D4'] },
    { v: 'gallery', en: 'Gallery White', ar: 'بياض المعرض', mood: ['pure', 'curated', 'minimal'], moodAr: ['نقاء', 'منتقى', 'بساطة'], pal: ['#FAFAF8', '#E6E4DF', '#A9A59B', '#2A2927'] }
  ];

  var Q = {
    recharge: { type: 'single', en: 'After an exceptionally demanding week, where do you truly recharge?', ar: 'بعد أسبوع شديد الضغط، أين تستعيد طاقتك فعلًا؟', opts: [
      o('silence', 'In silence and solitude', 'في الصمت والخلوة'), o('circle', 'At home, among my closest people', 'في البيت بين أقرب الناس لي'),
      o('nature', 'Outdoors — water, garden, open horizon', 'في الهواء الطلق: ماء أو حديقة أو أفق مفتوح'), o('social', 'In good company and hospitality', 'في صحبة طيبة وضيافة')] },
    words: { type: 'multi', max: 3, en: 'Which three words would those closest to you use to describe you?', ar: 'ما الكلمات الثلاث التي سيصفك بها أقرب الناس إليك؟', opts: [
      o('composed', 'Composed', 'هادئ الحضور'), o('bold', 'Bold', 'جريء'), o('warm', 'Warm', 'دافئ'), o('private', 'Private', 'متحفظ'),
      o('exacting', 'Exacting', 'دقيق'), o('curious', 'Curious', 'فضولي'), o('traditional', 'Rooted', 'أصيل'), o('visionary', 'Visionary', 'صاحب رؤية'),
      o('generous', 'Generous', 'كريم'), o('decisive', 'Decisive', 'حاسم'), o('reflective', 'Reflective', 'متأمل'), o('playful', 'Playful', 'مرح')] },
    entry: { type: 'single', en: 'When you enter a space for the first time, what do you notice first?', ar: 'حين تدخل مكانًا لأول مرة، ما أول ما تلاحظه؟', opts: [
      o('light', 'The light', 'الضوء'), o('material', 'Materials and texture', 'الخامات وملمسها'), o('proportion', 'Proportion and scale', 'النِّسَب والمقياس'),
      o('sound', 'Sound — or its absence', 'الصوت أو غيابه'), o('scent', 'Scent', 'الرائحة'), o('view', 'The view', 'الإطلالة')] },
    decide: { type: 'single', en: 'When a decision truly matters, you tend to…', ar: 'حين يكون القرار مهمًّا حقًّا، فأنت عادةً…', opts: [
      o('fast', 'Decide quickly and trust instinct', 'تحسم سريعًا وتثق بحدسك'), o('research', 'Research deeply, then commit', 'تبحث بعمق ثم تلتزم'),
      o('advisors', 'Consult people you trust', 'تستشير من تثق بهم'), o('slow', 'Take time — and revisit', 'تأخذ وقتك وتعيد النظر')] },
    mood: { type: 'scale', en: 'The atmosphere you want to come home to', ar: 'الأجواء التي تريد أن تعود إليها كل يوم', left: { en: 'Serene and hushed', ar: 'هادئة ومتخففة' }, right: { en: 'Dramatic and charged', ar: 'درامية ومشحونة' } },
    rhythm: { type: 'scale', en: 'Your natural daily rhythm', ar: 'إيقاع يومك الطبيعي', left: { en: 'Early riser', ar: 'مبكّر' }, right: { en: 'Night owl', ar: 'سهران' } },
    household: { type: 'multi', en: 'Who shares your home?', ar: 'من يشاركك البيت؟', opts: [
      o('alone', 'I live alone', 'أعيش بمفردي'), o('partner', 'Partner / spouse', 'شريك/ة الحياة'), o('children', 'Young children', 'أطفال صغار'), o('teens', 'Teenagers', 'مراهقون'),
      o('elders', 'Parents or elders', 'والدان أو كبار سن'), o('staff', 'Household staff', 'طاقم مساعدة منزلية'), o('pets', 'Pets', 'حيوانات أليفة')] },
    work: { type: 'single', en: 'How much will you work from home?', ar: 'ما مقدار عملك من المنزل؟', opts: [
      o('none', 'Rarely', 'نادرًا'), o('some', 'Occasionally', 'أحيانًا'), o('daily', 'Daily — with calls; I need a dedicated space', 'يوميًّا مع مكالمات — أحتاج مساحة مخصصة'),
      o('clients', 'I receive guests or clients for work at home', 'أستقبل ضيوفًا أو عملاء للعمل في المنزل')] },
    hosting: { type: 'single', en: 'How do you host?', ar: 'كيف تستضيف؟', opts: [
      o('rare', 'Rarely — home is for us alone', 'نادرًا — البيت لنا وحدنا'), o('family', 'Close family and a few friends', 'العائلة المقربة وقلة من الأصدقاء'),
      o('monthly', 'Regular gatherings', 'تجمعات منتظمة'), o('grand', 'Frequent, large-scale hospitality', 'ضيافة واسعة ومتكررة')] },
    privacy: { type: 'scale', en: 'How private should your home be from the street, neighbours and guests?', ar: 'ما درجة خصوصية بيتك عن الشارع والجيران والضيوف؟', left: { en: 'Open and connected', ar: 'منفتح ومتصل' }, right: { en: 'Fully secluded', ar: 'منعزل تمامًا' } },
    zones: { type: 'text', optional: true, en: 'Which areas must remain strictly private — even from invited guests?', ar: 'ما المساحات التي يجب أن تبقى خاصة تمامًا — حتى عن الضيوف المدعوين؟' },
    rituals: { type: 'multi', max: 5, en: 'Which rituals shape your days?', ar: 'ما الطقوس التي تصوغ أيامك؟', opts: [
      o('coffee', 'Morning coffee outdoors', 'قهوة الصباح في الهواء الطلق'), o('reading', 'Reading', 'القراءة'), o('wellness', 'Fitness and wellness', 'الرياضة والعناية'),
      o('cooking', 'Cooking', 'الطبخ'), o('art', 'Collecting art', 'اقتناء الفن'), o('music', 'Music', 'الموسيقى'), o('reflection', 'Reflection or prayer', 'التأمل أو الصلاة'),
      o('swim', 'Swimming', 'السباحة'), o('garden', 'Gardening', 'البستنة'), o('cinema', 'Cinema at home', 'السينما المنزلية')] },
    tuesday: { type: 'text', optional: true, en: 'Describe an ideal, ordinary Tuesday evening at home.', ar: 'صِف لنا مساء ثلاثاء عاديًّا مثاليًّا في بيتك.' },
    atmos: { type: 'swatch', max: 3, en: 'Choose up to three atmospheres you are drawn to', ar: 'اختر حتى ثلاثة أجواء تنجذب إليها' },
    atmos_never: { type: 'swatch', max: 1, optional: true, en: 'And one you could never live in', ar: 'وواحدًا لا يمكن أن تعيش فيه' },
    materials: { type: 'multi', max: 4, en: 'Which materials do you want to touch every day?', ar: 'أي الخامات تحب أن تلمسها كل يوم؟', opts: [
      o('stone', 'Stone', 'الحجر'), o('timber', 'Timber', 'الخشب'), o('metal', 'Brushed metal', 'المعدن المصقول'), o('glass', 'Glass', 'الزجاج'), o('plaster', 'Plaster', 'الجص'),
      o('textile', 'Linen & wool', 'الكتان والصوف'), o('leather', 'Leather', 'الجلد'), o('marble', 'Marble', 'الرخام'), o('concrete', 'Concrete', 'الخرسانة'), o('water', 'Water', 'الماء')] },
    light: { type: 'single', en: 'How should light feel?', ar: 'كيف تريد أن يكون الضوء؟', opts: [
      o('diffused', 'Soft and diffused', 'ناعمًا ومنتشرًا'), o('golden', 'Golden-hour glow', 'بتوهج الغروب الذهبي'), o('contrast', 'Dramatic contrast', 'بتباين درامي'), o('lowlit', 'Intimate and low-lit', 'حميميًّا وخافتًا')] },
    era: { type: 'scale', en: 'Your design language', ar: 'لغتك التصميمية', left: { en: 'Rooted in heritage', ar: 'متجذّرة في التراث' }, right: { en: 'Purely contemporary', ar: 'معاصرة خالصة' } },
    ornament: { type: 'scale', en: 'Your sense of richness', ar: 'حسّك بالثراء', left: { en: 'Layered, rich, collected', ar: 'طبقات غنية ومقتنيات' }, right: { en: 'Pure and restrained', ar: 'نقيّة ومتحفظة' } },
    place: { type: 'text', optional: true, en: 'Name a place — a hotel, a home, a building — where you felt most completely yourself. What was it?', ar: 'اذكر مكانًا — فندقًا أو بيتًا أو مبنى — شعرت فيه بأنك أنت تمامًا. ما هو؟' },
    childhood: { type: 'text', optional: true, en: 'Is there a space from your past that still stays with you? What remains of it?', ar: 'هل هناك مكان من ماضيك ما زال عالقًا فيك؟ ماذا بقي منه؟' },
    never: { type: 'text', optional: true, en: 'What could you never live with?', ar: 'ما الذي لا يمكن أن تعيش معه أبدًا؟' },
    l_o1: { type: 'scale', likert: true, dim: 'O', rev: 0, en: "I am drawn to unusual ideas, art and unfamiliar places.", ar: "تجذبني الأفكار غير المألوفة والفن والأماكن الجديدة.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_e2: { type: 'scale', likert: true, dim: 'E', rev: 1, en: "In large groups I tend to stay quiet and reserved.", ar: "في المجموعات الكبيرة أميل إلى الصمت والتحفظ.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_c1: { type: 'scale', likert: true, dim: 'C', rev: 0, en: "I plan carefully and finish what I start.", ar: "أخطط بعناية وأُنهي ما أبدأ.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_a2: { type: 'scale', likert: true, dim: 'A', rev: 1, en: "I can be critical and quick to find fault.", ar: "قد أكون ناقدًا وأسرع في ملاحظة العيوب.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_n1: { type: 'scale', likert: true, dim: 'S', rev: 0, en: "I stay calm and steady under pressure.", ar: "أبقى هادئًا وثابتًا تحت الضغط.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_o2: { type: 'scale', likert: true, dim: 'O', rev: 1, en: "I prefer what is familiar and proven to what is new.", ar: "أفضّل المألوف المجرَّب على الجديد.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_e1: { type: 'scale', likert: true, dim: 'E', rev: 0, en: "An evening with many people leaves me energised.", ar: "أمسية بين كثير من الناس تمنحني طاقة.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_c2: { type: 'scale', likert: true, dim: 'C', rev: 1, en: "I can be disorganised and leave things to the last moment.", ar: "قد أكون غير منظّم وأترك الأمور إلى اللحظة الأخيرة.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_a1: { type: 'scale', likert: true, dim: 'A', rev: 0, en: "I trust people easily and enjoy helping them.", ar: "أثق بالناس بسهولة وأستمتع بمساعدتهم.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_n2: { type: 'scale', likert: true, dim: 'S', rev: 1, en: "I worry a lot and become tense easily.", ar: "أقلق كثيرًا وأتوتر بسهولة.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_p1: { type: 'scale', likert: true, dim: 'SOL', rev: 0, en: "I need regular time completely alone, behind a closed door.", ar: "أحتاج وقتًا منتظمًا بمفردي تمامًا خلف باب مغلق.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_p2: { type: 'scale', likert: true, dim: 'RES', rev: 0, en: "I prefer that visitors know very little about my personal life.", ar: "أفضّل أن يعرف الزوار القليل عن حياتي الشخصية.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_p3: { type: 'scale', likert: true, dim: 'INT', rev: 0, en: "I am happiest in a small circle of close people rather than a crowd.", ar: "أكون أسعد في دائرة صغيرة من المقرّبين لا بين الحشود.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_p4: { type: 'scale', likert: true, dim: 'ANO', rev: 0, en: "I like that nobody can see into my home or recognise me from the street.", ar: "يرتاح بالي حين لا يستطيع أحد الاطلاع على بيتي أو التعرف عليّ من الشارع.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_pa1: { type: 'scale', likert: true, dim: 'ATT', rev: 0, en: "Home is the place where I feel most completely myself.", ar: "البيت هو المكان الذي أشعر فيه بأنني أنا تمامًا.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_s1: { type: 'scale', likert: true, dim: 'SEN', rev: 0, en: "Bright light, strong smells or noise change my mood quickly.", ar: "الضوء الساطع أو الروائح القوية أو الضجيج يغيّر مزاجي بسرعة.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_s2: { type: 'scale', likert: true, dim: 'SEN', rev: 0, en: "I notice small details in a room that others miss.", ar: "ألاحظ تفاصيل صغيرة في الغرفة لا يلاحظها غيري.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_s3: { type: 'scale', likert: true, dim: 'SEN', rev: 0, en: "After a busy or noisy day I need quiet to recover.", ar: "بعد يوم مزدحم أو صاخب أحتاج إلى الهدوء لأستعيد توازني.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_r1: { type: 'scale', likert: true, dim: 'RST', rev: 0, en: "Looking at greenery or water makes me feel restored.", ar: "النظر إلى الخضرة أو الماء يعيد إليّ توازني.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_r2: { type: 'scale', likert: true, dim: 'RST', rev: 0, en: "I feel best in spaces that are coherent, ordered and legible.", ar: "أرتاح أكثر في الفراغات المتسقة والمنظمة والواضحة.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    l_r3: { type: 'scale', likert: true, dim: 'RST', rev: 0, en: "Being away from everyday demands, in a special place, restores me.", ar: "الابتعاد عن مشاغل اليوم إلى مكان مميز يعيد إليّ نشاطي.", left: { en: 'Strongly disagree', ar: 'لا أوافق إطلاقًا' }, right: { en: 'Strongly agree', ar: 'أوافق تمامًا' } },
    scene: { type: 'single', en: 'Friday evening. You open your front door. What do you most want to find?', ar: 'مساء الجمعة. تفتح باب بيتك. ما أكثر ما تتمنى أن تجده؟', opts: [
      o('silence', 'A home that is utterly still', 'بيتًا ساكنًا تمامًا'), o('glow', 'Warm light and the scent of cooking', 'ضوءًا دافئًا ورائحة طبخ'),
      o('voices', 'Friends already laughing inside', 'أصدقاء يضحكون في الداخل'), o('view', 'The whole horizon waiting for you', 'الأفق كله في انتظارك')] },
    p_calm: { type: 'pair', en: 'Which feels more like home?', ar: 'أيهما أقرب إلى بيتك؟', opts: [
      { v: 'still', en: 'Still and hushed', ar: 'ساكن وهادئ', bg: 'linear-gradient(160deg,#E9E1D3,#9C8D74)' }, { v: 'lively', en: 'Alive and animated', ar: 'نابض بالحياة', bg: 'linear-gradient(160deg,#C57B57,#3B1D14)' }] },
    p_era: { type: 'pair', en: 'And which language speaks to you?', ar: 'وأي لغة تخاطبك؟', opts: [
      { v: 'heritage', en: 'Rooted in heritage', ar: 'متجذّرة في التراث', bg: 'linear-gradient(160deg,#B08D57,#4A3322)' }, { v: 'modern', en: 'Clean and contemporary', ar: 'نظيفة ومعاصرة', bg: 'linear-gradient(160deg,#D8DADC,#3A3F45)' }] },
    p_rich: { type: 'pair', en: 'How rich should a room feel?', ar: 'كم يكون الغنى في الغرفة؟', opts: [
      { v: 'layered', en: 'Layered and collected', ar: 'طبقات ومقتنيات', bg: 'linear-gradient(160deg,#9A4B55,#3A1E24)' }, { v: 'pure', en: 'Pure and restrained', ar: 'نقية ومتحفظة', bg: 'linear-gradient(160deg,#FAFAF8,#A9A59B)' }] },
    ptype: { type: 'single', en: 'What are we creating?', ar: 'ماذا سنصنع معًا؟', opts: [
      o('villa', 'Private residence / villa', 'مسكن خاص / فيلا'), o('penthouse', 'Penthouse / apartment', 'بنتهاوس / شقة'), o('renovation', 'Renovation of a cherished home', 'تجديد بيت عزيز'),
      o('hospitality', 'Boutique / private hospitality', 'ضيافة خاصة / بوتيك'), o('other', 'Something else', 'شيء آخر')] },
    location: { type: 'line', optional: true, en: 'Where is it (city / area)?', ar: 'أين يقع (المدينة / المنطقة)؟' },
    area: { type: 'line', optional: true, en: 'Approximate area (m²)', ar: 'المساحة التقريبية (م²)' },
    stage: { type: 'single', en: 'Where does the project stand today?', ar: 'أين يقف المشروع اليوم؟', opts: [
      o('land', 'Land only', 'أرض فقط'), o('shell', 'Shell / structure built', 'هيكل منفّذ'), o('existing', 'Existing finished property', 'عقار قائم'), o('undecided', 'Not yet decided', 'لم يُحسم بعد')] },
    disciplines: { type: 'multi', en: 'Which disciplines do you need?', ar: 'ما التخصصات التي تحتاجها؟', opts: [
      o('architecture', 'Architecture', 'العمارة'), o('interiors', 'Interior design', 'التصميم الداخلي'), o('landscape', 'Landscape & exterior', 'التنسيق الخارجي'),
      o('furniture', 'Bespoke furniture', 'أثاث مخصص'), o('lighting', 'Lighting & art', 'الإضاءة والفن'), o('turnkey', 'Complete turnkey delivery', 'تسليم متكامل بمفتاح')] },
    timeline: { type: 'single', en: 'What is your timeline?', ar: 'ما إطارك الزمني؟', opts: [
      o('asap', 'As soon as possible (≈ 3 months)', 'في أسرع وقت (نحو 3 أشهر)'), o('year', 'Within the year', 'خلال العام'), o('flexible', 'Flexible — quality sets the pace', 'مرن — الجودة تحدد الإيقاع'), o('exploring', 'Still exploring', 'ما زلت أستكشف')] },
    budget: { type: 'single', en: 'How do you approach investment?', ar: 'كيف تنظر إلى الاستثمار في المشروع؟', opts: [
      o('fixed', 'Defined and firm', 'محدد وثابت'), o('guided', 'A guided range, some flexibility', 'نطاق استرشادي مع مرونة'), o('quality', 'Quality-led and flexible', 'تقوده الجودة ومرن'), o('discuss', 'I prefer to discuss this in person', 'أفضّل مناقشته وجهًا لوجه')] },
    deciders: { type: 'multi', en: 'Who takes part in the decision?', ar: 'من يشارك في القرار؟', opts: [
      o('me', 'Only me', 'أنا فقط'), o('partner', 'My partner', 'شريك/ة حياتي'), o('family', 'Family members', 'أفراد العائلة'), o('advisor', 'A trusted advisor', 'مستشار موثوق'), o('investors', 'Business partners / investors', 'شركاء أعمال / مستثمرون')] },
    involve: { type: 'scale', en: 'How involved do you wish to be?', ar: 'ما مقدار مشاركتك المرغوبة؟', left: { en: 'Delegate with trust', ar: 'أفوّض بثقة' }, right: { en: 'Co-create every detail', ar: 'أشارك في كل تفصيل' } },
    comm: { type: 'single', en: 'How would you like us to communicate?', ar: 'كيف تفضّل أن نتواصل؟', opts: [
      o('principal', 'One senior principal, direct line', 'مسؤول أول واحد بخط مباشر'), o('weekly', 'A concise weekly summary', 'ملخص أسبوعي موجز'), o('decisions', 'Only when a decision is needed', 'فقط عند الحاجة لقرار'), o('team', 'Meetings with the wider team', 'اجتماعات مع الفريق الأوسع')] },
    fears: { type: 'multi', max: 3, en: 'What concerns you most? (up to three)', ar: 'ما أكثر ما يقلقك؟ (حتى ثلاثة)', opts: [
      o('budget', 'Budget overruns', 'تجاوز الميزانية'), o('delay', 'Delays', 'التأخير'), o('quality', 'Compromised quality', 'التنازل عن الجودة'), o('privacy', 'Loss of privacy', 'فقدان الخصوصية'),
      o('communication', 'Miscommunication', 'سوء التواصل'), o('notme', 'A result that is not “me”', 'نتيجة لا تشبهني'), o('contractor', 'Contractor reliability', 'الاعتماد على المقاولين')] },
    success: { type: 'text', optional: true, en: 'What would make this project extraordinary for you?', ar: 'ما الذي يجعل هذا المشروع استثنائيًّا بالنسبة لك؟' },
    failure: { type: 'text', optional: true, en: 'And what would make it a disappointment?', ar: 'وما الذي يجعله مخيّبًا للآمال؟' }
  };

  var SCREENS = [
    { ch: 1, title: { en: 'How you are wired', ar: 'كيف تُشكَّل' }, qs: ['recharge', 'words'] },
    { ch: 1, title: { en: 'How you perceive', ar: 'كيف ترى العالم' }, qs: ['entry', 'decide'] },
    { ch: 1, title: { en: 'Your inner atmosphere', ar: 'أجواؤك الداخلية' }, qs: ['mood', 'rhythm'] },
    { ch: 2, title: { en: "Your nature · I", ar: "طبيعتك · ١" }, note: { en: 'The statements below are adapted from established models in personality and environmental psychology (Big Five, privacy regulation, attention restoration, sensory sensitivity). They are a design-brief tool, not a clinical test. There are no right answers. Answer by instinct.', ar: 'العبارات التالية مأخوذة بتصرّف من نماذج راسخة في علم نفس الشخصية وعلم النفس البيئي (العوامل الخمسة، تنظيم الخصوصية، استعادة الانتباه، الحساسية الحسية). هي أداة لإعداد برنامج التصميم وليست اختبارًا سريريًا. لا توجد إجابات صحيحة، أجب بما تشعر به أولًا.' }, qs: ['l_o1', 'l_e2', 'l_c1', 'l_a2', 'l_n1'] },
    { ch: 2, title: { en: "Your nature · II", ar: "طبيعتك · ٢" }, qs: ['l_o2', 'l_e1', 'l_c2', 'l_a1', 'l_n2'] },
    { ch: 2, title: { en: "Privacy and company", ar: "الخصوصية والصحبة" }, qs: ['l_p1', 'l_p2', 'l_p3', 'l_p4', 'l_pa1'] },
    { ch: 2, title: { en: "Senses and restoration", ar: "الحواس والاستشفاء" }, qs: ['l_s1', 'l_s2', 'l_s3', 'l_r1', 'l_r2', 'l_r3'] },
    { ch: 3, title: { en: 'Who lives here', ar: 'من يسكن هنا' }, qs: ['household', 'work'] },
    { ch: 3, title: { en: 'Hospitality and privacy', ar: 'الضيافة والخصوصية' }, qs: ['hosting', 'privacy', 'zones'] },
    { ch: 3, title: { en: 'Rituals', ar: 'الطقوس' }, qs: ['rituals', 'tuesday'] },
    { ch: 4, title: { en: 'Atmospheres', ar: 'الأجواء' }, qs: ['atmos', 'atmos_never'] },
    { ch: 4, title: { en: 'Material and light', ar: 'الخامة والضوء' }, qs: ['materials', 'light'] },
    { ch: 4, title: { en: 'Design language', ar: 'اللغة التصميمية' }, qs: ['era', 'ornament'] },
    { ch: 4, title: { en: 'This or that', ar: 'هذا أم ذاك' }, qs: ['p_calm', 'p_era', 'p_rich'] },
    { ch: 4, title: { en: 'Memory and instinct', ar: 'الذاكرة والحدس' }, qs: ['place', 'childhood', 'never'] },
    { ch: 5, title: { en: 'The project', ar: 'المشروع' }, qs: ['ptype', 'location', 'area', 'stage'] },
    { ch: 5, title: { en: 'Scope and timing', ar: 'النطاق والتوقيت' }, qs: ['disciplines', 'timeline', 'budget'] },
    { ch: 5, title: { en: 'How we work together', ar: 'كيف نعمل معًا' }, qs: ['deciders', 'involve', 'comm'] },
    { ch: 5, title: { en: 'Expectations', ar: 'التوقعات' }, qs: ['fears', 'success', 'failure'] },
    { ch: 6, title: { en: 'Our first meeting', ar: 'لقاؤنا الأول' }, contact: true, qs: [] }
  ];

  var SCREENS_X = [
    { title: { en: 'First impressions', ar: 'انطباعات أولى' }, qs: ['scene', 'words'] },
    { title: { en: 'A quick self-portrait', ar: 'بورتريه سريع لك' }, note: { en: 'Quick, instinctive answers. Adapted from established personality and environmental-psychology models; not a clinical test.', ar: 'إجابات سريعة وعفوية، مستوحاة من نماذج معروفة في علم نفس الشخصية والبيئة، وليست اختبارًا سريريًا.' }, qs: ['l_o1', 'l_c1', 'l_e1', 'l_a1'] },
    { title: { en: 'A little more about you', ar: 'المزيد عنك' }, qs: ['l_n1', 'l_p1', 'l_s3', 'l_r1'] },
    { title: { en: 'The atmospheres you love', ar: 'الأجواء التي تحبها' }, qs: ['atmos'] },
    { title: { en: 'This or that', ar: 'هذا أم ذاك' }, qs: ['light', 'p_calm', 'p_era', 'p_rich'] },
    { title: { en: 'Life at home', ar: 'الحياة في البيت' }, qs: ['hosting', 'privacy'] },
    { title: { en: 'The project', ar: 'المشروع' }, qs: ['ptype', 'timeline', 'budget'] },
    { title: { en: 'What matters most', ar: 'ما يهمك أكثر' }, qs: ['fears', 'success'] },
    { title: { en: 'Our first meeting', ar: 'لقاؤنا الأول' }, contact: true, qs: [] }
  ];
  var CHAPTERS = { 1: { en: 'Character', ar: 'الشخصية' }, 2: { en: 'Inner profile', ar: 'البروفايل النفسي' }, 3: { en: 'Life', ar: 'نمط الحياة' }, 4: { en: 'Taste', ar: 'الذوق' }, 5: { en: 'Project', ar: 'المشروع' }, 6: { en: 'Meeting', ar: 'اللقاء' } };

  function pick(l, o2) { return o2 ? (o2[l] || o2.en) : ''; }
  function scale01(v) { v = +v; return v ? Math.round((v - 1) / 6 * 100) : null; }
  function avg(a) { a = a.filter(function (x) { return x !== null && x !== undefined; }); return a.length ? Math.round(a.reduce(function (s, x) { return s + x; }, 0) / a.length) : 50; }
  function arr(x) { return Array.isArray(x) ? x : (x ? [x] : []); }


  var PSY_DIMS = { O: ['Openness', 'الانفتاح على الجديد'], C: ['Conscientiousness', 'الدقة والانضباط'], E: ['Sociability', 'الميل الاجتماعي'], A: ['Warmth & trust', 'الدفء والثقة'], S: ['Emotional steadiness', 'الثبات الانفعالي'],
    SOL: ['Need for solitude', 'الحاجة إلى الخلوة'], RES: ['Reserve', 'التحفظ'], INT: ['Intimate circle', 'الدائرة الحميمة'], ANO: ['Anonymity', 'الاحتجاب'], ATT: ['Attachment to home', 'التعلق بالبيت'], SEN: ['Sensory sensitivity', 'الحساسية الحسية'], RST: ['Restoration through place', 'الاستشفاء بالمكان'] };
  function psyScores(a) {
    var acc = {}, out = {};
    Object.keys(Q).forEach(function (id) {
      var q = Q[id]; if (!q.likert) return; var v = +a[id]; if (!v) return;
      if (q.rev) v = 8 - v; (acc[q.dim] = acc[q.dim] || []).push(v);
    });
    Object.keys(acc).forEach(function (k) { out[k] = Math.round((acc[k].reduce(function (s, x) { return s + x; }, 0) / acc[k].length - 1) / 6 * 100); });
    return out;
  }

  function compute(a) {
    a = a || {};
    var rechargeSerene = { silence: 90, circle: 70, nature: 78, social: 25 }[a.recharge];
    var nz = function (x) { return x === undefined ? null : x; };
    var sceneSerene = { silence: 90, glow: 62, voices: 20, view: 58 }[a.scene], scenePriv = { silence: 88, glow: 60, voices: 18, view: 52 }[a.scene];
    var pairCalm = { still: 88, lively: 18 }[a.p_calm], pairEra = { heritage: 22, modern: 80 }[a.p_era], pairRich = { layered: 22, pure: 80 }[a.p_rich];
    var hostingPriv = { rare: 92, family: 72, monthly: 42, grand: 18 }[a.hosting];
    var psy = psyScores(a);
    var d = {
      serene: avg([a.mood ? 100 - scale01(a.mood) : null, rechargeSerene === undefined ? null : rechargeSerene, nz(sceneSerene), nz(pairCalm), psy.SEN !== undefined ? psy.SEN : null]),
      priv: avg([scale01(a.privacy), hostingPriv === undefined ? null : hostingPriv, nz(scenePriv), psy.SOL !== undefined ? psy.SOL : null, psy.RES !== undefined ? psy.RES : null, psy.ANO !== undefined ? psy.ANO : null]),
      cont: avg([scale01(a.era), nz(pairEra)]),
      pure: avg([scale01(a.ornament), nz(pairRich)]),
      co: avg([scale01(a.involve)])
    };
    var sc = {
      sanctuary: (d.priv + d.serene) / 2, host: 100 - d.priv, curator: (d.pure + d.serene) / 2,
      modernist: (d.cont + (100 - d.serene)) / 2, heritage: ((100 - d.cont) + (100 - d.pure)) / 2
    };
    var best = 'visionary', bv = 60;
    Object.keys(sc).forEach(function (k) { if (sc[k] > bv) { bv = sc[k]; best = k; } });
    return { dims: d, psy: psy, archetype: best, atmos: arr(a.atmos), avoid: arr(a.atmos_never)[0] || null, materials: arr(a.materials), light: a.light || null };
  }

  var ARCH = {
    sanctuary: { en: 'The Sanctuary Seeker', ar: 'باحث السكينة', d_en: 'You measure a home by how completely it lets the world fall away. Privacy, stillness and deliberate calm come before spectacle.', d_ar: 'تقيس البيت بقدر ما ينسيك العالم. الخصوصية والسكون والهدوء المقصود أهم عندك من الاستعراض.' },
    host: { en: 'The Gracious Host', ar: 'المضيف الكريم', d_en: 'Your home is a stage for the people you love. Flow, generosity of space and effortless hospitality define your brief.', d_ar: 'بيتك مسرح لمن تحب. سلاسة الحركة وسخاء المساحات وضيافة بلا تكلّف هي جوهر رؤيتك.' },
    curator: { en: 'The Quiet Curator', ar: 'المُنتقي الهادئ', d_en: 'You value restraint, edit ruthlessly, and let a few exceptional things speak. Calm, pure, deeply considered.', d_ar: 'تقدّر التحفظ وتنتقي بصرامة وتترك القليل الاستثنائي يتكلم. هدوء ونقاء وعناية عميقة.' },
    modernist: { en: 'The Bold Modernist', ar: 'الحداثي الجريء', d_en: 'You want architecture with presence — confident geometry, contrast and a home that makes a statement.', d_ar: 'تريد عمارة ذات حضور: هندسة واثقة وتباينًا وبيتًا يترك أثرًا.' },
    heritage: { en: 'The Heritage Keeper', ar: 'حارس الأصالة', d_en: 'You are drawn to depth, craft and memory. Richness, layers and a sense of belonging guide your taste.', d_ar: 'تنجذب إلى العمق والحرفة والذاكرة. الثراء والطبقات والإحساس بالانتماء توجّه ذوقك.' },
    visionary: { en: 'The Considered Visionary', ar: 'صاحب الرؤية المتأنية', d_en: 'Your taste resists a single label. You combine contrasts with intent — which is exactly why a personal conversation matters.', d_ar: 'ذوقك يأبى تصنيفًا واحدًا. تجمع المتناقضات بقصد، ولهذا يهم الحوار الشخصي معك.' }
  };

  var SPECTRA = [
    { k: 'serene', l: { en: 'Dramatic', ar: 'درامي' }, r: { en: 'Serene', ar: 'هادئ' } },
    { k: 'priv', l: { en: 'Open', ar: 'منفتح' }, r: { en: 'Private', ar: 'خاص' } },
    { k: 'cont', l: { en: 'Heritage', ar: 'تراثي' }, r: { en: 'Contemporary', ar: 'معاصر' } },
    { k: 'pure', l: { en: 'Layered', ar: 'غني الطبقات' }, r: { en: 'Pure', ar: 'نقي' } },
    { k: 'co', l: { en: 'Delegating', ar: 'مفوِّض' }, r: { en: 'Co-creating', ar: 'مشارك' } }
  ];

  function label(qid, val, lang) {
    var q = Q[qid]; if (!q || val === undefined || val === null || val === '') return '';
    var one = function (v) {
      if (q.type === 'swatch') { var at = ATMOS.filter(function (x) { return x.v === v; })[0]; return at ? pick(lang, at) : v; }
      if (q.type === 'scale') return v + '/7';
      var op = (q.opts || []).filter(function (x) { return x.v === v; })[0]; return op ? pick(lang, op) : v;
    };
    return Array.isArray(val) ? val.map(one).join(' · ') : (q.type === 'text' || q.type === 'line' ? String(val) : one(val));
  }

  var FEAR_TALK = {
    budget: { en: 'Show the cost-control method: staged budgets, variation approval before any change.', ar: 'اعرض أسلوب ضبط التكلفة: ميزانيات مرحلية واعتماد أي تغيير قبل تنفيذه.' },
    delay: { en: 'Present a milestone schedule with the dependencies that could move it.', ar: 'اعرض جدولًا بالمراحل مع العوامل التي قد تؤخره.' },
    quality: { en: 'Explain site supervision and the quality-approval gates before handover.', ar: 'اشرح الإشراف الموقعي ونقاط اعتماد الجودة قبل التسليم.' },
    privacy: { en: 'Lead with confidentiality: single contact, restricted site photography, NDA.', ar: 'ابدأ بالسرية: جهة اتصال واحدة وتقييد التصوير ومعاهدة عدم إفصاح.' },
    communication: { en: 'Agree one communication channel and a fixed weekly summary rhythm.', ar: 'اتفقوا على قناة تواصل واحدة وإيقاع ملخص أسبوعي ثابت.' },
    notme: { en: 'Validate the mood board with the client before any drawing is developed.', ar: 'اعتمد لوحة الإلهام مع العميل قبل تطوير أي رسم.' },
    contractor: { en: 'Clarify who selects and manages contractors and how performance is guaranteed.', ar: 'وضّح من يختار المقاولين ويديرهم وكيف يُضمن أداؤهم.' }
  };


  var TL = {
    O_hi: ['You are drawn to the unfamiliar. You see beauty where others see the ordinary, and you would rather a home surprise you than repeat itself.', 'تنجذب إلى غير المألوف. ترى الجمال حيث يرى غيرك العادي، وتفضّل بيتًا يفاجئك على بيتٍ يكرّر نفسه.'],
    O_lo: ['You trust what has proven itself. Timeless things, made well, matter more to you than the novelty of the moment.', 'تثق بما أثبت جدارته. الأشياء الخالدة المتقنة أهم عندك من جِدّة اللحظة.'],
    C_hi: ['You think in details and finish what you begin. You notice the junction that is slightly off, and you feel it when it is finally right.', 'تفكّر بالتفاصيل وتُنهي ما تبدأ. تلاحظ الوصلة التي تنحرف قليلًا، وتشعر بالارتياح حين تُضبط أخيرًا.'],
    C_lo: ['You live by feel, not by checklist. You want a home that stays easy and forgiving of your rhythm.', 'تعيش بالإحساس لا بقوائم المهام. تريد بيتًا يبقى سهلًا ومتسامحًا مع إيقاعك.'],
    E_hi: ['People give you energy. A home, for you, fills easily and gracefully with the people you love.', 'الناس يمنحونك الطاقة. البيت عندك يمتلئ بسهولة ورقيّ بمن تحب.'],
    E_lo: ['You recharge in quiet and in a small circle. Your home is where you come back to yourself.', 'تستعيد طاقتك في الهدوء وبين دائرة صغيرة. بيتك هو المكان الذي تعود فيه إلى نفسك.'],
    A_hi: ['You are warm and trusting, and you take quiet pleasure in making others comfortable.', 'أنت دافئ وتثق بالناس، وتجد متعة هادئة في أن تجعل من حولك مرتاحين.'],
    A_lo: ['You have a discerning eye and high standards. You do not settle for good enough.', 'لديك عين ناقدة ومعايير عالية. لا تقبل بما هو جيد بما يكفي.'],
    S_hi: ['You stay steady under pressure, and people lean on your calm.', 'تبقى ثابتًا تحت الضغط، ويستند الآخرون إلى هدوئك.'],
    S_lo: ['You feel the weight of things deeply, so a home that cushions you from the world matters a great deal.', 'تشعر بثقل الأمور بعمق، لذلك يعني لك البيت الذي يحميك من العالم الكثير.'],
    SOL_hi: ['You need real solitude: a door that closes and a space that asks nothing of you.', 'تحتاج إلى خلوة حقيقية: باب يُغلق ومساحة لا تطلب منك شيئًا.'],
    SEN_hi: ['You perceive a room with all your senses. Light, sound and scent shape your mood, so they have to be exactly right.', 'تدرك الغرفة بكل حواسك. الضوء والصوت والرائحة تصنع مزاجك، لذا لا بد أن تكون مضبوطة تمامًا.'],
    RST_hi: ['Greenery, water and a sense of retreat restore you.', 'الخضرة والماء والإحساس بالملاذ يعيدون إليك توازنك.'],
    ATT_hi: ['Home is where you feel most completely yourself.', 'البيت هو المكان الذي تشعر فيه بأنك أنت تمامًا.']
  };
  function letter(rec, lang, first) {
    var a = rec.answers || {}, p = rec.profile && rec.profile.dims ? rec.profile : compute(a), ar = lang === 'ar', out = [];
    var nm = String(first || '').trim();
    out.push(ar ? (nm ? 'عزيزي ' + nm + '،' : 'عزيزي ضيفنا،') : (nm ? 'Dear ' + nm + ',' : 'Dear guest,'));
    var sc = a.scene ? label('scene', a.scene, lang) : '';
    if (sc) out.push(ar ? 'أخبرتنا أنك حين تفتح بابك مساء الجمعة تتمنى أن تجد «' + sc + '». أمنية دقيقة ونادرة، ومنها سنبدأ.' : 'You told us that, opening your door on a Friday evening, you hope to find “' + String(sc).toLowerCase() + '”. It is a precise and rare wish, and it is where we will begin.');
    var pt = portrait({ answers: a, profile: p }, lang);
    if (pt.words) out.push(pt.words);
    var at = (Array.isArray(a.atmos) ? a.atmos : (a.atmos ? [a.atmos] : [])).map(function (v) { var x = ATMOS.filter(function (y) { return y.v === v; })[0]; return x ? pick(lang, x) : ''; }).filter(Boolean).slice(0, 2);
    var lg = a.light ? label('light', a.light, lang) : '';
    if (at.length) out.push(ar ? 'تعود عينك إلى ' + at.join(' و') + (lg ? '، في ضوء «' + lg + '»' : '') + '. وبين أيدينا يصير هذا خامات ونِسبًا وطريقة يدخل بها النهار إلى بيتك.' : 'Your eye keeps returning to ' + at.join(' and ') + (lg ? ', held in “' + String(lg).toLowerCase() + '” light' : '') + '. In our hands that becomes materials, proportions and a way of letting the day into your home.');
    var A = ARCH[p.archetype];
    if (A) out.push((ar ? 'نقرأك: ' + pick(lang, A) + '. ' : 'We read you as ' + pick(lang, A) + '. ') + (pt.lines[0] || ''));
    out.push(ar ? 'لا شيء هنا حكمٌ عليك. إنها الجملة الأولى في حديث يشرّفنا أن نكمله وجهًا لوجه، بالإيقاع الذي يناسبك.' : 'Nothing here is a verdict. It is the first sentence of a conversation we would be honoured to continue in person, at a pace that is yours.');
    return out;
  }
  /* Design pack for external AI tools (images / 3D). English, privacy-safe: no name or contact details. */
  function aiPack(rec) {
    var a = rec.answers || {}, p = rec.profile && rec.profile.dims ? rec.profile : compute(a), b = brief({ answers: a, profile: p }, 'en'), pt = portrait({ answers: a, profile: p }, 'en'), d = p.dims, ps = p.psy || {};
    var A = ARCH[p.archetype], has = function (k, t) { return ps[k] !== undefined && ps[k] >= (t || 65); };
    var atm = b.atmos || [];
    var pal = atm.map(function (x) { return x.en + ' (' + x.pal.join(' ') + ')'; }).join('; ');
    var allHex = []; atm.forEach(function (x) { x.pal.forEach(function (c) { if (allHex.indexOf(c) < 0) allHex.push(c); }); });
    var mats = (Array.isArray(a.materials) ? a.materials : (a.materials ? [a.materials] : [])).map(function (v) { return label('materials', v, 'en'); }).filter(Boolean);
    var LIGHT = { diffused: ['soft diffused daylight, glare-free, gentle shadows', '5000K daylight, large soft sources'], golden: ['warm golden-hour light raking across surfaces', '2700-3000K, low sun angle'], contrast: ['dramatic directional light with deep, confident shadows', 'hard key light, high contrast ratio'], lowlit: ['low layered evening light, pools of lamp light, dark edges', '2200-2700K, multiple small warm sources'] }[a.light] || ['balanced natural light', '3500-4000K'];
    var ERA = { heritage: 'timeless, crafted, with a quiet heritage character', modern: 'contemporary and architectural, clean geometry' }[a.p_era] || '';
    var RICH = { layered: 'richly layered textures, collected objects and depth', pure: 'restrained and minimal: few exceptional pieces, generous empty space' }[a.p_rich] || '';
    var CALM = { still: 'deeply calm and hushed', lively: 'lively, animated and warm' }[a.p_calm] || '';
    var SCENE = { silence: 'a home that is utterly still', glow: 'warm light and the scent of cooking', voices: 'friends already laughing inside', view: 'a wide horizon waiting at the door' }[a.scene] || '';
    var words = (Array.isArray(a.words) ? a.words : []).map(function (x) { return label('words', x, 'en'); }).filter(Boolean).map(function (x) { return String(x).toLowerCase(); });
    var needs = pt.needs.slice(0); if (has('SOL')) needs.push('a true retreat room with a solid door'); if (has('RST')) needs.push('views of greenery or water from the main rooms');
    var feel = [CALM, ERA, RICH].filter(Boolean).join('; ');
    var style = 'Interior of a private luxury residence. Mood: ' + (atm.length ? atm.map(function (x) { return x.mood.join(', '); }).join('; ') : 'serene, refined') + '. Palette: ' + (pal || 'warm neutrals') + '. ' + (mats.length ? 'Materials: ' + mats.join(', ') + '. ' : '') + 'Lighting: ' + LIGHT[0] + '. ' + (feel ? 'Character: ' + feel + '. ' : '') + 'Architectural photography, natural textures, true-to-life proportions, no people.';
    var avoid = [b.avoid ? b.avoid.en : '', b.never || ''].filter(Boolean).join('; ');
    var neg = 'clutter, cartoon, oversaturated colours, cheap plastic, stock-photo staging, text, watermarks, distorted perspective' + (avoid ? ', ' + avoid : '');
    var rooms = [
      ['Living and reception', 'A generous living room where the guest arrives. ' + (has('E') || a.hosting === 'monthly' || a.hosting === 'grand' ? 'Seating arranged for gathering, with an easy service route. ' : 'An intimate seating group for few people. ') + (SCENE ? 'Feeling on arrival: ' + SCENE + '.' : '')],
      ['Retreat bedroom', 'A bedroom as sanctuary: ' + (has('SEN') ? 'acoustically soft surfaces, glare-free dimmable lighting, ' : '') + 'layered natural textiles, a quiet reading corner' + (has('RST') ? ', a window framing greenery or water' : '') + '.'],
      ['Entry threshold', 'The entry sequence as a calm threshold between public and private life' + (d.priv >= 65 ? ': screened, indirect, a moment to leave the world outside' : ': open and welcoming') + '.'],
      ['Bath and spa', 'A bathroom as a private spa: stone and warm light, deliberate stillness, a single sculptural element.']
    ];
    var prompts = rooms.map(function (r) { return { title: r[0], text: r[1] + ' ' + style + ' Wide-angle 24mm, eye level, soft depth of field.', negative: neg }; });
    prompts.unshift({ title: 'Mood board (single image)', text: 'A refined interior design mood board as a flat-lay collage: fabric and material swatches (' + (mats.join(', ') || 'natural stone, wood, linen') + '), paint chips in ' + (allHex.join(' ') || 'warm neutrals') + ', a few sculptural objects, soft shadows on a neutral surface. Feeling: ' + (words.join(', ') || 'composed, warm') + '. ' + style, negative: neg });
    var brief3d = ['SCENE: one residence, interior views, human scale (ceiling 3.0 m, openings 2.2 m).', 'PROGRAM: ' + (needs.length ? needs.join('; ') : 'living, dining, kitchen, master bedroom, bath') + '.', 'MATERIALS (PBR): ' + (mats.join(', ') || 'natural stone, oak, linen') + '; keep roughness high, avoid glossy plastics.', 'PALETTE: ' + (allHex.join(', ') || 'warm neutrals') + '.', 'LIGHTING: ' + LIGHT[0] + ' (' + LIGHT[1] + '); add soft ambient occlusion and contact shadows.', 'CAMERA: eye level 1.4 m, 24-28mm, slight vertical correction.', 'AVOID: ' + (avoid || 'clutter and overly saturated colours') + '.'];
    var sys = 'You are a senior interior architect and visual director. Using ONLY the client profile below, propose a coherent design language, then write one image-generation prompt per room and a 3D scene specification. Keep every prompt concrete (materials, colours as hex, light, camera). Do not invent personal details. Respect the "avoid" list strictly.';
    var master = [
      'ROLE',
      'You are the creative director of a leading international architecture and interiors practice, working in the spirit of rigour, restraint and material honesty associated with the best studios in the world. You are preparing a client-ready MOOD BOARD for a private residence. You design from the client\'s character, not from trends.',
      '',
      'CLIENT PROFILE (the only source of truth; do not invent personal details)',
      '- Character: ' + (A ? A.en + '. ' + String(A.d_en).replace(/[.\s]+$/, '') : 'a private, discerning client') + '.',
      (words.length ? '- Those closest describe them as: ' + words.join(', ') + '.' : null),
      (SCENE ? '- The feeling they want on arrival: ' + SCENE + '.' : null),
      (feel ? '- Character of the home: ' + feel + '.' : null),
      (pal ? '- Atmospheres they are drawn to (colour as hex): ' + pal + '.' : null),
      (mats.length ? '- Materials they respond to: ' + mats.join(', ') + '.' : null),
      '- Light: ' + LIGHT[0] + ' (' + LIGHT[1] + ').',
      (needs.length ? '- The home must provide: ' + needs.map(function (x) { return String(x).replace(/[.\s]+$/, ''); }).join('; ') + '.' : null),
      (avoid ? '- Strictly avoid: ' + avoid + '.' : null),
      '',
      'METHOD (follow in order, and show each step briefly before the visuals)',
      '1. CONCEPT: one sentence, in plain language, naming the idea of the home (for example "a quiet house organised around light"). Everything else must serve this sentence.',
      '2. PALETTE: a disciplined palette of 5 to 7 colours maximum, as hex, with roles: dominant (60%), secondary (30%), accent (10%), plus one deep neutral. Explain in one line why this palette fits the client.',
      '3. MATERIAL HIERARCHY: name 4 to 6 materials in order of presence (primary surfaces, secondary, detail, texture), each with its finish (honed, brushed, oiled, waxed, raw) and where it is used.',
      '4. LIGHT: describe how daylight enters and how evening light is layered (sources, colour temperature, shadows). Light is a material.',
      '5. SPACE AND PROPORTION: three sentences on volumes, thresholds, views, and the relationship between inside and outside.',
      '6. OBJECTS: furniture and objects described by type, material and character (not by brand): a few exceptional pieces, never a catalogue.',
      '7. COMPOSITION: assemble the board (below).',
      '8. CRITIQUE: before finishing, check the board against the checklist and correct it.',
      '',
      'BOARD COMPOSITION (numbered tiles, so every image can be referred to; calm 12-column grid with strong alignment)',
      '- T1 Hero image (about 40% of the board): the main space at eye level, ' + LIGHT[0] + '.',
      '- T2 Material strip: 5 to 6 true-to-scale sample swatches with matching macro textures (name and finish).',
      '- T3 Colour strip: the palette as clean chips with hex values and roles.',
      '- T4 Threshold or entry.',
      '- T5 Retreat room.',
      '- T6 Detail: a joint, a handle, a shadow line.',
      '- T7 Light study: how the sun moves across the main room (sketch or photograph).',
      '- T8 One fine line drawing (plan fragment or section) in a single stroke weight.',
      '- T9 Concept caption: the concept sentence and the client\'s three words (' + (words.join(', ') || 'composed, warm, private') + ') in an elegant serif, set small.',
      '- No people, no logos, no watermarks, no text inside the images.',
      '',
      'DELIVERABLE: AN EDITABLE POWERPOINT (.pptx) WITH TWO SLIDES (the designer must be able to edit everything)',
      'SLIDE 1, THE MOOD BOARD (16:9, 13.333 x 7.5 in): the one finished board.',
      '- Every tile is its own separate picture object placed on the grid (never flatten the board into a single image). Keep outer margins of 0.5 in and gutters of 0.15 in.',
      '- Each tile carries a small number tag (T1 to T9) and a one-line caption under or beside it: the name of what it shows, in English, with the Arabic below it in a smaller size (right-to-left).',
      '- Typography: an elegant serif for the title and concept line, a clean sans-serif for captions (10 pt minimum). Use the palette colours for the background, rules and text. Nothing decorative that is not in the palette.',
      'SLIDE 2, THE RATIONALE TABLE: a native, editable table with one row per tile and these columns:',
      '  1) No. (T1 to T9)  2) Image (small thumbnail)  3) What it shows (description, one sentence)  4) Why it was chosen (one to two sentences that cite a specific trait or answer of this client; never generic)  5) Material or colour reference (names and hex).',
      '- Write every cell in English with the Arabic translation on the line below. Keep rows even and aligned. The "Why" text must connect the image to the client\'s character, the feeling they want on arrival, their light, or what the home must provide.',
      '- At the bottom of slide 2, add the concept sentence and the final palette (hex chips with roles).',
      '',
      'HOW TO PRODUCE THE FILE',
      '- If you can run code or create files, generate the .pptx yourself (for example with python-pptx) with native shapes, pictures, text boxes and a real table, and give it as a downloadable file. Place generated images as separate pictures.',
      '- If you cannot create files, output: (a) a SLIDE SPEC for both slides listing every object with its type, position and size (x, y, width, height in inches), text content in English and Arabic, font and colour; (b) one precise image-generation prompt for each of T1 to T8; and (c) a complete, ready-to-run python-pptx script that builds the same two slides from image files named T1.png to T8.png, so the designer can run it after generating the images.',
      '',
      'QUALITY BAR (what separates a professional board from a generic one)',
      '- Restraint: fewer, better things. Generous empty space. No clutter and no decorative filler.',
      '- Coherence: one colour temperature across all images, one era of detailing, one material logic. Nothing contradicts the concept sentence.',
      '- Material honesty: surfaces look real (grain, veining, weave, patina), never plastic or over-rendered.',
      '- Light first: every image is lit with intention and true shadows; no flat lighting.',
      '- Proportion and craft: believable human scale, clean junctions, considered details.',
      '- Photographic realism: natural depth of field, subtle grain, no HDR glow, no fantasy architecture.',
      '- No people, no visible brands, no text inside images except the captions on the board.',
      '',
      'AVOID: ' + neg + '.',
      '',
      'FINAL CHECK (do this before delivering)',
      '- Does every tile serve the concept sentence? Is there one colour temperature and one material logic across all images?',
      '- Does every "Why" cite something specific about this client? Remove any line that could apply to anyone.',
      '- Are all objects separate and editable, with the table as a real table (not an image)?',
      '- Finish with a short note listing which parts depend on the tool you used, so the designer can refine them.'
    ].filter(function (x) { return x !== null && x !== undefined; }).join('\n');
    var intro = '# Design pack for AI tools\n\nPrivacy: this pack contains no name or contact details. Paste it into any image or 3D tool. ORCA does not generate images itself; these are prepared inputs.\n\n';
    var md = intro + '## 0. Master prompt (paste this alone into any AI)\n' + master + '\n\n## 1. Client in one line\n' + (A ? A.en + ': ' + A.d_en : '') + '\n\n## 2. Feeling\n' + (words.length ? 'Described by those closest as: ' + words.join(', ') + '.\n' : '') + (SCENE ? 'Ideal arrival: ' + SCENE + '.\n' : '') + (feel ? 'Character: ' + feel + '.\n' : '') + '\n## 3. Palette and materials\n' + (pal ? '- Atmospheres: ' + pal + '\n' : '') + (mats.length ? '- Materials: ' + mats.join(', ') + '\n' : '') + '- Light: ' + LIGHT[0] + ' (' + LIGHT[1] + ')\n' + (avoid ? '- Avoid: ' + avoid + '\n' : '') + '\n## 4. What the home must do\n' + needs.map(function (x) { return '- ' + x; }).join('\n') + '\n\n## 5. Image prompts\n' + prompts.map(function (x, i) { return '### ' + (i + 1) + '. ' + x.title + '\n' + x.text + '\nNegative: ' + x.negative + '\n'; }).join('\n') + '\n## 6. 3D scene specification\n' + brief3d.map(function (x) { return '- ' + x; }).join('\n') + '\n\n## 7. System prompt for a language model\n' + sys + '\n';
    return { master: master, markdown: md, json: { master_prompt: master, archetype: A ? A.en : '', feeling: { words: words, arrival: SCENE, character: feel }, palette: atm.map(function (x) { return { name: x.en, hex: x.pal, mood: x.mood }; }), materials: mats, light: { description: LIGHT[0], setup: LIGHT[1] }, needs: needs, avoid: avoid, prompts: prompts, scene3d: brief3d, system_prompt: sys }, prompts: prompts, scene3d: brief3d, system: sys };
  }
  function portrait(rec, lang) {
    var a = rec.answers || {}, p = rec.profile && rec.profile.dims ? rec.profile : compute(a), d = p.dims, ps = p.psy || {}, ix = lang === 'ar' ? 1 : 0, c = [], needs = [];
    ['O', 'C', 'E', 'A', 'S', 'SOL', 'SEN', 'RST', 'ATT'].forEach(function (k) {
      var v = ps[k]; if (v === undefined) return;
      if (v >= 65 && TL[k + '_hi']) c.push({ dev: v - 50, t: TL[k + '_hi'][ix] });
      else if (v <= 35 && TL[k + '_lo']) c.push({ dev: 50 - v, t: TL[k + '_lo'][ix] });
    });
    c.sort(function (x, y) { return y.dev - x.dev; });
    var lines = c.slice(0, 3).map(function (x) { return x.t; });
    var N2 = function (en, ar) { needs.push(ix ? ar : en); };
    if (d.priv >= 65) N2('A true threshold between the public and the private parts of life.', 'عتبة حقيقية بين الجانب العام والجانب الخاص من الحياة.');
    if (d.serene >= 65) N2('Quiet materials and layered, indirect light.', 'خامات هادئة وإضاءة متدرجة غير مباشرة.');
    else if (d.serene <= 35) N2('Confident light and bold contrast.', 'ضوء واثق وتباين جريء.');
    if (a.hosting === 'grand' || a.hosting === 'monthly' || (ps.E !== undefined && ps.E >= 65)) N2('Generous gathering space with a graceful service route.', 'مساحة استقبال سخية بمسار خدمة أنيق.');
    if (ps.SOL !== undefined && ps.SOL >= 65) N2('A retreat room that is truly yours.', 'غرفة ملاذ هي لك وحدك.');
    if (ps.SEN !== undefined && ps.SEN >= 65) N2('Acoustic care and glare-free lighting.', 'عناية بالعزل الصوتي وإضاءة بلا وهج.');
    if (ps.RST !== undefined && ps.RST >= 65) N2('Daily views of greenery or water.', 'إطلالات يومية على الخضرة أو الماء.');
    if (d.cont <= 40) N2('Craft, memory and a sense of layered richness.', 'حرفة وذاكرة وإحساس بثراء متعدد الطبقات.');
    else if (d.cont >= 60 && d.pure >= 60) N2('Restraint: fewer things, chosen better.', 'اقتصاد في التفاصيل: أشياء أقل، مختارة بعناية.');
    var w = (Array.isArray(a.words) ? a.words : []).map(function (x) { var t = label('words', x, lang); return ix ? t : String(t).toLowerCase(); }).filter(Boolean), words = '';
    if (w.length) words = ix ? 'سيصفك أقرب الناس إليك بأنك ' + w.join(' و') + '.' : 'Those closest to you would describe you as ' + w.slice(0, -1).join(', ') + (w.length > 1 ? ' and ' : '') + w[w.length - 1] + '.';
    return { words: words, lines: lines, needs: needs.slice(0, 4) };
  }

  function brief(rec, lang) {
    var a = rec.answers || {}, p = rec.profile && rec.profile.dims ? rec.profile : compute(a), d = p.dims, L = lang || 'en';
    var T = function (en, ar) { return L === 'ar' ? ar : en; };
    var ag = [], agr = [], risk = [];
    var dec = arr(a.deciders), fears = arr(a.fears), disc = arr(a.disciplines), house = arr(a.household);
    ag.push(T('Open with listening: let the client describe the project in their own words before presenting anything.', 'ابدأ بالإصغاء: دع العميل يصف المشروع بكلماته قبل عرض أي شيء.'));
    if (rec.nda_first || d.priv >= 70) ag.push(T('Confirm confidentiality first: NDA, restricted site photography, single point of contact.', 'ابدأ بتأكيد السرية: معاهدة عدم إفصاح وتقييد التصوير وجهة اتصال واحدة.'));
    if (dec.some(function (x) { return x !== 'me'; })) ag.push(T('Ask that the other decision-makers (' + dec.filter(function (x) { return x !== 'me'; }).join(', ') + ') attend the first presentation.', 'اطلب حضور باقي أصحاب القرار (' + dec.filter(function (x) { return x !== 'me'; }).map(function (x) { return label('deciders', x, 'ar'); }).join('، ') + ') في العرض الأول.'));
    if (d.co >= 65) ag.push(T('Propose a collaborative workshop cadence — the client wants to shape details.', 'اقترح ورش عمل تشاركية — العميل يريد المشاركة في التفاصيل.'));
    else if (d.co <= 35) ag.push(T('Present two decisive, curated directions — the client prefers to delegate with trust.', 'اعرض اتجاهين منتقيين وحاسمين — العميل يفضّل التفويض بثقة.'));
    if (a.timeline === 'asap') ag.push(T('Test feasibility of the timeline before making any design promises.', 'اختبر جدوى الإطار الزمني قبل أي وعود تصميمية.'));
    if (a.hosting === 'monthly' || a.hosting === 'grand') ag.push(T('Explore guest flow, service routes and large-gathering zones.', 'استكشف حركة الضيوف ومسارات الخدمة ومناطق التجمعات الكبيرة.'));
    if (house.indexOf('children') > -1 || house.indexOf('elders') > -1) ag.push(T('Discuss safety, accessibility and separation of family zones.', 'ناقش السلامة وسهولة الوصول وفصل مناطق العائلة.'));
    if (a.work === 'daily' || a.work === 'clients') ag.push(T('Plan a dedicated work wing with acoustic separation.', 'خطّط لجناح عمل مخصص بعزل صوتي.'));
    if (a.budget === 'fixed') ag.push(T('Anchor scope to the firm budget early and show phased options.', 'اربط النطاق بالميزانية الثابتة مبكرًا واعرض خيارات مرحلية.'));
    if (a.budget === 'discuss') ag.push(T('Hold the investment conversation privately, one-to-one, in a second meeting.', 'اجعل نقاش الاستثمار خاصًّا وجهًا لوجه في اجتماع ثانٍ.'));

    var ps = p.psy || psyScores(a), has = function (k) { return ps[k] !== undefined; };
    if (has('SEN') && ps.SEN >= 70) ag.push(T('High sensory sensitivity: lead with acoustic isolation, glare-free lighting and low-odour materials; let the client test samples in person.', 'حساسية حسية عالية: ابدأ بالعزل الصوتي والإضاءة الخالية من الوهج والخامات قليلة الرائحة، ودع العميل يجرّب العينات بنفسه.'));
    if (has('C') && ps.C >= 70) ag.push(T('Detail-oriented and structured: bring drawings with schedules and clear approval points; avoid vague options.', 'دقيق ومنظّم: أحضر رسومات مع جداول ونقاط اعتماد واضحة وتجنّب الخيارات الغامضة.'));
    if (has('C') && ps.C <= 35) ag.push(T('Prefers to be guided: reduce each decision to two or three curated options.', 'يفضّل أن يُرشَد: اختزل كل قرار في خيارين أو ثلاثة منتقاة.'));
    if (has('O') && ps.O >= 70) ag.push(T('Open to bold ideas: include one deliberately unexpected proposal.', 'منفتح على الأفكار الجريئة: أدرج اقتراحًا واحدًا غير متوقع عن قصد.'));
    if (has('O') && ps.O <= 35) ag.push(T('Prefers proven solutions: reference tested materials and typologies before innovating.', 'يفضّل الحلول المجرَّبة: استند إلى خامات ونماذج مختبرة قبل الابتكار.'));
    if (has('S') && ps.S <= 35) ag.push(T('Pressure may heighten tension: give predictable communication and early notice of any change.', 'قد يزيد الضغط من توتره: وفّر تواصلًا متوقعًا وإنذارًا مبكرًا بأي تغيير.'));
    if (has('SOL') && ps.SOL >= 70) ag.push(T('High need for solitude: plan a true retreat room with a door, not an open corner.', 'حاجة عالية إلى الخلوة: خطّط لغرفة ملاذ حقيقية بباب لا ركنًا مفتوحًا.'));
    if (has('E') && ps.E >= 70 && (a.hosting === 'monthly' || a.hosting === 'grand')) ag.push(T('Socially energised host: give gathering spaces generosity and a clear service route.', 'مضيف يستمد طاقته من الناس: امنح فراغات التجمع سخاءً ومسارًا واضحًا للخدمة.'));
    if (has('RST') && ps.RST >= 70) ag.push(T('Restoration through place: protect views of greenery or water and a daily threshold to the outdoors.', 'يستشفي بالمكان: احمِ إطلالات الخضرة أو الماء وعتبة يومية إلى الخارج.'));
    fears.forEach(function (f) { if (FEAR_TALK[f]) ag.push((L === 'ar' ? 'هاجس: ' : 'Concern: ') + FEAR_TALK[f][L]); });
    agr.push(T('Scope of services' + (disc.length ? ': ' + disc.map(function (x) { return label('disciplines', x, 'en'); }).join(', ') : ''), 'نطاق الخدمات' + (disc.length ? ': ' + disc.map(function (x) { return label('disciplines', x, 'ar'); }).join('، ') : '')));
    agr.push(T('Fee structure and payment milestones', 'هيكل الأتعاب ومراحل الدفع'));
    agr.push(T('Timeline with approval milestones' + (a.timeline ? ' (' + label('timeline', a.timeline, 'en') + ')' : ''), 'جدول زمني بمراحل اعتماد' + (a.timeline ? ' (' + label('timeline', a.timeline, 'ar') + ')' : '')));
    agr.push(T('Decision protocol: who signs off, and how many revision rounds', 'بروتوكول القرار: من يعتمد، وكم جولة تعديل'));
    agr.push(T('Communication cadence' + (a.comm ? ': ' + label('comm', a.comm, 'en') : ''), 'إيقاع التواصل' + (a.comm ? ': ' + label('comm', a.comm, 'ar') : '')));
    if (rec.nda_first || d.priv >= 70) agr.push(T('Confidentiality (NDA) and publication / photography rights', 'السرية (NDA) وحقوق النشر والتصوير'));
    if (disc.indexOf('turnkey') > -1 || disc.indexOf('furniture') > -1) agr.push(T('Procurement and furniture handling (who orders, who warrants)', 'المشتريات والأثاث (من يطلب ومن يضمن)'));
    agr.push(T('Site access, handover and warranty', 'الدخول للموقع والتسليم والضمان'));
    if (a.budget === 'fixed' && fears.indexOf('budget') > -1) risk.push(T('Firm budget + budget anxiety: any variation must be pre-approved in writing.', 'ميزانية ثابتة مع قلق منها: أي تغيير يلزمه اعتماد كتابي مسبق.'));
    if (a.timeline === 'asap' && a.stage === 'land') risk.push(T('Urgent timeline with land only: permits may set the real pace.', 'إطار زمني عاجل مع أرض فقط: التراخيص قد تحدد الإيقاع الحقيقي.'));
    if (dec.length > 2) risk.push(T('Many decision-makers: risk of conflicting feedback — assign one final signatory.', 'أصحاب قرار كثر: خطر ملاحظات متضاربة — حدّد موقِّعًا نهائيًّا واحدًا.'));
    if (d.co >= 65 && a.comm === 'decisions') risk.push(T('Wants to co-create yet prefers minimal contact — clarify the workshop rhythm.', 'يريد المشاركة لكنه يفضل اتصالًا محدودًا — وضّح إيقاع الورش.'));
    var atm = arr(p.atmos).map(function (v) { return ATMOS.filter(function (x) { return x.v === v; })[0]; }).filter(Boolean);
    var avoid = ATMOS.filter(function (x) { return x.v === p.avoid; })[0] || null;
    var kw = [];
    arr(a.words).forEach(function (w) { kw.push(label('words', w, L)); });
    atm.forEach(function (x) { (L === 'ar' ? x.moodAr : x.mood).forEach(function (m) { if (kw.indexOf(m) < 0) kw.push(m); }); });
    var ent = a.entry ? label('entry', a.entry, L) : '';
    return { agenda: ag, agreements: agr, risks: risk, atmos: atm, avoid: avoid, keywords: kw, materials: arr(p.materials).map(function (m) { return label('materials', m, L); }), light: a.light ? label('light', a.light, L) : '', first: ent,
      era: T(d.cont >= 60 ? 'Contemporary' : d.cont <= 40 ? 'Rooted in heritage' : 'Bridging heritage and contemporary', d.cont >= 60 ? 'معاصر' : d.cont <= 40 ? 'متجذّر في التراث' : 'يجمع التراث والمعاصرة'),
      richness: T(d.pure >= 60 ? 'Pure and restrained' : d.pure <= 40 ? 'Layered and collected' : 'Balanced richness', d.pure >= 60 ? 'نقي ومتحفظ' : d.pure <= 40 ? 'غني الطبقات ومقتنيات' : 'ثراء متوازن'),
      refs: [a.place, a.childhood, a.tuesday].filter(Boolean), never: a.never || '' };
  }

  root.DX = { PSY_DIMS: PSY_DIMS, psy: psyScores, Q: Q, SCREENS: SCREENS, SCREENS_X: SCREENS_X, portrait: portrait, letter: letter, aiPack: aiPack, CHAPTERS: CHAPTERS, ATMOS: ATMOS, ARCH: ARCH, SPECTRA: SPECTRA, compute: compute, label: label, brief: brief, pick: pick };
})(window);
