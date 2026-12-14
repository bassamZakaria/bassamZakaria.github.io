// All page content. Every text field has `en` and `ar`.
// Cat: what a project is about (drives the filter chips).
const Cat = Object.freeze({ WEB: 'web', MOBILE: 'mobile', BACK: 'back', AI: 'ai', LEAD: 'lead' });
const Kind = Object.freeze({ NOW: 'now', DONE: 'done', SCHOOL: 'school' });
const WorkGroup = Object.freeze({ PRODUCTS: 'products', SAAS: 'saas', SISTER: 'sister', TEAM: 'team' });
const SOFTWARE_HOUSE = { title: { en: 'Software house', ar: 'خدمات البرمجيات' }, intro: { en: 'Minly also builds and runs software for other businesses.', ar: 'تبني Minly أيضاً برمجيات لشركات أخرى وتديرها.' } };

const EMAIL = 'bassam.s.zakaria@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/bassam-zakaria/';
const GITHUB = 'https://github.com/bassamZakaria';
const BOOK = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0KbgCmhS23nVbWoXCxjUWutqM0_YLkzr9qhXyjVs4w3CFemJfVA07TCEot_Qf8X48JgtIyS05R';
const CV_SHORT = 'cv/Bassam_Zakaria.pdf';
const CV_LONG = 'cv/Bassam_Zakaria_Detailed.pdf';

const CATS = [
  { id: 'all', label: { en: 'All', ar: 'الكل' } },
  { id: Cat.WEB, label: { en: 'Web', ar: 'الويب' } },
  { id: Cat.MOBILE, label: { en: 'Mobile', ar: 'الموبايل' } },
  { id: Cat.BACK, label: { en: 'Back-end & cloud', ar: 'الخلفية والسحابة' } },
  { id: Cat.AI, label: { en: 'AI', ar: 'الذكاء الاصطناعي' } },
  { id: Cat.LEAD, label: { en: 'Leadership', ar: 'القيادة' } },
];

const STATS = [
  { n: 9, suffix: '+', label: { en: 'years shipping products', ar: 'سنوات من إطلاق المنتجات' } },
  { n: 3, suffix: '', label: { en: 'developer brands on one codebase', ar: 'علامات عقارية على قاعدة كود واحدة' } },
  { n: 60, suffix: 'K', prefix: '~', label: { en: 'fans at Minly Live', ar: 'معجب في Minly Live' } },
  { n: 100, suffix: 'K+', label: { en: 'Android installs', ar: 'تثبيت على أندرويد' } },
  { n: 10, suffix: '', label: { en: 'Hollywood studios & streamers served at Pixelogic', ar: 'استوديوهات ومنصات بث خدمتها في Pixelogic' } },
];

const COMPANIES = [
  {
    id: 'minly', kind: Kind.NOW, pr: 2021,
    groups: [
      { id: WorkGroup.SAAS, part: SOFTWARE_HOUSE, title: { en: 'SaaS platform', ar: 'منصة SaaS' }, intro: { en: 'Olympus, the white-label real-estate platform Minly builds and runs for property developers.', ar: 'Olympus، المنصة العقارية متعددة العلامات التي تبنيها Minly وتديرها لشركات التطوير العقاري.' } },
      { id: WorkGroup.SISTER, part: SOFTWARE_HOUSE, title: { en: 'Sister companies', ar: 'الشركات الشقيقة' }, intro: { en: 'Work for companies in the same group.', ar: 'أعمال لشركات ضمن المجموعة نفسها.' } },
      { id: WorkGroup.PRODUCTS, title: { en: 'Minly products', ar: 'منتجات Minly' }, intro: { en: 'The apps and features fans and stars use every day.', ar: 'التطبيقات والميزات التي يستخدمها المعجبون والنجوم يومياً.' } },
      { id: WorkGroup.TEAM, title: { en: 'Engineering & leadership', ar: 'الهندسة والقيادة' }, intro: { en: 'How the team builds, and the people I help grow.', ar: 'كيف يبني الفريق، والأشخاص الذين أساعدهم على النمو.' } },
    ],
    org: { en: 'Minly', ar: 'Minly' },
    role: { en: 'Senior Software Engineer & Squad Lead', ar: 'مهندس برمجيات أول وقائد فريق' },
    when: { en: 'Jun 2021 – present', ar: 'يونيو 2021 – الآن' },
    place: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    stop: { en: 'Current job', ar: 'الوظيفة الحالية' },
    about: {
      en: 'Minly is an Egypt-based creator-economy platform, often described as the Middle East’s Cameo. Fans book a personalized video message from their favorite actor, singer or athlete, the star records it in a companion app, and the fan gets a video to keep and share. Minly raised a $3.6M seed round in 2021 and also builds products for its sister companies, including a white-label real-estate platform.',
      ar: 'Minly منصة مصرية في اقتصاد صنّاع المحتوى، وتُوصف غالباً بأنها Cameo الشرق الأوسط. يطلب المعجب رسالة فيديو مخصصة من ممثله أو مطربه أو لاعبه المفضل، فيسجلها النجم من تطبيق خاص به، ويحصل المعجب على فيديو يحتفظ به ويشاركه. جمعت Minly تمويلاً تأسيسياً بقيمة 3.6 مليون دولار في 2021، وتبني أيضاً منتجات لشركاتها الشقيقة، منها منصة عقارية متعددة العلامات.',
    },
    links: [
      { label: { en: 'minlyapp.com', ar: 'minlyapp.com' }, href: 'https://minlyapp.com/' },
      { label: { en: 'What Cameo does', ar: 'ما الذي تقدمه Cameo' }, href: 'https://www.cameo.com/' },
      { label: { en: 'YouTube channel', ar: 'قناة YouTube' }, href: 'https://www.youtube.com/@Minly' },
      { label: { en: 'TechCrunch on Minly', ar: 'TechCrunch عن Minly' }, href: 'https://techcrunch.com/2021/06/27/egypts-minly-raises-3-6m-to-connect-celebrities-and-fans-through-personalized-experiences' },
      { label: { en: 'LinkedIn', ar: 'LinkedIn' }, href: 'https://www.linkedin.com/company/minly/' },
    ],
    videos: [
      { id: 'bGeZsnkPzZ0', title: { en: 'Discover Minly', ar: 'تعرّف على Minly' } },
      { id: 'dzO1g6EixRA', title: { en: 'Minly Live: bringing the front row to you', ar: 'Minly Live: الصف الأول يأتي إليك' } },
    ],
    checks: [
      { en: 'Minly Live: 80K+ viewers', ar: 'Minly Live: أكثر من 80 ألف مشاهد' },
      { en: 'Olympus × 3 brands', ar: 'Olympus × 3 علامات' },
      { en: 'Arabic / RTL', ar: 'العربية / من اليمين لليسار' },
      { en: '100K+ installs (iOS and Android)', ar: 'أكثر من 100 ألف تثبيت' },
      { en: 'AI moderation', ar: 'إشراف بالذكاء الاصطناعي' },
      { en: 'Next stage: your team', ar: 'المرحلة التالية: فريقك' },
    ],
    comments: [
      { who: 'rtl-linter', en: 'Scanned 3 brands in Arabic and English. No left-to-right regressions found. ←✓', ar: 'فحصت 3 علامات بالعربية والإنجليزية. لا أخطاء في الاتجاه. ←✓' },
      { who: 'pact-bot', en: 'The app and back-end agreed on every contract. Nobody had to “just check prod”.', ar: 'التطبيق والخلفية اتفقا على كل العقود. لم يضطر أحد إلى “تجربة الإنتاج”.' },
    ],
    projects: [
      {
        id: 'olympus', group: WorkGroup.SAAS, cats: [Cat.WEB, Cat.BACK, Cat.LEAD], sha: 'a3f9c21',
        commit: 'feat(olympus): one codebase, three real-estate brands',
        name: { en: 'Olympus: white-label real-estate platform', ar: 'Olympus: منصة عقارية متعددة العلامات' },
        tagline: { en: 'One platform for property developers in Egypt and Saudi Arabia: Grova, Noor Khuzam and ORA Developers each get their own branded website and app.', ar: 'منصة واحدة لشركات التطوير العقاري في مصر والسعودية: لكلٍّ من Grova ونور خزام وORA Developers موقعها وتطبيقها بعلامتها الخاصة.' },
        impact: { en: '3 brands · 1 codebase', ar: '3 علامات · كود واحد' },
        role: { en: 'Squad lead · website owner · client & product work', ar: 'قائد الفريق · مسؤول الموقع · العمل مع العملاء والمنتج' },
        points: [
          { en: 'Lead a 3-person cross-functional squad (front-end, back-end, DevOps, testing): sprint planning, 1:1s, mentoring and delivery with the platform’s other squads.', ar: 'أقود فريقاً متعدد التخصصات من 3 أشخاص (واجهات، خلفية، DevOps، اختبار): تخطيط السبرنت، والاجتماعات الفردية، والإرشاد، والتنسيق مع بقية فرق المنصة.' },
          { en: 'Work directly with each client’s team: learn the real problem behind each request, find a product-side fix that makes their workflow easier, then scope it and ship it.', ar: 'أعمل مباشرة مع فريق كل عميل: أفهم المشكلة الحقيقية وراء كل طلب، وأجد حلاً من منظور المنتج يسهّل سير عملهم، ثم أحدد نطاقه وأطلقه.' },
          { en: 'Set up the white-label platform: an Nx monorepo with a shared NestJS core and per-brand config, branded Next.js front-ends and Salesforce as the CRM. Each brand has its own theme and full Arabic/RTL support.', ar: 'أعددت المنصة متعددة العلامات: مستودع Nx بنواة NestJS مشتركة وإعدادات لكل علامة، وواجهات Next.js لكل علامة، وSalesforce كنظام لإدارة العملاء. لكل علامة هويتها ودعم كامل للعربية.' },
          { en: 'Introduced Pact contract testing, which checked the ORA app and back-end against each other in CI, and Storybook, a component library with brand and RTL switching.', ar: 'أدخلت اختبارات العقود Pact التي كانت تتحقق من توافق تطبيق ORA مع الخلفية في CI، وStorybook كمكتبة مكونات مع التبديل بين العلامات والاتجاه.' },
          { en: 'Run the squad’s quality checks: story-readiness reviews, code reviews and Lighthouse.', ar: 'أدير فحوص الجودة في الفريق: مراجعة جاهزية المهام ومراجعة الكود وفحوص Lighthouse.' },
        ],
        stack: 'Next.js · NestJS · Nx · TypeScript · MUI · Salesforce · Pact · Storybook · AWS',
        links: [
          { label: { en: 'Grova website', ar: 'موقع Grova' }, href: 'https://grovadevelopments.com/' },
          { label: { en: 'ORA app (App Store)', ar: 'تطبيق ORA (App Store)' }, href: 'https://apps.apple.com/app/id6756376478' },
        ],
      },
      {
        id: 'sdui', group: WorkGroup.SAAS, cats: [Cat.WEB, Cat.BACK], sha: '7c0d4e8',
        commit: 'feat(cms): admins build pages, devs go home on time',
        name: { en: 'The real-estate website', ar: 'الموقع العقاري' },
        tagline: { en: 'The Olympus websites render from reusable sections that admins arrange in the admin panel, so a client can redesign a page without a release.', ar: 'مواقع Olympus تُبنى من أقسام قابلة لإعادة الاستخدام يرتبها المشرفون من لوحة التحكم، فيعيد العميل تصميم الصفحة دون إصدار جديد.' },
        impact: { en: '0 releases per page change', ar: 'بلا إصدار لتعديل الصفحة' },
        role: { en: 'Owned it', ar: 'المسؤول عنه' },
        points: [
          { en: 'Owned the website for the developer brands: shaped it with each client around what their brand needed, then built and shipped it.', ar: 'مسؤول عن موقع علامات التطوير العقاري: شكّلته مع كل عميل حسب ما تحتاجه علامته، ثم بنيته وأطلقته.' },
          { en: 'Designed and built the Next.js 16 / React 19 website monorepo, in English and Arabic.', ar: 'صممت وبنيت مستودع الموقع بـ Next.js 16 وReact 19، بالعربية والإنجليزية.' },
          { en: 'Pages are a list of sections configured in the admin panel and served by the back-end; the front-end renders whatever it receives.', ar: 'الصفحة قائمة أقسام تُضبط في لوحة التحكم وتُرسلها الخلفية، والواجهة تعرض ما يصلها.' },
          { en: 'Client admins compose and fully customize pages with no code change, on a section-based headless CMS.', ar: 'يركّب مشرفو العميل صفحاتهم ويخصصونها بالكامل دون تعديل في الكود، عبر نظام إدارة محتوى قائم على الأقسام.' },
          { en: 'Made the site fast and easy to find: fixed Lighthouse findings and added SEO (hreflang, structured data, sitemaps) and CloudFront edge caching.', ar: 'جعلت الموقع سريعاً وسهل الظهور في محركات البحث: أصلحت ملاحظات Lighthouse وأضفت تحسينات SEO (hreflang والبيانات المنظمة وخرائط الموقع) والتخزين المؤقت عبر CloudFront.' },
          { en: 'Salesforce changes refresh the site through signed revalidation that only runs inside the VPC.', ar: 'تغييرات Salesforce تحدّث الموقع عبر إعادة تحقق موقّعة لا تعمل إلا داخل الشبكة الخاصة (VPC).' },
        ],
        stack: 'Next.js 16 · React 19 · MUI · next-intl · headless CMS · CloudFront',
      },
      {
        id: 'notify', group: WorkGroup.SAAS, cats: [Cat.BACK, Cat.MOBILE], sha: '19be7aa',
        commit: 'feat(notify): push, SMS and WhatsApp (but only the useful ones)',
        name: { en: 'Targeted notifications', ar: 'الإشعارات الموجّهة' },
        tagline: { en: 'Push notifications aimed at custom audiences, plus SMS and WhatsApp messages: automated from Salesforce and sent as campaigns by admins.', ar: 'إشعارات فورية موجّهة إلى جماهير مخصصة، ورسائل SMS وواتساب: تلقائية من Salesforce وحملات يرسلها المشرفون.' },
        impact: { en: 'Push · SMS · WhatsApp', ar: 'إشعارات · SMS · واتساب' },
        role: { en: 'Own it end to end', ar: 'مسؤول عنها من البداية إلى النهاية' },
        points: [
          { en: 'Admins target a campaign at a custom audience: by project, building or unit, and by resident, guest or club member.', ar: 'يوجّه المشرفون الحملة إلى جمهور مخصص: حسب المشروع أو المبنى أو الوحدة، وحسب نوع المستخدم: ساكن أو زائر أو عضو نادٍ.' },
          { en: 'Each audience maps to a Firebase topic; devices join and leave topics through AWS Lambda and SQS (set up in Terraform) as a user’s status changes.', ar: 'لكل جمهور موضوع (topic) في Firebase، وتنضم الأجهزة إلى المواضيع وتغادرها عبر AWS Lambda وSQS (مُعدّة بـ Terraform) كلما تغيّرت حالة المستخدم.' },
          { en: 'Salesforce triggers automatic pushes when an installment is due, a receipt is issued or a case changes.', ar: 'يرسل Salesforce إشعارات تلقائية عند استحقاق قسط أو إصدار إيصال أو تغيّر حالة طلب.' },
          { en: 'SMS through Twilio and WhatsApp through the WhatsApp Cloud API, sent from Salesforce queues.', ar: 'رسائل SMS عبر Twilio وواتساب عبر WhatsApp Cloud API، تُرسل من طوابير Salesforce.' },
        ],
        stack: 'Firebase · AWS Lambda · SQS · Terraform · Salesforce · Twilio · WhatsApp Cloud API',
      },
      {
        id: 'ora', group: WorkGroup.SAAS, cats: [Cat.MOBILE], sha: 'e41a0f3',
        commit: 'feat(ora-app): a home screen the server can redesign',
        name: { en: 'ORA Developers community app', ar: 'تطبيق مجتمع ORA Developers' },
        tagline: { en: 'The React Native community app ORA residents and buyers use for their units, service requests, payments, gate entry and club bookings, in Arabic and English.', ar: 'تطبيق مجتمعي بـ React Native يستخدمه سكان ORA ومشتروها لوحداتهم وطلبات خدمات الوحدات والمدفوعات والدخول من البوابة وحجوزات النادي، بالعربية والإنجليزية.' },
        impact: { en: 'Server-driven home screen', ar: 'شاشة رئيسية يتحكم بها الخادم' },
        role: { en: 'Mobile team member', ar: 'عضو فريق الموبايل' },
        points: [
          { en: 'Built unit services: a resident picks their unit, browses service categories with prices and discounts, books a date and attaches photos or files, then follows the request and its comments in My Requests.', ar: 'بنيت خدمات الوحدات: يختار الساكن وحدته، ويتصفح فئات الخدمات بأسعارها وخصوماتها، ويحجز موعداً ويرفق صوراً أو ملفات، ثم يتابع الطلب وتعليقاته في «طلباتي».' },
          { en: 'Built News in the app (categories, listing, details, galleries) with its APIs.', ar: 'بنيت الأخبار في التطبيق (الفئات والقائمة والتفاصيل ومعارض الصور) مع واجهاتها البرمجية.' },
          { en: 'Built the server-driven home screen, so its content changes without an app release.', ar: 'بنيت الشاشة الرئيسية التي يتحكم بها الخادم، فيتغير محتواها دون إصدار جديد.' },
          { en: 'With the team, built guest mode so people can explore the app before signing up.', ar: 'بنيت مع الفريق وضع الزائر ليتصفح الناس التطبيق قبل التسجيل.' },
        ],
        stack: 'React Native · Expo · TypeScript · NestJS',
        links: [{ label: { en: 'App Store', ar: 'App Store' }, href: 'https://apps.apple.com/app/id6756376478' }],
      },
      {
        id: 'live', group: WorkGroup.PRODUCTS, cats: [Cat.WEB], sha: 'c9f00d2',
        commit: 'feat(live): one stage, 60K+ concurrent, no pressure',
        name: { en: 'Minly Live', ar: 'Minly Live' },
        tagline: { en: 'MENA’s first interactive online concert platform: fans join live shows and interact in real time.', ar: 'أول منصة حفلات تفاعلية عبر الإنترنت في المنطقة: يحضر المعجبون العروض مباشرة ويتفاعلون لحظياً.' },
        impact: { en: '80,000+ viewers, 60,000+ concurrent', ar: 'أكثر من 80 ألف مشاهد، منهم أكثر من 60 ألفاً في آنٍ واحد' },
        role: { en: 'Real-time player · chat moderation console · events back office', ar: 'مشغّل البث المباشر · لوحة الإشراف على المحادثات · لوحة إدارة الفعاليات' },
        points: [
          { en: 'Part of the team that built it: I built the real-time player over WebSockets (one viewer per ticket at a time) that carried 80,000+ viewers in one concert, 60,000+ at once.', ar: 'كنت ضمن الفريق الذي بناها: بنيت مشغّل البث المباشر عبر WebSockets بمشاهد واحد لكل تذكرة في الوقت نفسه، الذي تابع من خلاله أكثر من 80 ألف مشاهد حفلاً واحداً، منهم أكثر من 60 ألفاً في آنٍ واحد.' },
          { en: 'Started the interactive venue fans move through during a show (reception, lounges, backstage), which a teammate then led; built the first live polls with the team.', ar: 'بدأت بناء القاعة التفاعلية التي يتنقل فيها المعجبون أثناء العرض (الاستقبال والصالات والكواليس) ثم قادها زميل لي، وبنيت مع الفريق أول استطلاعات الرأي المباشرة.' },
          { en: 'Built the live chat moderation console admins use during events: slow mode when chat floods, message states and user bans.', ar: 'بنيت لوحة الإشراف على المحادثات المباشرة التي يستخدمها المشرفون أثناء الفعاليات: الوضع البطيء عند ازدحام المحادثة، وحالات الرسائل، وحظر المستخدمين.' },
          { en: 'Revamped how admins run events in the back office (event info, streams, tickets, lounges, reception and chat), starting from where their workflow got stuck.', ar: 'أعدت تصميم طريقة إدارة المشرفين للفعاليات في لوحة التحكم (بيانات الفعالية والبث والتذاكر والصالات والاستقبال والمحادثات)، بدءاً من النقطة التي كان يتعطل عندها عملهم.' },
          { en: 'With the team, built ticketing and pricing: season, upgrade and freemium tickets, prices per country and promo codes.', ar: 'بنيت مع الفريق نظام التذاكر والتسعير: تذاكر الموسم والترقية وتذاكر Freemium، وأسعاراً لكل دولة، وأكواد الخصم.' },
          { en: 'Built event ratings end to end (an SQS-fed Lambda with a dead-letter queue) and passwordless login for in-app web views on Cognito.', ar: 'بنيت تقييم الفعاليات من البداية إلى النهاية (Lambda تتغذى من SQS مع طابور للرسائل الفاشلة) وتسجيل الدخول بلا كلمة مرور لصفحات الويب داخل التطبيق عبر Cognito.' },
          { en: 'Set up the live broadcast of our first online concert in multiple cinemas across Saudi Arabia, so fans could watch it on the big screen.', ar: 'جهّزت البث المباشر لأول حفلة أونلاين لنا في عدة دور سينما في السعودية، ليشاهدها الجمهور على الشاشة الكبيرة.' },
        ],
        stack: 'Next.js · WebSockets · Express · AWS Lambda · SQS · Cognito · back office',
        videos: [{ id: 'dzO1g6EixRA', title: { en: 'Minly Live: bringing the front row to you', ar: 'Minly Live: الصف الأول يأتي إليك' } }],
        links: [{ label: { en: 'Minly on YouTube', ar: 'Minly على YouTube' }, href: 'https://www.youtube.com/@Minly' }],
      },
      {
        id: 'apps', group: WorkGroup.PRODUCTS, cats: [Cat.MOBILE], sha: '5d2c9b1',
        commit: 'feat(apps): native iOS + Android, Java and Kotlin welcome',
        name: { en: 'Minly apps: native iOS & Android', ar: 'تطبيقات Minly: iOS وأندرويد' },
        tagline: { en: 'The app fans use to find stars and book personalized videos, in Arabic and English.', ar: 'التطبيق الذي يستخدمه المعجبون للعثور على النجوم وطلب الفيديوهات المخصصة، بالعربية والإنجليزية.' },
        impact: { en: '100K+ installs (iOS and Android)', ar: 'أكثر من 100 ألف تثبيت' },
        role: { en: 'Native iOS and Android', ar: 'تطوير iOS وأندرويد' },
        points: [
          { en: 'Work on Minly’s native iOS and Android apps, with the Android app in Java and Kotlin.', ar: 'أعمل على تطبيقات Minly لـ iOS وأندرويد، وتطبيق أندرويد مكتوب بـ Java وKotlin.' },
          { en: 'Fans browse stars, request a video for themselves or a loved one, and get it back to keep and share.', ar: 'يتصفح المعجب النجوم ويطلب فيديو له أو لمن يحب، ثم يستلمه ليحتفظ به ويشاركه.' },
        ],
        stack: 'iOS · Android · Java · Kotlin',
        links: [{ label: { en: 'Minly on the App Store', ar: 'Minly على App Store' }, href: 'https://apps.apple.com/app/id1528802350' }],
      },
      {
        id: 'shoutouts', group: WorkGroup.PRODUCTS, cats: [Cat.WEB, Cat.BACK], sha: '0b7e3d6',
        commit: 'feat(shoutouts): your favourite star says your name',
        name: { en: 'Video Shoutouts', ar: 'Video Shoutouts' },
        tagline: { en: 'Minly’s core product, like Cameo: personalized celebrity videos for birthdays, holidays and other special occasions.', ar: 'المنتج الأساسي لـ Minly، مثل Cameo: فيديوهات مخصصة من النجوم لأعياد الميلاد والأعياد والمناسبات الخاصة.' },
        impact: { en: 'Minly’s core product', ar: 'المنتج الأساسي' },
        role: { en: 'Worked on it', ar: 'عملت عليه' },
        points: [
          { en: 'A fan picks a star and the occasion, the star receives the request and records the video, and the fan gets it to download and share.', ar: 'يختار المعجب النجم والمناسبة، ويتلقى النجم الطلب ويسجل الفيديو، ثم يستلمه المعجب ليحمّله ويشاركه.' },
        ],
        stack: 'Web · back-end · mobile',
        links: [{ label: { en: 'Compare: Cameo', ar: 'للمقارنة: Cameo' }, href: 'https://www.cameo.com/' }],
      },
      {
        id: 'moderation', group: WorkGroup.PRODUCTS, cats: [Cat.AI, Cat.BACK], sha: 'f3e8a77', flow: true,
        commit: 'feat(chat): AI that knows what “not nice” means in two languages',
        name: { en: 'AI chat moderation', ar: 'إشراف على المحادثات بالذكاء الاصطناعي' },
        tagline: { en: 'Real-time moderation for Minly’s live chat in Arabic and English, with admins in the loop.', ar: 'إشراف فوري على محادثات Minly المباشرة بالعربية والإنجليزية، مع مراجعة المشرفين.' },
        impact: { en: 'Human in the loop', ar: 'الإنسان جزء من القرار' },
        role: { en: 'Part of the team that built it', ar: 'ضمن الفريق الذي بناه' },
        points: [
          { en: 'Runs on AWS Lambda with OpenAI GPT, in Arabic and English.', ar: 'يعمل على AWS Lambda مع OpenAI GPT، بالعربية والإنجليزية.' },
          { en: 'Flags harmful messages and blocks abusive users; admins review what gets flagged.', ar: 'يرصد الرسائل المسيئة ويحظر المستخدمين المسيئين، ويراجع المشرفون ما يُرصد.' },
        ],
        stack: 'AWS Lambda · API Gateway WebSocket · SQS · Redis · DynamoDB · OpenAI',
      },
      {
        id: 'learn', group: WorkGroup.PRODUCTS, cats: [Cat.WEB], sha: '2a6b8c4',
        commit: 'feat(learn): MasterClass, but make it MENA',
        name: { en: 'Minly Learn', ar: 'Minly Learn' },
        tagline: { en: 'A MasterClass-style learning platform for MENA: courses made for the region.', ar: 'منصة تعليمية على طريقة MasterClass للمنطقة: دورات مصممة لجمهورها.' },
        impact: { en: 'New product line', ar: 'خط منتجات جديد' },
        role: { en: 'Built it with the team', ar: 'بنيتها مع الفريق' },
        points: [{ en: 'Built the platform with the team as part of Minly’s move beyond shoutouts.', ar: 'بنينا المنصة ضمن توسع Minly خارج الفيديوهات المخصصة.' }],
        stack: 'Web',
      },
      {
        id: 'business', group: WorkGroup.PRODUCTS, cats: [Cat.WEB, Cat.BACK], sha: '8e1f5a0',
        commit: 'feat(business): Minly, but for brands',
        name: { en: 'Minly Business website', ar: 'موقع Minly Business' },
        tagline: { en: 'Minly’s website for business customers.', ar: 'موقع Minly لعملاء الأعمال.' },
        impact: { en: 'Shipped', ar: 'أُطلق' },
        role: { en: 'Built it', ar: 'بنيته' },
        points: [{ en: 'Created the site and wrote most of it.', ar: 'أنشأت الموقع وكتبت معظمه.' }],
        stack: 'Web',
      },
      {
        id: 'flow', group: WorkGroup.TEAM, cats: [Cat.AI, Cat.LEAD], sha: 'd00dfee',
        commit: 'feat(flow): one lifecycle per team, agents welcome',
        name: { en: 'Flow: an SDLC tool for AI agents', ar: 'Flow: أداة لإدارة التطوير مع وكلاء الذكاء الاصطناعي' },
        tagline: { en: 'A configurable tool for running software projects, where each team defines its own lifecycle and AI agents connect directly.', ar: 'أداة قابلة للتخصيص لإدارة مشاريع البرمجيات، يحدد فيها كل فريق دورة عمله، ويتصل بها وكلاء الذكاء الاصطناعي مباشرة.' },
        impact: { en: 'Merged into Minly’s SDLC platform', ar: 'دُمجت في منصة إدارة التطوير في Minly' },
        role: { en: 'Started it and built it alone', ar: 'بدأتها وبنيتها وحدي' },
        points: [
          { en: 'Started and single-handedly built it as a proof that AI could help build much bigger products, with an MCP server for AI agents.', ar: 'بدأتها وبنيتها وحدي لأثبت أن الذكاء الاصطناعي يساعد في بناء منتجات أكبر بكثير، مع خادم MCP لوكلاء الذكاء الاصطناعي.' },
          { en: 'Its features were later merged into Minly’s SDLC platform.', ar: 'دُمجت ميزاتها لاحقاً في منصة إدارة التطوير في Minly.' },
        ],
        stack: 'TypeScript · MCP · AI agents',
        links: [{ label: { en: 'View code', ar: 'عرض الكود' }, href: 'https://github.com/bassamZakaria/flow' }],
      },
      {
        id: 'agents', group: WorkGroup.TEAM, cats: [Cat.AI, Cat.LEAD], sha: '4b1d2e9',
        commit: 'chore(squad): hire some agents (they review code at 3 am)',
        name: { en: 'AI agents in daily delivery', ar: 'وكلاء الذكاء الاصطناعي في العمل اليومي' },
        tagline: { en: 'Claude Code skills my squad uses every day.', ar: 'مهارات Claude Code يستخدمها فريقي يومياً.' },
        impact: { en: 'Used every day', ar: 'استخدام يومي' },
        role: { en: 'Introduced and built them', ar: 'أدخلتها وبنيتها' },
        points: [
          { en: 'Custom skills for code review, security review, story-readiness checks and Figma-to-React scaffolding, plus multi-agent reviews and an AI pull-request review bot in CI.', ar: 'مهارات مخصصة لمراجعة الكود ومراجعة الأمان وفحص جاهزية المهام وتحويل تصاميم Figma إلى React، إلى جانب مراجعات بعدة وكلاء وبوت لمراجعة طلبات الدمج في CI.' },
        ],
        stack: 'Claude Code · MCP · skills',
        links: [{ label: { en: 'Public versions on GitHub', ar: 'النسخ العامة على GitHub' }, href: 'https://github.com/bassamZakaria/agent-skills' }],
      },
      {
        id: 'nawy', group: WorkGroup.SISTER, cats: [Cat.BACK], sha: '6f3a1c5',
        commit: 'feat(nawy-shares): own a slice of real estate',
        name: { en: 'Nawy Shares', ar: 'Nawy Shares' },
        tagline: { en: 'Egypt’s first fractional real-estate investment app.', ar: 'أول تطبيق في مصر للاستثمار العقاري بالحصص.' },
        impact: { en: 'Egypt’s first', ar: 'الأول في مصر' },
        role: { en: 'Helped build it, mainly the CMS and back-end', ar: 'شاركت في بنائه، خاصة نظام المحتوى والخلفية' },
        points: [{ en: 'Helped build the app, mainly the CMS and the back-end.', ar: 'شاركت في بناء التطبيق، وخاصة نظام إدارة المحتوى والخلفية.' }],
        stack: 'CMS · back-end',
      },
      {
        id: 'kenzz', group: WorkGroup.SISTER, cats: [Cat.WEB], sha: '9c7d0b2',
        commit: 'feat(kenzz-tv): shop while you watch',
        name: { en: 'Kenzz TV admin panel', ar: 'لوحة تحكم Kenzz TV' },
        tagline: { en: 'The admin panel used to launch Kenzz TV, the video-shopping feature inside the Kenzz e-commerce app.', ar: 'لوحة التحكم التي أُطلقت بها Kenzz TV، ميزة التسوق بالفيديو داخل تطبيق Kenzz للتجارة الإلكترونية.' },
        impact: { en: 'Launch-ready', ar: 'جاهزة للإطلاق' },
        role: { en: 'Helped build it', ar: 'شاركت في بنائها' },
        points: [{ en: 'Helped build the admin panel the Kenzz team launched the feature with.', ar: 'شاركت في بناء لوحة التحكم التي أطلق بها فريق Kenzz الميزة.' }],
        stack: 'Admin panel · web',
      },
      {
        id: 'mentoring', group: WorkGroup.TEAM, cats: [Cat.LEAD], sha: '1ead3r5',
        commit: 'docs(team): interns in, engineers out',
        name: { en: 'Internships & mentoring', ar: 'برامج التدريب والإرشاد' },
        tagline: { en: 'Minly ran several internship programs; I helped in most of them and led one.', ar: 'نظّمت Minly عدة برامج تدريب؛ شاركت في معظمها وقدت أحدها.' },
        impact: { en: 'Led to a hire', ar: 'انتهى بتوظيف' },
        role: { en: 'Led one program', ar: 'قدت أحد البرامج' },
        points: [{ en: 'The program I led ended with an intern being hired, who then worked closely with me.', ar: 'انتهى البرنامج الذي قدته بتوظيف متدرب عمل بعدها معي عن قرب.' }],
        stack: '1:1s · code reviews · pairing',
      },
    ],
  },
  {
    id: 'crossworkers', kind: Kind.DONE, pr: 2020,
    org: { en: 'Crossworkers', ar: 'Crossworkers' },
    role: { en: 'Senior Software Engineer', ar: 'مهندس برمجيات أول' },
    when: { en: 'Mar 2020 – Jun 2021', ar: 'مارس 2020 – يونيو 2021' },
    place: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    stop: { en: 'Job', ar: 'وظيفة' },
    about: {
      en: 'Crossworkers is a Danish IT outsourcing company with a software delivery center in Cairo. It builds dedicated development teams for companies in Europe and the Gulf, so I worked as part of a client’s own team, across Egypt and Norway.',
      ar: 'Crossworkers شركة دنماركية للتعهيد التقني لديها مركز تطوير في القاهرة. تبني فرق تطوير مخصصة لشركات في أوروبا والخليج، فعملت ضمن فريق العميل نفسه بين مصر والنرويج.',
    },
    links: [
      { label: { en: 'crossworkers.com', ar: 'crossworkers.com' }, href: 'https://crossworkers.com/' },
      { label: { en: 'LinkedIn', ar: 'LinkedIn' }, href: 'https://www.linkedin.com/company/crossworkers/' },
    ],
    checks: [
      { en: 'Jest', ar: 'Jest' }, { en: 'React Testing Library', ar: 'React Testing Library' }, { en: 'Cypress', ar: 'Cypress' },
      { en: 'Time zones: Cairo ⇄ Oslo', ar: 'المناطق الزمنية: القاهرة ⇄ أوسلو' },
    ],
    comments: [{ who: 'scrum-bot', en: 'Stand-up attended in two countries. “Hei” and “Ahlan” both accepted as greetings.', ar: 'اجتماع يومي في بلدين. قبلنا “Hei” و“أهلاً” كتحية.' }],
    projects: [
      {
        id: 'myamesto', cats: [Cat.WEB, Cat.BACK], sha: '3e9a6f1',
        commit: 'feat(myamesto): employees and customers, finally talking',
        name: { en: 'MyAmesto (Norwegian client)', ar: 'MyAmesto (عميل نرويجي)' },
        tagline: { en: 'A microservices platform that streamlines communication and data sharing between employees and customers, with automated workflows that create tasks.', ar: 'منصة خدمات مصغرة تسهّل التواصل وتبادل البيانات بين الموظفين والعملاء، بسير عمل تلقائي ينشئ المهام.' },
        impact: { en: 'Owned the front-end', ar: 'مسؤول عن الواجهة' },
        role: { en: 'The team’s only front-end engineer: owned the React front-end and worked on the back-end too', ar: 'مهندس الواجهات الوحيد في الفريق: مسؤول عن واجهة React وعملت على الخلفية أيضاً' },
        points: [
          { en: 'As the only engineer on the team with front-end skills, owned the React and Material UI front-end, tested with Jest, React Testing Library and Cypress.', ar: 'بصفتي المهندس الوحيد في الفريق الذي يتقن الواجهات، توليت واجهة React وMaterial UI، واختبرتها بـ Jest وReact Testing Library وCypress.' },
          { en: 'Also built back-end features in the Java/Spring Boot services, backed by SQL, RethinkDB, Redis and Azure Service Bus.', ar: 'بنيت أيضاً ميزات في الخلفية على خدمات Java/Spring Boot مع SQL وRethinkDB وRedis وMicrosoft Service Bus.' },
          { en: 'Part of a Scrum team split between Egypt and Norway.', ar: 'ضمن فريق Scrum موزّع بين مصر والنرويج.' },
        ],
        stack: 'React · Material UI · Spring Boot · RethinkDB · Redis · Service Bus · Cypress',
      },
    ],
  },
  {
    id: 'pixelogic', kind: Kind.DONE, pr: 2017,
    org: { en: 'Pixelogic Media', ar: 'Pixelogic Media' },
    role: { en: 'Software Engineer', ar: 'مهندس برمجيات' },
    when: { en: 'Jan 2017 – Mar 2020', ar: 'يناير 2017 – مارس 2020' },
    place: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    stop: { en: 'First job', ar: 'أول وظيفة' },
    about: {
      en: 'Pixelogic is a global localization and distribution company for the media and entertainment industry: subtitles, dubbing, digital cinema, Blu-ray and digital delivery. It is based in Culver City, California, with offices in London, Berlin, Cairo and Cape Town, and its clients include major Hollywood studios and streaming platforms. I was on the engineering team in Cairo that built the systems behind it.',
      ar: 'Pixelogic شركة عالمية للترجمة والتوزيع في صناعة الإعلام والترفيه: الترجمة النصية والدبلجة والسينما الرقمية وأقراص Blu-ray والتسليم الرقمي. مقرها كلفر سيتي في كاليفورنيا، ولها مكاتب في لندن وبرلين والقاهرة وكيب تاون، ومن عملائها كبرى استوديوهات هوليوود ومنصات البث. كنت ضمن فريق الهندسة في القاهرة الذي بنى الأنظمة التي تعمل بها.',
    },
    links: [
      { label: { en: 'pixelogicmedia.com', ar: 'pixelogicmedia.com' }, href: 'https://pixelogicmedia.com/' },
      { label: { en: 'LinkedIn', ar: 'LinkedIn' }, href: 'https://www.linkedin.com/company/pixelogic-media/' },
    ],
    checks: [
      { en: 'Netflix', ar: 'Netflix' }, { en: 'Disney', ar: 'Disney' }, { en: 'Sony Pictures', ar: 'Sony Pictures' },
      { en: 'Amazon', ar: 'Amazon' }, { en: 'Apple', ar: 'Apple' }, { en: 'Pact on ITV (before it was cool)', ar: 'Pact على ITV (قبل أن يصبح رائجاً)' }, { en: 'Blu-ray menus render', ar: 'قوائم Blu-ray تعمل' },
    ],
    comments: [{ who: 'hollywood-qa', en: 'nit: could the Blu-ray menu sparkle a little more? ✨ Otherwise approved.', ar: 'ملاحظة صغيرة: هل يمكن أن تلمع قائمة Blu-ray أكثر؟ ✨ عدا ذلك موافق.' }],
    projects: [
      {
        id: 'opman', cats: [Cat.WEB, Cat.BACK], sha: '0p3r4t0',
        commit: 'feat(operation-manager): run localization for Hollywood',
        name: { en: 'Operation Manager', ar: 'Operation Manager' },
        tagline: { en: 'The task- and asset-distribution system that ran the company’s whole media lifecycle, used by project managers and translators.', ar: 'نظام توزيع المهام والملفات الذي أدار دورة حياة الوسائط في الشركة، ويستخدمه مديرو المشاريع والمترجمون.' },
        impact: { en: 'Netflix · Disney · Sony · Amazon · Apple', ar: 'Netflix · Disney · Sony · Amazon · Apple' },
        role: { en: 'Built it', ar: 'بنيته' },
        points: [
          { en: 'Covered the full journey: receiving studio assets, creating and tracking localization and dubbing tasks, and delivery.', ar: 'غطّى الرحلة كاملة: استلام ملفات الاستوديو، وإنشاء مهام الترجمة والدبلجة ومتابعتها، ثم التسليم.' },
          { en: 'Project managers and translators worked in it every day, and partners such as Netflix, Sony Pictures, Amazon, Disney and Apple could follow delivery progress.', ar: 'عمل فيه مديرو المشاريع والمترجمون يومياً، وتابع الشركاء مثل Netflix وSony Pictures وAmazon وDisney وApple تقدّم التسليم.' },
        ],
        stack: 'React · Java/Spring Boot · RabbitMQ · PostgreSQL · Ant Design · JUnit · Jest',
      },
      {
        id: 'dcp', cats: [Cat.WEB, Cat.BACK], sha: 'f11m5ed',
        commit: 'feat(cinema): films travel to cinemas as files, not reels',
        name: { en: 'Digital Cinema', ar: 'السينما الرقمية' },
        tagline: { en: 'The system that digitized the delivery of movie packages from studios such as Sony Pictures and Disney to cinemas.', ar: 'النظام الذي حوّل تسليم حزم الأفلام من استوديوهات مثل Sony Pictures وDisney إلى دور السينما إلى عملية رقمية.' },
        impact: { en: 'Sony Pictures · Disney', ar: 'Sony Pictures · Disney' },
        role: { en: 'Built it', ar: 'بنيته' },
        points: [
          { en: 'Films reach cinemas as Digital Cinema Packages (DCPs), the standard files cinemas use to screen a film, instead of physical copies.', ar: 'تصل الأفلام إلى دور السينما كحزم سينما رقمية (DCP)، وهي الملفات القياسية للعرض، بدلاً من النسخ المادية.' },
        ],
        stack: 'Java/Spring Boot · AngularJS · RabbitMQ · PostgreSQL · JUnit',
      },
      {
        id: 'dckm', cats: [Cat.WEB, Cat.BACK], sha: 'dc4m0k1',
        commit: 'feat(dckm): no certificate, no screening',
        name: { en: 'DCKM', ar: 'DCKM' },
        tagline: { en: 'Handled and created the certificates for packages delivered to cinemas.', ar: 'إدارة وإنشاء الشهادات الخاصة بالحزم المرسلة إلى دور السينما.' },
        impact: { en: 'Cinema certificates', ar: 'شهادات السينما' },
        role: { en: 'Built it', ar: 'بنيته' },
        points: [
          { en: 'Each package sent to a cinema needs its certificate; DCKM created and managed them alongside the digital-cinema pipeline.', ar: 'كل حزمة تُرسل إلى السينما تحتاج شهادتها، وDCKM ينشئها ويديرها إلى جانب منظومة السينما الرقمية.' },
        ],
        stack: 'React · Java/Spring Boot · RabbitMQ · PostgreSQL · Ant Design · Jest · Enzyme · JUnit',
      },
      {
        id: 'itv', cats: [Cat.BACK], sha: 'a1b2c3d',
        commit: 'feat(itv): new episodes arrive, nobody copies files by hand',
        name: { en: 'ITV integration', ar: 'التكامل مع ITV' },
        tagline: { en: 'Streamlined the onboarding of content packages and their updates from ITV, the UK broadcaster.', ar: 'سهّلت استقبال حزم المحتوى وتحديثاتها من ITV، القناة البريطانية.' },
        impact: { en: 'UK broadcaster', ar: 'قناة بريطانية' },
        role: { en: 'Built the integration', ar: 'بنيت التكامل' },
        points: [{ en: 'Automated intake of ITV packages and their updates into the company’s pipeline, with Pact contract tests on the integration.', ar: 'أتمتة استقبال حزم ITV وتحديثاتها داخل منظومة الشركة، مع اختبارات عقود Pact على التكامل.' }],
        stack: 'Java/Spring Boot · RabbitMQ · Quickbase · Pact · JUnit',
      },
      {
        id: 'bluray', cats: [Cat.BACK], sha: 'c0ffee1',
        commit: 'fix(blu-ray): menus that work on every player (we tried)',
        name: { en: 'Blu-ray authoring tools', ar: 'أدوات إعداد أقراص Blu-ray' },
        tagline: { en: 'Built and optimized the tools that author Blu-ray disc menus and set up each disc’s lifecycle.', ar: 'بنيت وحسّنت الأدوات التي تُعدّ قوائم أقراص Blu-ray وتجهّز دورة حياة كل قرص.' },
        impact: { en: '7 studios on Blu-ray', ar: '7 استوديوهات على Blu-ray' },
        role: { en: 'Blu-ray team', ar: 'فريق Blu-ray' },
        points: [{ en: 'Discs for FOX, Disney, Sony Pictures, Universal, Paramount, Lionsgate and Warner Bros.', ar: 'أقراص لـ FOX وDisney وSony Pictures وUniversal وParamount وLionsgate وWarner Bros.' }],
        stack: 'Java · C#',
      },
    ],
  },
  {
    id: 'aast', kind: Kind.SCHOOL, pr: 2011,
    org: { en: 'AAST', ar: 'الأكاديمية العربية' },
    role: { en: 'B.Sc. Computer Engineering', ar: 'بكالوريوس هندسة الحاسبات' },
    when: { en: '2011 – 2016', ar: '2011 – 2016' },
    place: { en: 'Alexandria, Egypt', ar: 'الإسكندرية، مصر' },
    stop: { en: 'Education', ar: 'الدراسة' },
    about: {
      en: 'Arab Academy for Science, Technology & Maritime Transport. Alongside the degree I competed in programming contests and mentored newer students.',
      ar: 'الأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري. إلى جانب الدراسة شاركت في مسابقات البرمجة وأرشدت الطلاب الجدد.',
    },
    links: [{ label: { en: 'aast.edu', ar: 'aast.edu' }, href: 'https://aast.edu/' }],
    checks: [{ en: 'ACM ECPC 2012', ar: 'ACM ECPC 2012' }, { en: 'ACM Alexandria CPC 2012–2013', ar: 'ACM الإسكندرية 2012–2013' }],
    comments: [],
    projects: [
      {
        id: 'valeo', highlight: true, cats: [Cat.WEB], sha: 'v4le016',
        commit: 'feat(grad): turn factory training into a game',
        name: { en: 'Graduation project with Valeo Egypt', ar: 'مشروع التخرج مع Valeo مصر' },
        tagline: { en: 'Gamification of Progress-Controlled Systems for Industry Application: a third-person Unity 3D game, supervised by Valeo Egypt, where employees level up their skills.', ar: 'تحويل أنظمة متابعة التقدم في الصناعة إلى لعبة: لعبة ثلاثية الأبعاد بمنظور الشخص الثالث على Unity 3D، بإشراف Valeo مصر، يرفع فيها الموظفون مستوى مهاراتهم.' },
        impact: { en: 'Gamification · Grade: Excellent', ar: 'التلعيب · التقدير: امتياز' },
        role: { en: 'Graduation project · 2015–2016', ar: 'مشروع التخرج · 2015–2016' },
        points: [
          { en: 'Questions are drawn at random from a question bank, and levels are built around problem-solving algorithms.', ar: 'الأسئلة تُختار عشوائياً من بنك أسئلة، والمستويات مبنية على خوارزميات حل المشكلات.' },
          { en: 'Every correct answer earns the player points as they move through the levels.', ar: 'كل إجابة صحيحة تمنح اللاعب نقاطاً أثناء تقدمه في المستويات.' },
        ],
        stack: 'Unity 3D · C#',
      },
      {
        id: 'acm', cats: [Cat.LEAD], sha: 'acm2012',
        commit: 'test(algorithms): accepted on the first try (eventually)',
        name: { en: 'ACM contests & student chapter', ar: 'مسابقات ACM وفرعها الطلابي' },
        tagline: { en: 'Competed in ACM ECPC 2012 and the ACM Alexandria contest 2012–2013; member and mentor in the AAST ACM student chapter.', ar: 'شاركت في ACM ECPC 2012 ومسابقة ACM الإسكندرية 2012–2013، وكنت عضواً ومرشداً في فرع ACM الطلابي بالأكاديمية.' },
        impact: { en: 'Member & mentor', ar: 'عضو ومرشد' },
        role: { en: 'Contestant · mentor', ar: 'متسابق · مرشد' },
        points: [],
        stack: 'Algorithms · C++',
      },
    ],
  },
];

const SideGroup = Object.freeze({ SIDE: 'side', SHOWCASE: 'showcase', FUN: 'fun' });
const SIDE_GROUPS = [
  { id: SideGroup.SIDE, title: { en: 'Side projects', ar: 'مشاريع جانبية' }, intro: { en: 'Products I built and run outside work.', ar: 'منتجات بنيتها وأديرها خارج العمل.' } },
  { id: SideGroup.SHOWCASE, title: { en: 'Showcase projects', ar: 'مشاريع للعرض' }, intro: { en: 'Demos built to show how I put a stack together.', ar: 'نماذج بنيتها لأعرض كيف أجمع التقنيات في منتج متكامل.' } },
  { id: SideGroup.FUN, title: { en: 'Fun projects', ar: 'مشاريع للمتعة' }, intro: { en: 'Things I built because I wanted them to exist.', ar: 'أشياء بنيتها لأنني أردت أن تكون موجودة.' } },
];

const SIDE = [
  {
    id: 'mezan', group: SideGroup.SIDE, repo: 'mezan-erp', sha: 'm3z4n01', cats: [Cat.WEB, Cat.BACK, Cat.AI],
    commit: 'feat(mezan): Arabic-first ERP, sold (yes, real money)',
    name: { en: 'Mezan ERP', ar: 'ميزان ERP' },
    tagline: { en: 'Arabic-first accounting and ERP for small Egyptian trading, retail and light-manufacturing businesses. Built with Claude Code agents for planning, coding, review and testing. Sold to CYAG, which uses it with its clients.', ar: 'نظام محاسبة وERP يضع العربية أولاً لشركات التجارة والتجزئة والتصنيع الخفيف الصغيرة في مصر. بُني بوكلاء Claude Code للتخطيط والبرمجة والمراجعة والاختبار، وبيع لشركة CYAG التي تستخدمه مع عملائها.' },
    points: [
      { en: 'One TypeScript codebase runs as a cloud web app and a fully offline Electron desktop app, with several tills on one shop network.', ar: 'قاعدة كود TypeScript واحدة تعمل كتطبيق ويب سحابي وتطبيق سطح مكتب يعمل دون إنترنت، مع عدة نقاط بيع على شبكة المتجر نفسها.' },
      { en: 'A pure domain core (accounting, costing, workflows, permissions) behind a Hono API, with Drizzle ORM over SQLite.', ar: 'نواة منطق مستقلة (المحاسبة والتكاليف وسير العمل والصلاحيات) خلف واجهة Hono، مع Drizzle ORM فوق SQLite.' },
    ],
    stack: 'TypeScript · Electron · Hono · Drizzle · SQLite',
    live: 'https://mezan.cyag.net/',
  },
  {
    id: 'flow-tool', group: SideGroup.SIDE, repo: 'flow', sha: 'f10w001', cats: [Cat.AI, Cat.WEB, Cat.BACK],
    commit: 'feat(flow): every team gets its own lifecycle',
    name: { en: 'Flow', ar: 'Flow' },
    tagline: { en: 'Workflow-driven project management where each team defines its own lifecycle, with an MCP server so AI coding agents can pick up and update work directly.', ar: 'إدارة مشاريع قائمة على سير العمل، يحدد فيها كل فريق دورة عمله، مع خادم MCP يتيح لوكلاء الذكاء الاصطناعي استلام المهام وتحديثها مباشرة.' },
    points: [
      { en: 'Built alone; its features were merged into Minly’s SDLC platform.', ar: 'بنيتها وحدي، ودُمجت ميزاتها في منصة إدارة التطوير في Minly.' },
      { en: 'NestJS and Postgres API, React web app and an MCP server in one repo.', ar: 'واجهة برمجية (API) بـ NestJS وPostgres وتطبيق ويب React وخادم MCP في مستودع واحد.' },
    ],
    stack: 'TypeScript · NestJS · PostgreSQL · React · MCP',
  },
  {
    id: 'masareef', group: SideGroup.SIDE, repo: 'masareef', sha: 'm4s4r3f', cats: [Cat.MOBILE],
    commit: 'feat(masareef): your bank SMS, turned into a budget',
    name: { en: 'Masareef (مصاريف)', ar: 'مصاريف (Masareef)' },
    tagline: { en: 'An expense tracker for Egypt that reads your bank SMS alerts and turns them into a ledger, with budgets and spending insights. Arabic and English, fully offline: the app never sends your data anywhere.', ar: 'تطبيق لتتبّع المصاريف في مصر يقرأ رسائل البنك النصية ويحوّلها إلى دفتر حسابات مع ميزانيات وتحليلات للإنفاق. بالعربية والإنجليزية، ويعمل دون إنترنت بالكامل: لا يرسل بياناتك إلى أي مكان.' },
    points: [
      { en: 'Understands Egyptian bank SMS formats in English and Arabic (HSBC and National Bank of Egypt), matches each message to the right card by its last 4 digits, and never stores the same SMS twice.', ar: 'يفهم صيغ رسائل البنوك المصرية بالعربية والإنجليزية (HSBC والبنك الأهلي المصري)، ويربط كل رسالة بالبطاقة الصحيحة من آخر 4 أرقام، ولا يحفظ الرسالة نفسها مرتين.' },
      { en: 'Android reads bank messages directly through a local Kotlin module; on iPhone a Swift App Intent adds an “Add bank SMS” action to Shortcuts.', ar: 'على أندرويد يقرأ رسائل البنك مباشرة عبر وحدة Kotlin محلية، وعلى iPhone تضيف App Intent بلغة Swift إجراء «أضف رسالة البنك» إلى Shortcuts.' },
      { en: 'No account, no server, no analytics: everything stays in SQLite on the phone. Full right-to-left layout, with Arabic-Indic digits accepted everywhere.', ar: 'بلا حساب ولا خادم ولا تحليلات: كل شيء يبقى في SQLite على الهاتف. واجهة كاملة من اليمين لليسار، وتُقبل الأرقام العربية في كل مكان.' },
    ],
    stack: 'Expo · React Native · TypeScript · Kotlin · Swift · SQLite · Vitest · Maestro',
  },
  {
    id: 'unitfinder', group: SideGroup.SHOWCASE, repo: 'unitfinder', sha: 'f4st4p1', cats: [Cat.WEB, Cat.BACK],
    commit: 'feat(unitfinder): Python API, React UI, one contract',
    name: { en: 'UnitFinder', ar: 'UnitFinder' },
    tagline: { en: 'Real-estate unit search in one monorepo: a Python (FastAPI) API and a React + TypeScript web app, where buyers filter units and register interest. Arabic and English, with right-to-left layout.', ar: 'بحث عن الوحدات العقارية في مستودع واحد: واجهة برمجية بـ Python (FastAPI) وتطبيق ويب بـ React وTypeScript، يفلتر فيه المشترون الوحدات ويسجلون اهتمامهم. بالعربية والإنجليزية، مع واجهة من اليمين لليسار.' },
    points: [
      { en: 'The web app’s types are generated from the API’s OpenAPI schema, so a breaking API change fails the build instead of production; CI checks both stay in sync.', ar: 'أنواع البيانات في تطبيق الويب مولّدة من مخطط OpenAPI للواجهة البرمجية، فأي تغيير يكسر التوافق يوقف البناء بدل أن يصل للمستخدمين، ويتحقق CI من تطابقهما.' },
      { en: 'Register-interest is idempotent: a double-submit returns the original lead instead of a duplicate, backed by a unique constraint so it holds under concurrent requests.', ar: 'تسجيل الاهتمام آمن من التكرار: الإرسال المزدوج يعيد الطلب الأصلي بدل إنشاء نسخة ثانية، مدعوماً بقيد تفرّد في قاعدة البيانات يصمد أمام الطلبات المتزامنة.' },
      { en: 'Tested with pytest and Vitest + Testing Library; ruff, tsc and the build run in GitHub Actions on every push.', ar: 'مختبر بـ pytest وVitest مع Testing Library، ويُشغّل GitHub Actions أدوات ruff وtsc والبناء مع كل دفع.' },
    ],
    stack: 'Python · FastAPI · SQLAlchemy · Pydantic · React · TypeScript · Vite · TanStack Query · pytest · Vitest',
  },
  {
    id: 'skills', group: SideGroup.SIDE, repo: 'agent-skills', sha: '5k1ll50', cats: [Cat.AI, Cat.WEB],
    commit: 'feat(skills): teach the agents to open the browser',
    name: { en: 'Agent Skills', ar: 'Agent Skills' },
    tagline: { en: 'The Claude Code skills I use every day, written so they work in any project.', ar: 'مهارات Claude Code التي أستخدمها يومياً، مكتوبة لتعمل في أي مشروع.' },
    points: [
      { en: 'Figma-to-React and UI review that check the result in a real browser at desktop, mobile and RTL, and probe computed styles instead of guessing.', ar: 'تحويل Figma إلى React ومراجعة الواجهات مع فحص النتيجة في متصفح حقيقي على سطح المكتب والموبايل وبالعربية (RTL)، وقراءة الأنماط المحسوبة بدل التخمين.' },
      { en: 'A duplicate-component review that compares changes against the whole codebase, a 33-agent stakeholder review, PR writing, a live-site feature audit and safe git worktree cleanup.', ar: 'مراجعة للمكوّنات المكررة تقارن التغييرات بقاعدة الكود كاملة، ومراجعة من 33 وكيلاً يمثلون أصحاب المصلحة، وكتابة وصف طلبات الدمج، وتدقيق ميزات المواقع الحية، وتنظيف آمن لـ git worktrees.' },
      { en: 'An ERP persona pack of 37 reviewers (accountants, tax, audit, construction, warehouse and SMB clients) that works in any market, with notes for Egypt.', ar: 'حزمة من 37 شخصية مراجِعة لأنظمة ERP (محاسبون وضرائب ومراجعة ومقاولات ومخازن وعملاء من الشركات الصغيرة) تصلح لأي سوق، مع ملاحظات خاصة بمصر.' },
    ],
    stack: 'Claude Code · SKILL.md · Playwright',
  },
  {
    id: 'wayfin', group: SideGroup.SHOWCASE, repo: 'wayfin', sha: 'w4yf1n0', cats: [Cat.WEB, Cat.MOBILE],
    commit: 'feat(wayfin): book hotels in Arabic, on web and phone',
    name: { en: 'Wayfin', ar: 'Wayfin' },
    tagline: { en: 'A member-price hotel booking demo: Next.js web app, Expo mobile app (iOS and Android) and a back office in one Turborepo, Arabic-first with English.', ar: 'تطبيق تجريبي لحجز الفنادق بأسعار الأعضاء: موقع Next.js وتطبيق Expo لـ iOS وأندرويد ولوحة إدارة في مستودع Turborepo واحد، بالعربية أولاً ثم الإنجليزية.' },
    points: [
      { en: 'Shared packages for types (zod), pure pricing and search logic, RTK Query API and auth adapters (Firebase or mock), used by both web and mobile.', ar: 'حزم مشتركة للأنواع (zod) ومنطق التسعير والبحث وواجهة RTK Query ومحوّلات المصادقة (Firebase أو تجريبية)، يستخدمها الويب والموبايل معاً.' },
      { en: 'Tested with Vitest and Playwright; runs on mock data with no keys needed.', ar: 'مختبر بـ Vitest وPlaywright، ويعمل ببيانات تجريبية دون أي مفاتيح.' },
    ],
    stack: 'Next.js 16 · MUI 9 · Expo · RTK Query · Turborepo · Playwright',
  },
  {
    id: 'auth', group: SideGroup.SHOWCASE, repo: 'nestjs-nextjs-auth', sha: 'a0th123', cats: [Cat.WEB, Cat.BACK],
    commit: 'feat(auth): HttpOnly cookies, because localStorage trusts everyone',
    name: { en: 'NestJS + Next.js auth', ar: 'مصادقة NestJS + Next.js' },
    tagline: { en: 'A sign-up and sign-in module: NestJS API, MongoDB and a Next.js front-end, with tokens in HttpOnly cookies.', ar: 'وحدة تسجيل ودخول: واجهة NestJS وMongoDB وواجهة Next.js، والرموز محفوظة في ملفات تعريف HttpOnly.' },
    points: [],
    stack: 'NestJS · MongoDB · Next.js',
  },
  {
    id: 'zero', group: SideGroup.FUN, repo: 'zero-presence', sha: 'z3r0000', cats: [Cat.WEB],
    commit: 'feat(zero-presence): un-like the internet, politely',
    name: { en: 'Zero Presence', ar: 'Zero Presence' },
    tagline: { en: 'A Chrome extension that removes your likes, reposts and comments on Instagram, TikTok, Facebook and X, while keeping anything on your own or your friends’ posts.', ar: 'إضافة لـ Chrome تحذف إعجاباتك ومشاركاتك وتعليقاتك على Instagram وTikTok وFacebook وX، مع الإبقاء على ما يخص منشوراتك ومنشورات أصدقائك.' },
    points: [{ en: 'Scan first, review every item with its reason, then remove only what you ticked.', ar: 'يفحص أولاً، ثم تراجع كل عنصر وسببه، ثم يحذف ما اخترته فقط.' }],
    stack: 'JavaScript · Chrome extension',
  },
  {
    id: 'dusk', group: SideGroup.FUN, repo: 'dark-theme-extension', sha: 'd05k0ff', cats: [Cat.WEB], private: true,
    commit: 'feat(dusk): dark mode for every site, minus the ugly',
    name: { en: 'Dusk: dark theme', ar: 'Dusk: الوضع الداكن' },
    tagline: { en: 'A Chrome extension that turns bright websites dark by recoloring their own styles instead of inverting the page, so blue buttons stay blue and images are never touched.', ar: 'إضافة لـ Chrome تجعل المواقع الفاتحة داكنة بإعادة تلوين أنماطها نفسها بدل قلب ألوان الصفحة، فيبقى الزر الأزرق أزرق ولا تُمس الصور أبداً.' },
    points: [
      { en: 'Detects sites that are already dark and leaves them alone; handles CSS variables, CSS-in-JS, shadow DOM and iframes, with no white flash on load.', ar: 'يكتشف المواقع الداكنة أصلاً ويتركها، ويتعامل مع متغيرات CSS وCSS-in-JS وShadow DOM والإطارات، دون وميض أبيض عند التحميل.' },
      { en: 'Brightness, contrast and warmth sliders, per-site on/off, and no analytics or network requests of its own.', ar: 'منزلقات للسطوع والتباين والدفء، وتشغيل وإيقاف لكل موقع، بلا تحليلات ولا طلبات شبكة خاصة به.' },
    ],
    stack: 'TypeScript · Chrome extension',
  },
  {
    id: 'portfolio-game', group: SideGroup.FUN, repo: 'bassamZakaria.github.io', sha: 'g4m3m0d', cats: [Cat.WEB],
    commit: 'feat(portfolio): a CV you can play',
    name: { en: 'This portfolio: game mode', ar: 'هذا الموقع: وضع اللعبة' },
    tagline: { en: 'My career as a playable quest: a world map, quests that earn XP, achievements, a skill tree, two arcade mini-games and a final boss.', ar: 'مسيرتي كمغامرة قابلة للعب: خريطة عالم ومهام تمنح نقاط خبرة وإنجازات وشجرة مهارات ولعبتان صغيرتان وزعيم أخير.' },
    points: [{ en: 'Plain HTML, CSS and JavaScript, no framework and no build step, in English and Arabic.', ar: 'HTML وCSS وJavaScript فقط، بلا إطار عمل ولا خطوة بناء، بالعربية والإنجليزية.' }],
    stack: 'JavaScript · HTML · CSS',
    live: 'https://bassamzakaria.vercel.app/?view=game',
  },
];

const SKILLS = [
  { group: { en: 'Front-end', ar: 'الواجهات' }, items: ['React', 'Next.js (App Router)', 'TypeScript', 'Material UI', 'Redux', 'React Query', 'Storybook', 'Arabic/RTL', 'SEO', 'AngularJS'] },
  { group: { en: 'Mobile', ar: 'الموبايل' }, items: ['React Native', 'Expo', 'Native iOS', 'Native Android', 'Swift', 'Kotlin', 'Java', 'Firebase'] },
  { group: { en: 'Back-end', ar: 'الخلفية' }, items: ['Node.js', 'NestJS', 'Python (FastAPI)', 'Spring Boot', 'REST', 'WebSockets', 'PostgreSQL', 'DynamoDB', 'MongoDB', 'Redis', 'RabbitMQ', 'Salesforce CRM integration'] },
  { group: { en: 'Cloud & DevOps', ar: 'السحابة وDevOps' }, items: ['AWS Lambda', 'ECS', 'SQS', 'Cognito', 'S3', 'CloudFront', 'Docker', 'Terraform', 'GitHub Actions'] },
  { group: { en: 'Architecture & testing', ar: 'البنية والاختبار' }, items: ['System design', 'White-label / multi-tenant', 'Nx monorepo', 'Headless CMS', 'Server-driven UI', 'Pact', 'Jest', 'Cypress', 'Playwright'] },
  { group: { en: 'AI', ar: 'الذكاء الاصطناعي' }, items: ['OpenAI API', 'Arabic/English LLMs', 'Human in the loop', 'Claude Code', 'MCP', 'AI agents'] },
  { group: { en: 'Product & leadership', ar: 'المنتج والقيادة' }, items: [{ en: 'Product ownership', ar: 'امتلاك المنتج وإدارته' }, { en: 'Working directly with clients', ar: 'العمل المباشر مع العملاء' }, { en: 'Back-office & admin UX', ar: 'تجربة لوحات التحكم' }, { en: 'Squad leadership', ar: 'قيادة الفريق' }, { en: 'Client requirements', ar: 'متطلبات العملاء' }, { en: 'Sprint planning', ar: 'تخطيط السبرنت' }, { en: '1:1s & mentoring', ar: 'الاجتماعات الفردية والإرشاد' }, { en: 'Hiring interviews', ar: 'مقابلات التوظيف' }] },
];


// "About me": the personal intro under the hero (every view).
const ABOUT = {
  h: { en: 'Hi, I’m Bassam 👋', ar: 'أهلاً، أنا بسام 👋' },
  hEng: { en: 'README.md', ar: 'README.md' },
  hGame: { en: 'Player profile', ar: 'ملف اللاعب' },
  paras: [
    { en: 'I’m a senior software engineer and squad lead, full-stack and product engineer from Alexandria, living in Cairo. For 9+ years I’ve turned real-world problems into products people use every day, across web, back-end, mobile and cloud: a concert platform that carried 80,000+ viewers at a single show, a real-estate platform that runs three developer brands from one codebase, and the systems that moved Hollywood films and series to cinemas and streamers.', ar: 'أنا مهندس برمجيات أول وقائد فريق ومهندس Full-Stack ومهندس منتج من الإسكندرية، وأعيش في القاهرة. منذ أكثر من 9 سنوات أحوّل مشكلات حقيقية إلى منتجات يستخدمها الناس كل يوم، في الويب والخلفية والموبايل والسحابة: منصة حفلات تابعها أكثر من 80 ألف مشاهد في حفل واحد، ومنصة عقارية تخدم ثلاث علامات من قاعدة كود واحدة، وأنظمة نقلت أفلام ومسلسلات هوليوود إلى دور السينما ومنصات البث.' },
    { en: 'The part of the job I love most comes before the code: getting to know the real problem. With a client or with one of our own internal teams, I sit with the people doing the work, find where their day gets stuck, and look for a fix from the product side, not just the ticket. I’ve done it many times, from revamping how admins run events in the back office (events, tickets and chat) to shaping the Olympus website around what each developer brand needed. My deepest roots are in the front-end (React, Next.js, React Native), and I’m just as at home in NestJS, Spring Boot and AWS.', ar: 'أكثر ما أحبه في عملي يأتي قبل الكود: أن أفهم المشكلة الحقيقية. سواء مع عميل أو مع أحد فرقنا الداخلية، أجلس مع من يقومون بالعمل، وأجد أين يتعطل يومهم، وأبحث عن حل من منظور المنتج لا من التذكرة فقط. فعلت ذلك مرات كثيرة، من إعادة تصميم طريقة إدارة المشرفين للفعاليات في لوحة التحكم (الفعاليات والتذاكر والمحادثات)، إلى تشكيل موقع Olympus حول ما تحتاجه كل علامة عقارية. جذوري الأعمق في الواجهات (React وNext.js وReact Native)، وأعمل بالراحة نفسها في NestJS وSpring Boot وAWS.' },
    { en: 'Lately I’ve been rethinking how teams ship with AI agents: I built Flow, whose features were merged into Minly’s internal SDLC platform, and Mezan, an ERP built with Claude Code agents. And I’m a big believer in gamification. That’s why this page has a game mode.', ar: 'مؤخراً أعيد التفكير في طريقة إطلاق الفرق للمنتجات مع وكلاء الذكاء الاصطناعي: بنيت Flow التي دُمجت ميزاتها في منصة إدارة دورة التطوير الداخلية في Minly، وميزان، نظام ERP بُني بوكلاء Claude Code. وأنا مؤمن كبير بالتلعيب، ولهذا في هذه الصفحة وضع للعبة.' },
  ],
  factsH: { en: 'Quick facts', ar: 'معلومات سريعة' },
  facts: [
    { icon: '📍', k: { en: 'Based in', ar: 'أقيم في' }, v: { en: 'Cairo, Egypt (from Alexandria)', ar: 'القاهرة، مصر (من الإسكندرية)' } },
    { icon: '🧭', k: { en: 'Experience', ar: 'الخبرة' }, v: { en: '9+ years, since 2017', ar: 'أكثر من 9 سنوات، منذ 2017' } },
    { icon: '🗣️', k: { en: 'Languages', ar: 'اللغات' }, v: { en: 'Arabic (native), English (fluent)', ar: 'العربية (الأم)، الإنجليزية (بطلاقة)' } },
    { icon: '✈️', k: { en: 'Open to', ar: 'متاح لـ' }, v: { en: 'On-site or hybrid in Egypt · remote · relocation · EU Blue Card eligible · part-time & freelance too', ar: 'حضوري أو هجين في مصر · عن بُعد · الانتقال · مؤهل للبطاقة الزرقاء الأوروبية · ودوام جزئي وعمل مستقل أيضاً' } },
  ],
  howH: { en: 'How I work', ar: 'كيف أعمل' },
  how: [
    { icon: '🔍', h: { en: 'Start with the real problem', ar: 'أبدأ بالمشكلة الحقيقية' }, p: { en: 'Clients or internal teams, I learn how they actually work, then improve the workflow from the product side, so we build the right thing first.', ar: 'عملاء أو فرق داخلية، أتعرّف على طريقة عملهم الفعلية، ثم أحسّن سير العمل من منظور المنتج، حتى نبني الشيء الصحيح من البداية.' } },
    { icon: '🧱', h: { en: 'Build for the next one', ar: 'أبني لما سيأتي' }, p: { en: 'Code that lets the next brand, client or feature land without a rewrite. Our team’s Olympus serves 3 brands from one codebase.', ar: 'كود يسمح للعلامة أو العميل أو الميزة التالية بالانضمام دون إعادة كتابة. منصة Olympus التي بناها فريقنا تخدم 3 علامات من قاعدة كود واحدة.' } },
    { icon: '✅', h: { en: 'Quality is a team habit', ar: 'الجودة عادة الفريق' }, p: { en: 'Contract tests, Storybook and honest code reviews, owned by the whole squad, not one gatekeeper.', ar: 'اختبارات العقود وStorybook ومراجعات كود صادقة، يملكها الفريق كله لا شخص واحد.' } },
    { icon: '🌱', h: { en: 'Grow the people around me', ar: 'أساعد من حولي على النمو' }, p: { en: '1:1s, mentoring and internships. I led one of Minly’s internship programs, and it ended in a hire.', ar: 'اجتماعات فردية وإرشاد وبرامج تدريب. قدت أحد برامج التدريب في Minly، وانتهى بتوظيف أحد المتدربين.' } },
  ],
};

// "Off the clock": hobbies (every view).
const LIFE = {
  h: { en: 'Off the clock', ar: 'بعيداً عن العمل' },
  hEng: { en: '~/.hobbies', ar: '~/.hobbies' },
  hGame: { en: 'Side stats', ar: 'إحصاءات جانبية' },
  intro: { en: 'When the laptop closes, this is where you’ll find me.', ar: 'حين يُغلق اللابتوب، هنا ستجدني.' },
  items: [
    { icon: '⚽', h: { en: 'Football (Arsenal, sorry)', ar: 'كرة القدم (أرسنال، آسف)' }, p: { en: 'Die-hard Arsenal fan since 2002. I arrived just in time for the Invincibles, then spent the next twenty years saying “this is our year”. Great training for patience with legacy code. If you hate Arsenal, please don’t take it personally: I’ll still review your PRs fairly.', ar: 'مشجع أرسنال حتى النخاع منذ 2002. وصلت في الوقت المناسب لموسم الفريق الذي لا يُقهر، ثم قضيت العشرين عاماً التالية أقول «هذه سنتنا». تدريب ممتاز على الصبر مع الكود القديم. وإن كنت تكره أرسنال، فلا تأخذ الأمر على محمل شخصي: سأراجع كودك بإنصاف رغم ذلك.' } },
    { icon: '🎮', h: { en: 'PlayStation', ar: 'بلايستيشن' }, p: { en: 'Simple, old-school fun: quick online matches and story games with a clear path.', ar: 'متعة بسيطة على الطريقة القديمة: مباريات سريعة أونلاين وألعاب قصصية بمسار واضح.' } },
    { icon: '📺', h: { en: 'Shows & anime', ar: 'المسلسلات والأنمي' }, p: { en: 'Detective stories are my weak spot: Detective Conan (I keep my own watch guide) and Sherlock.', ar: 'القصص البوليسية نقطة ضعفي: المحقق كونان (ولدي دليل مشاهدة خاص بي) وشيرلوك.' } },
    { icon: '🎯', h: { en: 'Turning things into games', ar: 'تحويل الأشياء إلى ألعاب' }, p: { en: 'Habits, learning, even this website. If it can have levels, I’ll probably add them.', ar: 'العادات والتعلّم، وحتى هذا الموقع. إذا كان يمكن أن تكون له مستويات، فغالباً سأضيفها.' } },
  ],
};

// "Why I love gamification": shown in every view.
const GAMIFY = {
  hGame: { en: 'Why this game exists', ar: 'لماذا توجد هذه اللعبة' },
  intro: { en: 'I believe almost anything gets better when it feels like a game, and learning most of all. Clear goals, quick feedback and visible progress turn “I should” into “one more level”.', ar: 'أؤمن بأن كل شيء تقريباً يصبح أفضل حين يبدو كلعبة، والتعلّم قبل كل شيء. الأهداف الواضحة والتغذية الراجعة السريعة والتقدّم المرئي تحوّل «يجب أن أفعل» إلى «مستوى واحد آخر».' },
  ideas: [
    { icon: '🎯', h: { en: 'Clear goals', ar: 'أهداف واضحة' }, p: { en: 'Each level says exactly what to do next, so a big task stops feeling vague.', ar: 'كل مستوى يقول بالضبط ما الخطوة التالية، فلا تعود المهمة الكبيرة غامضة.' } },
    { icon: '⚡', h: { en: 'Instant feedback', ar: 'تغذية راجعة فورية' }, p: { en: 'Points and hints show right away what worked, so people correct course while it still matters.', ar: 'النقاط والتلميحات تُظهر فوراً ما نجح، فيصحّح الناس مسارهم في الوقت المناسب.' } },
    { icon: '📈', h: { en: 'Visible progress', ar: 'تقدّم مرئي' }, p: { en: 'XP bars and levels make small wins visible, and small wins keep people going.', ar: 'أشرطة الخبرة والمستويات تُظهر الإنجازات الصغيرة، وهي ما يجعل الناس يستمرون.' } },
    { icon: '🔁', h: { en: 'A reason to come back', ar: 'سبب للعودة' }, p: { en: 'Streaks, badges and unlocks turn a one-off effort into a habit.', ar: 'السلاسل والشارات والمكافآت تحوّل الجهد المؤقت إلى عادة.' } },
  ],
  usedH: { en: 'Where I’ve used it', ar: 'أين استخدمته' },
  used: [
    { target: 'p-valeo', highlight: { en: 'Where it started: my graduation project was gamification', ar: 'من هنا بدأت: مشروع تخرجي كان عن التلعيب' }, h: { en: 'Graduation project, with Valeo Egypt', ar: 'مشروع التخرج، مع Valeo مصر' }, p: { en: 'A Unity 3D game in C# where employees level up their skills by answering questions from a question bank and solving algorithm-based levels. Grade: Excellent.', ar: 'لعبة Unity 3D بلغة C# يرفع فيها الموظفون مستوى مهاراتهم بالإجابة عن أسئلة من بنك أسئلة وحلّ مستويات مبنية على الخوارزميات. التقدير: امتياز.' } },
    { view: 'game', h: { en: 'This portfolio', ar: 'هذا الموقع' }, p: { en: 'The game view turns my career into quests, XP and achievements. Same facts, more fun.', ar: 'عرض اللعبة يحوّل مسيرتي إلى مهام ونقاط خبرة وإنجازات. الحقائق نفسها، بمتعة أكبر.' } },
  ],
  outro: { en: 'It helps with onboarding, training, habits and team rituals too: wherever people need to keep going, a little play goes a long way.', ar: 'ويفيد أيضاً في تهيئة الموظفين الجدد والتدريب والعادات وطقوس الفريق: أينما احتاج الناس إلى الاستمرار، يصنع قليل من اللعب فرقاً كبيراً.' },
  playing: { en: 'You’re playing it right now', ar: 'أنت تلعبها الآن' },
  open: { en: 'See the project', ar: 'اعرض المشروع' },
};

// "Ask me about my work": target is the element id the page scrolls to.
const QA = [
  { target: 'p-valeo', game: 'fun', q: { en: 'Why is there a game mode?', ar: 'لماذا يوجد وضع اللعبة؟' }, a: { en: 'Because I love gamification. Clear goals, quick feedback and visible progress help with almost everything, learning most of all. My graduation project with Valeo Egypt was a game that helps employees level up their skills.', ar: 'لأنني أحب التلعيب. الأهداف الواضحة والتغذية الراجعة السريعة والتقدّم المرئي تساعد في كل شيء تقريباً، والتعلّم قبل كل شيء. كان مشروع تخرجي مع Valeo مصر لعبة تساعد الموظفين على رفع مستوى مهاراتهم.' } },
  { target: 'co-minly', q: { en: 'What do you do now?', ar: 'ماذا تعمل حالياً؟' }, a: { en: 'I’m a senior software engineer and squad lead at Minly, working across the full stack. My squad is part of the team building Olympus, a white-label real-estate platform for three property developers in Egypt and Saudi Arabia. I own its website and work directly with the clients.', ar: 'أعمل مهندس برمجيات أول وقائد فريق في Minly، وأعمل على كل طبقات المنتج (Full-Stack). فريقي جزء من الفريق الذي يبني Olympus، منصة عقارية متعددة العلامات لثلاث شركات تطوير في مصر والسعودية. أنا مسؤول عن موقعها وأعمل مباشرة مع العملاء.' } },
  { target: 'co-minly', q: { en: 'What is Minly?', ar: 'ما هي Minly؟' }, a: { en: 'Think Cameo for the Middle East: fans book personalized video messages from their favorite stars. Minly also builds products for its sister companies, like the real-estate platform where I lead a squad and own the website.', ar: 'تخيّل Cameo للشرق الأوسط: يطلب المعجبون رسائل فيديو مخصصة من نجومهم المفضلين. وتبني Minly أيضاً منتجات لشركاتها الشقيقة، مثل المنصة العقارية التي أقود فيها فريقاً وأنا مسؤول عن موقعها.' } },
  { target: 'contact', q: { en: 'What role are you looking for?', ar: 'ما الدور الذي تبحث عنه؟' }, a: { en: 'A full-time Senior, Staff or Lead role where I own architecture and delivery, including Product Engineer and Forward Deployed Engineer roles. On-site or hybrid in Cairo or Alexandria, remote, or with relocation (Gulf, EU and beyond; EU Blue Card eligible); part-time and freelance work too.', ar: 'دور بدوام كامل بمستوى Senior أو Staff أو قيادي أتولى فيه البنية والتسليم، ومنها أدوار Product Engineer وForward Deployed Engineer. حضوري أو هجين في القاهرة أو الإسكندرية، أو عن بُعد، أو مع الانتقال (الخليج وأوروبا وغيرهما؛ مؤهل للبطاقة الزرقاء الأوروبية)، ودوام جزئي وعمل مستقل أيضاً.' } },
  { target: 'p-olympus', q: { en: 'Have you led a team?', ar: 'هل قدت فريقاً؟' }, a: { en: 'Yes. I lead a 3-person cross-functional squad: sprint planning, 1:1s, mentoring and coordinating with the platform’s other squads.', ar: 'نعم، أقود فريقاً متعدد التخصصات من 3 أشخاص: تخطيط السبرنت والاجتماعات الفردية والإرشاد والتنسيق مع بقية الفرق.' } },
  { target: 'p-apps', q: { en: 'Do you build mobile apps?', ar: 'هل تبني تطبيقات موبايل؟' }, a: { en: 'Yes, both kinds. I work on Minly’s native iOS and Android apps (Android in Java and Kotlin, 100K+ installs), and I’m on the React Native squad for the ORA residents app.', ar: 'نعم، بالنوعين. أعمل على تطبيقات Minly لـ iOS وأندرويد (أندرويد بـ Java وKotlin، أكثر من 100 ألف تثبيت)، وأنا ضمن فريق React Native لتطبيق سكان ORA.' } },
  { target: 'co-pixelogic', q: { en: 'Have you worked with big clients?', ar: 'هل عملت مع عملاء كبار؟' }, a: { en: 'Yes. At Pixelogic I built Operation Manager, which ran localization and dubbing for Netflix, Disney, Sony Pictures, Amazon and Apple, plus digital-cinema tools for Sony and Disney and Blu-ray tools for FOX, Disney, Sony and Warner Bros.', ar: 'نعم. في Pixelogic بنيت Operation Manager الذي أدار الترجمة والدبلجة لـ Netflix وDisney وSony Pictures وAmazon وApple، إلى جانب أدوات السينما الرقمية لـ Sony وDisney وأدوات Blu-ray لـ FOX وDisney وSony وWarner Bros.' } },
  { target: 'p-moderation', q: { en: 'Have you shipped AI features?', ar: 'هل أطلقت ميزات ذكاء اصطناعي؟' }, a: { en: 'Yes. I was part of the team that built real-time chat moderation with OpenAI GPT, with admins in the loop. I also built Flow, an SDLC tool with an MCP server for AI agents.', ar: 'نعم، كنت ضمن الفريق الذي بنى الإشراف الفوري على المحادثات بـ OpenAI GPT، مع مراجعة المشرفين. وبنيت أيضاً Flow، أداة لإدارة دورة التطوير مع خادم MCP لوكلاء الذكاء الاصطناعي.' } },
  { target: 'skills', q: { en: 'Front-end or back-end?', ar: 'واجهات أم خلفية؟' }, a: { en: 'Both, deepest on the front-end: React, Next.js and React Native. On the back-end, NestJS, Python (FastAPI) and Spring Boot with PostgreSQL, DynamoDB, Redis and RabbitMQ, on AWS.', ar: 'الاثنان، والأعمق في الواجهات: React وNext.js وReact Native. وفي الخلفية NestJS وPython (FastAPI) وSpring Boot مع PostgreSQL وDynamoDB وRedis وRabbitMQ على AWS.' } },
  { target: 'about', q: { en: 'Who are you, in a nutshell?', ar: 'من أنت باختصار؟' }, a: { en: 'A senior engineer from Alexandria, living in Cairo. What I love most is getting to know a client’s or team’s real problem and fixing their workflow from the product side. Deepest on the front-end, comfortable across the stack.', ar: 'مهندس أول من الإسكندرية يعيش في القاهرة. أكثر ما أحبه أن أفهم المشكلة الحقيقية لعميل أو فريق وأحسّن سير عمله من منظور المنتج. الأعمق في الواجهات، ومرتاح في كل طبقات النظام.' } },
  { target: 'life', q: { en: 'What do you do outside work?', ar: 'ماذا تفعل خارج العمل؟' }, a: { en: 'Football, PlayStation and detective shows or anime: Detective Conan is a favorite. And I turn almost anything into a game.', ar: 'كرة القدم والبلايستيشن والمسلسلات البوليسية والأنمي، والمحقق كونان من المفضلين. وأحوّل كل شيء تقريباً إلى لعبة.' } },
  { target: 'contact', q: { en: 'How do I reach you?', ar: 'كيف أتواصل معك؟' }, a: { en: `Email is fastest: ${EMAIL}. You can also book a call straight into my calendar from the contact section, where both CVs are too. I’m on LinkedIn as well.`, ar: `البريد الإلكتروني هو الأسرع: ${EMAIL}. ويمكنك أيضاً حجز مكالمة مباشرة في تقويمي من قسم التواصل، وفيه السيرتان الذاتيتان. وأنا على LinkedIn أيضاً.` } },
];
