const LINKS={azkarIos:"https://yaser.tr/zikr/",azkarAndroid:"https://github.com/ysrbkht/ysrbkht.github.io/releases/download/v1/Azkar-1.0.0.apk",azkarWindows:"https://yaser.tr/zikr/",quranIos:"https://yaser.tr/q/",quranAndroid:"",quranWindows:"https://github.com/ysrbkht/ysrbkht.github.io/releases/download/v1/QuranKarim-Setup-1.0.0.exe",quranStore:"https://apps.microsoft.com/detail/9N96PRC97HQM",contact:"https://t.me/YBAKHTIAR",email:"mailto:mail@yaser.tr",channel:"https://t.me/YaserAgent",monabbeh:"https://t.me/monabbehbot",arabiati:"https://t.me/Arabiatibot",
// هر راه پرداخت که نشانی داشته باشد در صفحهٔ «حمایت مالی» دیده می‌شود
paypal:"https://paypal.me/YaserBakhtiar",kofi:"",coffee:""};
// [فارسی، عربی، انگلیسی]
const T={
apps:["برنامه‌ها","التطبيقات","Apps"],how:["روش کار","طريقة العمل","How I work"],more:["بیشتر","المزيد","More"],talk:["گفت‌وگو با من","تحدّث معي","Talk to me"],set:["تنظیمات","الإعدادات","Settings"],
sub:["از یک دشواریِ واقعی، تا ابزاری ساده","من صعوبةٍ حقيقية إلى أداةٍ بسيطة","From a real problem to a simple tool"],
ph:["جست‌وجوی برنامه…","ابحث عن تطبيق…","Search apps…"],
chip1:["اپ‌های قرآنی و کاربردی","تطبيقات قرآنية وعملية","Quran & practical apps"],chip2:["ساخته‌شده با کمک هوش مصنوعی","بمساعدة الذكاء الاصطناعي","Built with AI’s help"],
n2:["۲","٢","2"],n3:["۳","٣","3"],n4:["۴","٤","4"],
plat:["سکو: آیفون، اندروید، ویندوز","منصات: آيفون وأندرويد وويندوز","Platforms: iPhone, Android, Windows"],langs:["زبان سایت","لغات الموقع","Site languages"],steps:["گام از مشکل تا انتشار","خطوات من المشكلة إلى النشر","Steps from problem to release"],all:["همه","الكل","All"],
intro:["من یاسر هستم؛ اپلیکیشن و ابزار می‌سازم و از هوش مصنوعی کمک می‌گیرم تا کارهای دشوار آسان‌تر شوند.","أنا ياسر، أصنع التطبيقات والأدوات مستعينًا بالذكاء الاصطناعي لتصير الأعمال الصعبة أيسر.","I’m Yaser. I build apps and tools with help from AI, to make difficult work easier."],
a1:["اذکار","أذكار","Azkar"],a1d:["ذکرهای روزانه، همیشه همراه شما","أذكارك اليومية معك دائمًا","Your daily remembrances, always with you"],
a2:["قرآن کریم، مصحف حفظی","القرآن الكريم، مصحف الحفظ","Quran Kareem, Mushaf Hifzi"],a2d:["برای خواندن و حفظ قرآن کریم","لقراءة القرآن الكريم وحفظه","For reading and memorizing the Quran"],
s1:["دیدن مشکل","فهم المشكلة","Notice the problem"],s1d:["از دشواری‌ای در کارِ واقعی شروع می‌کنم","أبدأ من صعوبةٍ في عملٍ حقيقي","I start with a difficulty from real work"],
s2:["ساختن راه ساده‌تر","بناء طريقٍ أبسط","Build a simpler way"],s2d:["ابزاری کوچک و روشن می‌سازم","أصنع أداةً صغيرة واضحة","I make a small, clear tool"],
s3:["آزمودن در عمل","التجربة العملية","Test it in practice"],s3d:["آن را به کار می‌برم و بهترش می‌کنم","أستعملها وأحسّنها","I use it and improve it"],
s4:["در میان گذاشتن","المشاركة","Share it"],s4d:["منتشر می‌کنم تا به کار دیگران هم بیاید","أنشرها لينتفع بها غيري","I publish it so others can use it"],
ch:["ایده یا مشکلی دارید؟","لديك فكرة أو مشكلة؟","Have an idea or a problem?"],cp:["برایم بنویسید تا با هم راه ساده‌تری پیدا کنیم","راسلني لنجد معًا طريقًا أيسر","Write to me and we’ll look for a simpler way"],
look:["ظاهر","المظهر","Appearance"],lang:["زبان","اللغة","Language"],langName:["فارسی","العربية","English"],about:["درباره","حول","About"],
auto:["خودکار","تلقائي","Automatic"],light:["روشن","فاتح","Light"],dark:["تیره","داكن","Dark"]};
Object.assign(T,{adhkarPriv:["حریم خصوصی اپ اذکار","خصوصية تطبيق الأذكار","Adhkar app privacy"],appsLead:["برنامه‌های ساده و زیبا برای حفظ و تلاوت قرآن کریم و ذکر روزانه؛ برای آیفون، اندروید و ویندوز.","تطبيقات بسيطة وجميلة لحفظ القرآن الكريم وتلاوته والأذكار اليومية، لأجهزة آيفون وأندرويد وويندوز.","Simple, beautiful apps for memorising and reciting the Quran and for daily adhkar, on iPhone, Android and Windows."],guide:["روش نصب","طريقة التثبيت","How to install"],g1:["در سافاری باز کنید، دکمهٔ اشتراک‌گذاری را بزنید و «افزودن به صفحهٔ اصلی» را انتخاب کنید.","افتحه في سفاري، واضغط زر المشاركة، ثم اختر «إضافة إلى الشاشة الرئيسية».","Open it in Safari, tap Share, then choose “Add to Home Screen”."],g2:["فایل APK را دانلود کنید و اجازهٔ نصب از منابع ناشناس را فعال کنید.","نزّل ملف APK وفعّل السماح بالتثبيت من مصادر غير معروفة.","Download the APK file and allow installation from unknown sources."],g3:["نسخهٔ وب را در کروم یا اج باز کنید و نصب را بزنید، یا فایل EXE را اجرا کنید.","افتح نسخة الويب في كروم أو إيدج واضغط تثبيت، أو شغّل ملف EXE.","Open the web app in Chrome or Edge and click Install, or run the EXE file."],soon:["برنامه‌های بیشتر در راه است","المزيد من التطبيقات قادم","More apps are on the way"],soonD:["به‌زودی برنامه‌های تازه به همین‌جا اضافه می‌شوند.","ستُضاف تطبيقات جديدة هنا قريباً.","New apps will be added here soon."],foot:["برای خدمت به کتاب خدا ساخته شده است.","صُنعت لخدمة كتاب الله.","Built in service of the Book of Allah."],shots:["عکس‌های برنامه","صور التطبيق","Screenshots"],noAnd:["نسخهٔ اندروید هنوز آماده نیست.","نسخة أندرويد غير متاحة بعد.","The Android version isn’t available yet."],close:["بستن","إغلاق","Close"]});
T.a1d=["اذکار صبح و شام و اذکار روزانه، همیشه در دسترس.","أذكار الصباح والمساء والأذكار اليومية، دائماً بين يديك.","Morning, evening and daily adhkar, always within reach."];
T.a2d=["مصحفی ویژهٔ حفظ قرآن کریم برای تکرار، مرور و تثبیت حفظ.","مصحف مخصص لحفظ القرآن الكريم، للتكرار والمراجعة وتثبيت الحفظ.","A Mushaf made for memorising the Quran: repeat, review and retain."];
Object.assign(T,{g3a:["نسخهٔ وب را در کروم یا اج باز کنید و نصب را بزنید.","افتح نسخة الويب في كروم أو إيدج واضغط تثبيت.","Open the web app in Chrome or Edge and click Install."],g3b:["فایل EXE را دانلود و اجرا کنید.","نزّل ملف EXE وشغّله.","Download the EXE file and run it."],open:["باز کردن و نصب","افتح وثبّت","Open and install"],apk:["دانلود APK","تنزيل APK","Download APK"],exe:["دانلود EXE","تنزيل EXE","Download EXE"],later:["هنوز آماده نیست","غير متاح بعد","Not available yet"]});
T.a1d=["اذکار صبح و شام و اذکار روزانه، همیشه در دسترس.","أذكار الصباح والمساء والأذكار اليومية، دائماً بين يديك.","Morning, evening and daily adhkar, always within reach."];
const I={
grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="3.5"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
check:'<circle cx="12" cy="12" r="9"/><path class="cut w" d="m8 12.3 2.8 2.8L16.3 9.4"/>',
chat:'<path d="M12 4c5 0 9 3.2 9 7.3s-4 7.3-9 7.3c-.9 0-1.800-.1-2.600-.3L4.500 20.500l1.200-4C4 15.200 3 13.400 3 11.300 3 7.200 7 4 12 4z"/><path class="cut w" d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"/>',
phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path class="cut" d="M10.500 5.500h3M10.500 18.500h3"/>',
globe:'<path class="ln" d="M12 3.5a8.500 8.500 0 100 17 8.500 8.500 0 000-17M3.500 12h17M5 7.500h14M5 16.500h14M12 3.500c-5 4.500-5 12.500 0 17 5-4.500 5-12.500 0-17"/>',
book:'<path d="M11 6.300C8.500 4.600 5.500 4.500 3 5.500v13c2.700-.9 5.500-.7 8 .9zM13 6.300c2.500-1.700 5.500-1.800 8-.8v13c-2.700-.9-5.500-.7-8 .9z"/>',
beads:'<g><circle cx="12" cy="3.5" r="2"/><circle cx="17" cy="5.5" r="2"/><circle cx="19" cy="10" r="2"/><circle cx="17" cy="14.5" r="2"/><circle cx="12" cy="16" r="2.3"/><circle cx="7" cy="14.5" r="2"/><circle cx="5" cy="10" r="2"/><circle cx="7" cy="5.5" r="2"/></g><path class="ln" d="M12 18v2M10.500 22l1.500-2 1.500 2"/>',
search:'<path class="ln w" d="M10.500 4.500a6 6 0 100 12 6 6 0 000-12M15 15l5 5"/>',
theme:'<path class="ln" d="M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17"/><path d="M12 6a6 6 0 010 12z"/>',
tg:'<path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>'};

Object.assign(T,{home:["خانه","الرئيسية","Home"],terms:["شرایط استفاده","شروط الاستخدام","Terms of Use"],privacy:["حریم خصوصی","الخصوصية","Privacy"],legal:["بیانیهٔ حقوقی","بيان قانوني","Legal Statement"],themeT:["پوسته","السمة","Theme"],autoNote:["حالت خودکار از تنظیم دستگاه شما پیروی می‌کند.","الوضع التلقائي يتبع إعداد جهازك.","Auto follows your device setting."],find:["جست‌وجو","بحث","Search"],system:["زبان دستگاه","لغة الجهاز","System"],updated:["آخرین به‌روزرسانی: ۲۳ دسامبر ۲۰۲۶","آخر تحديث: ٢٣ ديسمبر ٢٠٢٦","Last updated 23 December 2026"],contact:["تماس","التواصل","Contact"]});
Object.assign(T,{appsT:["برنامه‌ها و پروژه‌های من","التطبيقات ومشاريعي","My apps and projects"],pIos:["آیفون","آيفون","iPhone"],pAnd:["اندروید","أندرويد","Android"],pWin:["ویندوز","ويندوز","Windows"],fromGh:["دریافت از گیت‌هاب","التنزيل من GitHub","Download from GitHub"],fromMs:["دریافت از مایکروسافت استور","الحصول عليه من متجر مايكروسوفت","Get it from Microsoft Store"],reach:["ارتباط و گزارش","التواصل والبلاغ","Contact & reports"],reachP:["برای همکاری، پیشنهاد یا هر پرسشی بنویسید. اگر در سایت یا برنامه‌ها مشکلی دیدید، همان‌جا گزارش دهید تا درستش کنم.","للتنسيق أو الاقتراح أو أي سؤال اكتب لي. وإن وجدت مشكلة في الموقع أو التطبيقات فأبلغني لأصلحها.","For collaboration, a suggestion or any question, write to me. If you find a problem on the site or in the apps, report it and I’ll fix it."],reachNote:["هر پیام را خودم می‌خوانم و پاسخ می‌دهم.","أقرأ كل رسالة وأجيب عليها بنفسي.","I read and answer every message myself."]});
Object.assign(T,{appsD:["برنامه‌های دینی","التطبيقات الدينية","Religious apps"],myProjects:["پروژه‌های من","مشاريعي","My projects"],useful:["برنامه‌های کاربردی","التطبيقات العملية","Practical apps"],bots:["ربات‌های تلگرام","روبوتات تلغرام","Telegram bots"],attName:["حاضری دیجیتال","الحضور الرقمي","Digital attendance"],attD:["دفتر حاضری هوشمند برای مدرسه‌ها و مرکزهای آموزشی","دفتر الحضور الذكي للمدارس والمراكز التعليمية","A smart attendance register for schools and centres"],attLead:["دفتر حاضری هوشمند برای مدرسه‌ها و مرکزهای آموزشی: حاضری روزانه را با چند لمس ثبت کنید، صنف‌ها و شاگردان را مدیریت کنید و گزارش ماهانه بگیرید — روی وب و روی موبایل، با نقش‌های جدا برای مدیر و مدرس.","دفتر حضور ذكي للمدارس والمراكز التعليمية: سجّل الحضور اليومي بلمسات قليلة، وأدر الصفوف والطلاب، واحصل على التقرير الشهري — على الويب وعلى الهاتف، بأدوار منفصلة للمدير والمدرّس.","A smart attendance register for schools and learning centres: record the day's attendance in a few taps, manage classes and students, and pull a monthly report — on the web and on your phone, with separate roles for admins and teachers."],attGet:["درخواست و ارتباط","الطلب والتواصل","Request and contact"],mnb:["ربات منبّه","روبوت منبّه","Monabbeh bot"],mnbD:["رفیق مسلمان تو: اذکار و درود، سر وقت","رفيقك المسلم: الأذكار والصلاة على النبي في وقتها","Your Muslim companion for adhkar and salawat"],mnbLead:["منبّهی تو برای یادِ خدا. اذکار صبح و شام، اذکار بعد از نماز و اذکار خواب را سر وقت یادت می‌آورد و یادآور صلوات بر پیامبر (صلی‌الله‌علیه‌وسلم) است — با متن عربی، ترجمهٔ فارسی و اذکار صوتی.","منبّهك لذكر الله. يذكّرك بأذكار الصباح والمساء وأذكار ما بعد الصلاة وأذكار النوم في وقتها، ويذكّرك بالصلاة على النبي (صلى الله عليه وسلم) — بنص عربي وترجمة فارسية وأذكار صوتية.","Your reminder for the remembrance of God: morning and evening adhkar, after-prayer adhkar and sleep adhkar, on time, plus salawat reminders — with the Arabic text, a Persian translation and audio."],arb:["ربات عربیتی","روبوت عربيتي","Arabiati bot"],arbD:["مرور و حفظ لغات عربی با تکرار هوشمند","مراجعة مفردات العربية وحفظها بتكرار ذكي","Arabic vocabulary, reviewed and remembered"],arbLead:["بیش از هفت هزار لغت عربی، دسته‌بندی‌شده و آمادهٔ مرور: هر روز چند لغت تازه، مرور آنچه خوانده‌اید، و تکرار هوشمندی که سخت‌ها را بیشتر برمی‌گرداند. درصد تثبیت و پیشرفت را هم می‌بینید.","أكثر من سبعة آلاف مفردة عربية، مصنّفة وجاهزة للمراجعة: كل يوم بضع كلمات جديدة، ومراجعة لما قرأت، وتكرار ذكي يعيد الأصعب أكثر. وترى نسبة التثبيت وتقدّمك.","Over seven thousand Arabic words, organised and ready to review: a few new ones each day, a review of what you've read, and smart repetition that brings the harder ones back more often — with your retention and progress in view."],openTg:["باز کردن در تلگرام","افتحه في تلغرام","Open in Telegram"],channel:["کانال اطلاع‌رسانی","قناة التحديثات","Updates channel"],channelD:["خبرها و نسخه‌های تازهٔ برنامه‌ها","أخبار التطبيقات وإصداراتها الجديدة","News and new releases"],botR1:["یادآوری اذکار صبح و شام","تذكير بأذكار الصباح والمساء","Morning and evening adhkar reminders"],botR1d:["در ساعت‌هایی که خودت انتخاب می‌کنی","في الأوقات التي تختارها","At the times you choose"],botR2:["یادآوری درود بر پیامبر (صلی‌الله‌علیه‌وسلم)","تذكير بالصلاة على النبي (صلى الله عليه وسلم)","Salawat reminders"],botR2d:["در روزهای جمعه و هر روز دیگر","أيام الجمع وكل يوم","On Fridays and every other day"],attR1:["ثبت حاضری آنلاین و منظم","تسجيل الحضور عبر الإنترنت وبانتظام","Online, orderly attendance"],attR1d:["برای هر صنف و هر روز","لكل صف وكل يوم","For each class and each day"],attR2:["سیستم مدیر و سیستم اساتید","نظام الإدارة ونظام الأساتذة","An admin side and a teachers' side"],attR2d:["هر کس با دسترسی خودش وارد می‌شود","كلٌّ يدخل بصلاحياته","Everyone signs in with their own access"],attR3:["در مرورگر و روی موبایل","في المتصفح وعلى الهاتف","In the browser and on a phone"],attR3d:["اپلیکیشن نصبی هم دارد","وله تطبيق قابل للتثبيت","It has an installable app too"],attR4:["چند صنف و چند مرکز","عدة صفوف ومراكز","Several classes and centres"],attR4d:["همه در یک جا","كلها في مكان واحد","All in one place"],arbR1:["تمرین کوتاه و روزانه","تمرين قصير يومي","A short daily drill"],arbR1d:["چند لغت در هر نوبت، نه بیشتر","بضع كلمات في كل مرة","A few words at a time"],arbR2:["تکرار هوشمند","تكرار ذكي","Smart repetition"],arbR2d:["لغت‌هایی که سخت‌ترند بیشتر برمی‌گردند","الكلمات الأصعب تعود أكثر","Words you find harder come back more often"]});
const BI={
tg:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
gh:'<svg viewBox="0 0 496 512" aria-hidden="true"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 389.9 8 244.8 8z"/></svg>',
apple:'<svg viewBox="0 0 384 512" aria-hidden="true"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>',
ms:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.6h16l-1.2 12.1a2 2 0 0 1-2 1.9H7.2a2 2 0 0 1-2-1.9z"/><path d="M8.6 7.6V6a3.4 3.4 0 0 1 6.8 0v1.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><g fill="#2486e0"><rect x="9.2" y="11.4" width="3.6" height="3.6" rx=".7"/><rect x="13.6" y="11.4" width="3.6" height="3.6" rx=".7"/><rect x="9.2" y="15.8" width="3.6" height="3.6" rx=".7"/><rect x="13.6" y="15.8" width="3.6" height="3.6" rx=".7"/></g></svg>',
win:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.6 10.6 4.5v6.9H3zM11.9 4.3 21 3v8.4h-9.1zM3 12.6h7.6v6.9L3 18.4zM11.9 12.6H21V21l-9.1-1.3z"/></svg>',
and:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10h10.8v7.2a2.4 2.4 0 0 1-2.4 2.4H9a2.4 2.4 0 0 1-2.4-2.4z"/><path d="M7.4 9.4a4.6 4.6 0 0 1 9.2 0z"/><rect x="3.2" y="10.6" width="2.2" height="5.4" rx="1.1"/><rect x="18.6" y="10.6" width="2.2" height="5.4" rx="1.1"/></svg>'};
const D={ adhkar:[[["دربارهٔ این سند", "حول هذه الوثيقة", "About this policy"], ["این سیاست مربوط به اپ اندروید «الأذكار» (com.yaser.adhkar)، ساختهٔ یاسر بختیار است.", "تخص هذه السياسة تطبيق «الأذكار» لنظام أندرويد (com.yaser.adhkar) من تطوير ياسر بختيار.", "This policy covers the Adhkar (الأذكار) Android app (com.yaser.adhkar), developed by Yaser Bakhtiar."]], [["داده‌های شخصی", "البيانات الشخصية", "Personal data"], ["اپ ثبت‌نام، تبلیغ و ابزار آمارگیری ندارد. سازنده هیچ دادهٔ شخصی‌ای از شما جمع‌آوری یا ذخیره نمی‌کند و نمی‌فروشد.", "لا يتطلب التطبيق حسابًا ولا يتضمن إعلانات أو أدوات تحليل. لا يجمع المطوّر أي بيانات شخصية عنك ولا يخزنها ولا يبيعها.", "The app has no accounts, ads or analytics. The developer does not collect, store or sell any personal data about you."]], [["آنچه روی گوشی می‌ماند", "ما يبقى على هاتفك", "What stays on your phone"], ["زبان، ظاهر، اندازهٔ متن و شمارنده‌ها روی گوشی شما ذخیره می‌شوند. اگر پشتیبان‌گیری اندروید روشن باشد، ممکن است نسخه‌ای از آن‌ها در حساب گوگل خودتان ذخیره شود.", "تُحفظ اللغة والمظهر وحجم الخط والعدادات على هاتفك. وإذا كان النسخ الاحتياطي في أندرويد مفعّلًا فقد تُحفظ نسخة منها في حسابك على Google.", "Language, theme, text size and counters are stored on your phone. If Android backup is on, a copy may be saved to your own Google account."]], [["اینترنت", "الإنترنت", "Internet"], ["اپ اجازهٔ دسترسی به اینترنت ندارد و آفلاین کار می‌کند. لینک تلگرام و این صفحه فقط با لمس شما در برنامهٔ دیگری باز می‌شوند.", "لا يملك التطبيق إذن الوصول إلى الإنترنت ويعمل دون اتصال. ولا يُفتح رابط تيليجرام أو هذه الصفحة إلا بلمسك وفي تطبيق آخر.", "The app has no internet permission and works offline. The Telegram link and this page open in another app, only when you tap them."]], [["مجوزها", "الأذونات", "Permissions"], ["تنها مجوز اپ لرزش است (برای شمارنده). اپ به موقعیت، مخاطبین، دوربین یا میکروفون دسترسی ندارد.", "الإذن الوحيد للتطبيق هو الاهتزاز (للعداد). ولا يصل إلى الموقع أو جهات الاتصال أو الكاميرا أو الميكروفون.", "The only permission is vibration (for the counter). No access to location, contacts, camera or microphone."]], [["حذف داده‌ها و کودکان", "حذف البيانات والأطفال", "Deleting data and children"], ["با پاک کردن داده‌های اپ یا حذف آن، داده‌های روی گوشی پاک می‌شوند. چون دادهٔ شخصی جمع‌آوری نمی‌کنیم، از کودکان نیز چیزی جمع‌آوری نمی‌شود.", "يؤدي مسح بيانات التطبيق أو إزالته إلى حذف البيانات من الهاتف. وبما أننا لا نجمع بيانات شخصية، فلا نجمع شيئًا من الأطفال.", "Clearing the app’s data or uninstalling removes data from the phone. Since no personal data is collected, none is collected from children."]], [["تغییرات", "التغييرات", "Changes"], ["اگر این سیاست تغییر کند، نسخهٔ تازه در همین صفحه منتشر می‌شود.", "إذا تغيرت هذه السياسة فستُنشر النسخة الجديدة في هذه الصفحة.", "If this policy changes, the new version will be posted on this page."]]], 
terms:[
[["استفاده از سایت","استخدام الموقع","Using the site"],["این سایت کارهای یاسر را معرفی می‌کند و استفاده از آن رایگان است.","يعرّف هذا الموقع بأعمال ياسر، واستخدامه مجاني.","This site presents Yaser’s work and is free to use."]],
[["بدون ضمانت","دون ضمان","No warranty"],["محتوا «همان‌گونه که هست» ارائه می‌شود و ممکن است خطا داشته باشد یا تغییر کند. اگر خطایی دیدید، خبر دهید.","يُقدَّم المحتوى «كما هو» وقد يحتوي على أخطاء أو يتغير. إن وجدت خطأً فأخبرنا.","Content is provided “as is” and may contain errors or change. If you find a mistake, please report it."]],
[["دریافت برنامه‌ها","تنزيل التطبيقات","App downloads"],["نسخه‌های وب و فایل‌های نصب (از GitHub یا Microsoft Store) تابع شرایط سرویس میزبان خود هم هستند.","تخضع نسخ الويب وملفات التثبيت (من GitHub أو Microsoft Store) أيضًا لشروط الخدمة المستضيفة.","Web versions and installer files (on GitHub or Microsoft Store) are also subject to their host’s terms."]]],
privacy:[
[["بدون حساب کاربری","دون حساب","No account"],["این سایت ثبت‌نام، ابزار آمارگیری و تبلیغ ندارد.","لا يتضمن هذا الموقع تسجيلًا ولا أدوات تحليل ولا إعلانات.","This site has no sign-up, analytics or ads."]],
[["ذخیره در مرورگر","التخزين في المتصفح","Browser storage"],["فقط زبان و ظاهر انتخابی شما در مرورگر خودتان ذخیره می‌شود.","يُحفظ في متصفحك اختيارك للغة والمظهر فقط.","Only your language and theme choices are saved in your browser."]],
[["سرویس‌های بیرونی","خدمات خارجية","Third-party services"],["قلم‌ها همراه خود سایت بارگذاری می‌شوند. میزبان سایت ممکن است گزارش فنی (مانند نشانی IP) نگه دارد. این متن فقط دربارهٔ سایت است، نه برنامه‌ها.","تُحمَّل الخطوط من الموقع نفسه. وقد يحتفظ المستضيف بسجلات تقنية مثل عنوان IP. يخص هذا النص الموقع لا التطبيقات.","Fonts are served by the site itself. The host may keep technical logs such as IP addresses. This covers the website only, not the apps."]]],
legal:[
[["مالکیت","الملكية","Ownership"],["طراحی و متن‌های این سایت متعلق به سازندهٔ آن است.","تصميم الموقع ونصوصه ملك لصانعه.","The design and text of this site belong to its author."]],
[["نام‌های دیگران","علامات الغير","Third-party names"],["نام‌های iPhone، Android و Windows متعلق به صاحبانشان است و این سایت وابسته به آنان نیست.","أسماء iPhone وAndroid وWindows ملك لأصحابها، ولا ارتباط لهذا الموقع بهم.","iPhone, Android and Windows belong to their owners; this site is not affiliated with them."]]]};
Object.assign(I,{doc:'<path d="M6 3h8l5 5v13H6z"/><path class="cut" d="M13.500 3.500V9H19"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path class="ln" d="M8 10V7.500a4 4 0 018 0V10"/>',info:'<circle cx="12" cy="12" r="9"/><path class="cut w" d="M12 11v5M12 7.500h.01"/>',mail:'<rect class="ln" x="3.4" y="5.4" width="17.2" height="13.2" rx="3"/><path class="ln" d="m4.6 7.8 7.4 5.4 7.4-5.4"/>'});
Object.assign(T,{brand:["پروژه‌ها","المشاريع","Projects"],support:["حمایت مالی","الدعم المالي","Support"],supportP:["اگر این برنامه‌ها برایتان سودمند است، می‌توانید از ادامهٔ ساخت آن‌ها حمایت کنید.","إن نفعتك هذه التطبيقات فيمكنك دعم استمرار تطويرها.","If these apps help you, you can support their development."],donate:["حمایت می‌کنم","ادعم الآن","Donate"],donateSoon:["راه پرداخت هنوز اضافه نشده است","لم تُضف وسيلة الدفع بعد","A payment method hasn’t been added yet"],rights:["همهٔ حقوق محفوظ است.","جميع الحقوق محفوظة.","All rights reserved."],noShots:["عکس‌های نسخهٔ اندروید هنوز اضافه نشده است.","لم تُضف صور نسخة أندرويد بعد.","Android screenshots haven’t been added yet."]});
Object.assign(I,{gear:'<path fill-rule="evenodd" d="M19.61 9.89L22.25 10.24L22.25 13.76L19.61 14.11L18.87 15.89L20.49 18.00L18.00 20.49L15.89 18.87L14.11 19.61L13.76 22.25L10.24 22.25L9.89 19.61L8.11 18.87L6.00 20.49L3.51 18.00L5.13 15.89L4.39 14.11L1.75 13.76L1.75 10.24L4.39 9.89L5.13 8.11L3.51 6.00L6.00 3.51L8.11 5.13L9.89 4.39L10.24 1.75L13.76 1.75L14.11 4.39L15.89 5.13L18.00 3.51L20.49 6.00L18.87 8.11ZM8.4 12a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0Z"/>',heart:'<path d="M12 20.500S3 15 3 8.800C3 6 5 4 7.600 4c1.900 0 3.500 1 4.400 2.600C12.900 5 14.500 4 16.400 4 19 4 21 6 21 8.800c0 6.200-9 11.700-9 11.700z"/>'});
Object.assign(T,{platform:["انتخاب سکو","اختر المنصة","Choose platform"]});
Object.assign(T,{tg:["تلگرام","تيليجرام","Telegram"],mail:["ایمیل","البريد الإلكتروني","Email"],msStore:["دریافت از استور","احصل عليه من المتجر","Get it from the Store"],paypalD:["پرداخت با حساب PayPal","الدفع بحساب PayPal","Pay with PayPal"],otherPay:["راه دیگر پرداخت","طريقة دفع أخرى","Another way to pay"],otherPayD:["در تلگرام پیام دهید تا هماهنگ کنیم.","راسلني على تيليجرام لنتفق.","Message me on Telegram to arrange it."]});
T.g3b=["فایل EXE را دانلود و اجرا کنید، یا برنامه را از Microsoft Store نصب کنید.","نزّل ملف EXE وشغّله، أو ثبّت التطبيق من Microsoft Store.","Download and run the EXE file, or install the app from Microsoft Store."];
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const load=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const L=["fa","ar","en"],NATIVE=["فارسی","العربية","English"],NAMES=[["فارسی","الفارسية","Persian"],["عربی","العربية","Arabic"],["انگلیسی","الإنجليزية","English"]];
let lp=load("lang","en"),th=load("theme","auto"),l=2;
const svg=d=>`<svg class="oi" viewBox="0 0 24 24">${d}</svg>`;
const TI={light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',auto:'<circle cx="12" cy="12" r="8"/><path fill="currentColor" d="M12 4a8 8 0 010 16z"/>',dark:'<path d="M20 14.500A8 8 0 019.500 4a8 8 0 1010.500 10.500z"/>'};
const opt=(v,on,icon,name,sub)=>`<button class="row opt" role="radio" aria-checked="${on}" data-v="${v}">${icon}<div>${name}${sub?`<small>${sub}</small>`:""}</div>${on?svg('<path class="ok" d="m5 12 5 5 9-10"/>'):""}</button>`;
function paint(){
  const _i=L.indexOf((navigator.language||"").slice(0,2)),sys=_i<0?2:_i;
  l=lp==="auto"?sys:Math.max(0,L.indexOf(lp));
  const r=document.documentElement;r.lang=L[l];r.dir=l==2?"ltr":"rtl";r.dataset.theme=th;
  $$("[data-i]").forEach(e=>e.textContent=T[e.dataset.i][l]);
  $$("[data-al]").forEach(e=>e.setAttribute("aria-label",T[e.dataset.al][l]));
  $$("[data-ph]").forEach(e=>{e.placeholder=T[e.dataset.ph][l];e.setAttribute("aria-label",e.placeholder)});
  if($("#themeName"))$("#themeName").textContent=T[th][l];
  if($("#langName")){$("#langName").textContent=(lp==="auto"?T.system[l]+" · ":"")+NATIVE[l];$("#langName").lang=L[l]}
  if($("#themes"))$("#themes").innerHTML=["light","auto","dark"].map(v=>opt(v,th===v,svg(TI[v]),T[v][l])).join("");
  if($("#langs"))$("#langs").innerHTML=opt("auto",lp==="auto","",T.system[l]+` · <span lang="${L[sys]}">${NATIVE[sys]}</span>`)+L.map((v,i)=>opt(v,lp===v,"",NAMES[i][l],`<span lang="${v}">${NATIVE[i]}</span>`)).join("");
  const d=$("[data-doc]");
  if(d){const u=LINKS.contact;d.innerHTML=`<small class="muted">${d.dataset.doc==="adhkar"?["آخرین به‌روزرسانی: ۲۴ دسامبر ۲۰۲۶","آخر تحديث: ٢٤ ديسمبر ٢٠٢٦","Last updated: 24 December 2026"][l]:T.updated[l]}</small>`+D[d.dataset.doc].map(([h,p])=>`<h3>${h[l]}</h3><p>${p[l]}</p>`).join("")+`<h3>${T.contact[l]}</h3><p><a class="lnk" href="${u}" target="_blank" rel="noopener">${T.tg[l]}: <bdi>@YBAKHTIAR</bdi></a><br><a class="lnk" href="${LINKS.email}"><bdi>mail@yaser.tr</bdi></a></p>`}
  const p=document.body.dataset.page,t=p==="index"?"":T[{support:"support",azkar:"a1",quran:"a2",apps:"apps",attendance:"attName",monabbeh:"mnb",arabiati:"arb",how:"how",settings:"set",appearance:"look",language:"lang",contact:"reach"}[p]||p][l];
  document.title=t?t+" | "+T.brand[l]:T.brand[l]+" | Yaser.tr";
}
let closeMenus=()=>{};
// نوار پایین موبایل و منوی «بیشتر»
(()=>{
  const p=document.body.dataset.page.replace(/^(azkar|quran|attendance|monabbeh|arabiati)$/,"apps");
  const line={index:'<path d="m3 11 9-7 9 7M5.5 9.5V20h13V9.5M10 20v-6h4v6"/>',apps:'<path d="M12 3 4 7.5v9L12 21l8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',how:'<path d="M5 20v-6M12 20V4M19 20V10"/>',language:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18"/>',more:'<path stroke-width="3.4" d="M5 12h.01M12 12h.01M19 12h.01"/>'};
  const col={index:"#0a84ff",apps:"#a550d8",how:"#33c25a",language:"#ff9a0a",more:"#8b8b91"};
  const inMore=["appearance","terms","privacy","legal","settings","support","contact"];
  const item=(id,href,key)=>`<a href="${href}" style="--tc:${col[id]}"${p===id?' class="on" aria-current="page"':""}><svg viewBox="0 0 24 24" aria-hidden="true">${line[id]}</svg><span data-i="${key}"></span></a>`;
  const link=(href,c,ic,key)=>`<a ${href}><span class="ic ${c}" data-ic="${ic}"></span><span data-i="${key}"></span></a>`;
  const page=(id,c,ic,key)=>link(`href="${id}.html"${p===id?' class="on" aria-current="page"':""}`,c,ic,key);
  document.body.insertAdjacentHTML("beforeend",
    `<div class="sheet" id="sheet" hidden>${page("settings","p","gear","set")}${page("support","o","heart","support")}${page("appearance","b","theme","look")}${page("terms","gray","doc","terms")}${page("privacy","g","lock","privacy")}${page("legal","p","info","legal")}${link('data-link="contact"',"o","chat","talk")}</div>`+
    `<nav class="tabbar">${item("index","index.html","home")}${item("apps","apps.html","apps")}${item("how","how.html","how")}${item("language","language.html","lang")}<button type="button" id="moreBtn" style="--tc:${col.more}" aria-controls="sheet" aria-expanded="false"${inMore.includes(p)?' class="on"':""}><svg viewBox="0 0 24 24" aria-hidden="true">${line.more}</svg><span data-i="more"></span></button></nav>`);
  const b=$("#moreBtn"),s=$("#sheet");
  const scrim=document.createElement("div");scrim.className="scrim";scrim.hidden=true;document.body.append(scrim);
  const open=v=>{s.hidden=!v;b.setAttribute("aria-expanded",v);sync()};
  const sync=()=>{scrim.hidden=s.hidden&&!$(".bar details").open};
  const closeAll=()=>{$(".bar details").open=false;open(false)};
  $(".bar details").addEventListener("toggle",sync);
  scrim.onclick=closeAll;
  closeMenus=closeAll;
  b.onclick=()=>open(s.hidden);
  document.addEventListener("pointerdown",e=>{if(e.target!==scrim&&!s.contains(e.target)&&!b.contains(e.target)&&!$(".bar details").contains(e.target))closeAll()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});
})();
const lb=document.createElement("dialog");lb.id="lb";lb.innerHTML='<img alt=""><button type="button" data-ph="close">×</button>';document.body.append(lb);lb.onclick=()=>lb.close();
$("main").insertAdjacentHTML("afterend",`<footer><a href="support.html" data-i="support"></a><p>© ${new Date().getFullYear()} <span data-i="brand"></span>. <span data-i="rights"></span></p></footer>`);
function filter(sel,t){$$(sel).forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(t.trim().toLowerCase()))}
const TRAIL={apps:["apps"],azkar:["apps","a1"],quran:["apps","a2"],attendance:["apps","useful","attName"],monabbeh:["apps","bots","mnb"],arabiati:["apps","bots","arb"],how:["how"],support:["support"],settings:["set"],appearance:["set","look"],language:["set","lang"],contact:["set","reach"],terms:["set","terms"],privacy:["set","privacy"],legal:["set","legal"]};
const HREF={apps:"apps.html",set:"settings.html",useful:"apps.html",bots:"apps.html"};
function crumbs(pg){
  const t=TRAIL[pg],box=$("main .page");if(!t||!box)return;
  box.querySelector(".crumbs")?.remove();
  const sep='<svg class="ch" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  box.insertAdjacentHTML("afterbegin",`<nav class="crumbs"><a href="index.html" data-i="home"></a>${t.map((k,i)=>sep+(i<t.length-1?`<a href="${HREF[k]}" data-i="${k}"></a>`:`<b data-i="${k}" aria-current="page"></b>`)).join("")}</nav>`);
}
function setup(){
  crumbs(document.body.dataset.page);
  const pg=document.body.dataset.page,isApp=["azkar","quran","attendance","monabbeh","arabiati"].includes(pg),sec=isApp?"apps":pg;
  $$("[data-ic]").forEach(e=>e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${I[e.dataset.ic]}</svg>`);
  $$("[data-bi]").forEach(e=>e.innerHTML=BI[e.dataset.bi]);
  $$("[data-pay]").forEach(a=>a.hidden=!LINKS[a.dataset.link]);
  $$("[data-link]").forEach(a=>{const u=LINKS[a.dataset.link];if(!u)return a.setAttribute("aria-disabled","true");a.href=u;if(/^https?:/.test(u)){a.target="_blank";a.rel="noopener"}});
  const inSet=["appearance","language","terms","privacy","legal","contact"].includes(pg);
  $$(".tab[href]").forEach(a=>{const h=a.getAttribute("href");a.classList.toggle("on",h===sec+".html"||(h==="settings.html"&&inSet))});
  $$(".tabbar a,.sheet a[href]").forEach(a=>{const on=a.getAttribute("href")===sec+".html";a.classList.toggle("on",on);on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});
  $("#moreBtn").classList.toggle("on",["appearance","terms","privacy","legal","settings","support","contact"].includes(pg));
  const ns=$("#navsearch");ns.hidden=pg==="index";ns.querySelector("input").value="";
  paint();
  const q=$("#q"),v=new URLSearchParams(location.search).get("q");if(q&&v){q.value=v;filter(".item",v)}
}
let seq=0;
const pages=new Map();
function fetchPage(url){
  const k=new URL(url,location.href);k.search=k.hash="";
  if(!pages.has(k.href))pages.set(k.href,fetch(k.href).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(e=>{pages.delete(k.href);throw e}));
  return pages.get(k.href);
}
async function go(url,push,y=0){
  const n=++seq;
  try{
    const doc=new DOMParser().parseFromString(await fetchPage(url),"text/html"),m=doc.querySelector("main");
    if(n!==seq)return;if(!m)throw 0;
    const swap=()=>{
      if(push){history.replaceState({y:scrollY},"");history.pushState(null,"",url)}
      $("main").replaceWith(m);document.body.dataset.page=doc.body.dataset.page;
      setup();scrollTo(0,y);
    };
    swap();
  }catch(e){push?location.assign(url):location.reload()}
}
if(location.protocol!=="file:")addEventListener("load",()=>["index","apps","how","azkar","quran","attendance","monabbeh","arabiati","settings","appearance","language","support","contact","terms","privacy","legal"].forEach(p=>fetchPage(p+".html").catch(()=>{})));
history.scrollRestoration="manual";
addEventListener("popstate",e=>go(location.href,false,e.state?.y));
document.addEventListener("click",e=>{
  const c=x=>e.target.closest(x);let t;
  if(t=c("#themes [data-v]")){th=t.dataset.v;save("theme",th);paint()}
  else if(t=c("#langs [data-v]")){lp=t.dataset.v;save("lang",lp);$("#find").value="";paint()}
  else if(t=c("[data-os]")){$$("[data-os]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.os===t.dataset.os));$$("[data-p]").forEach(x=>x.hidden=x.dataset.p!==t.dataset.os)}
  else if(t=c(".strip button")){const i=t.querySelector("img"),v=lb.querySelector("img");v.src=i.src;v.alt=i.alt;lb.showModal()}
  else if(t=c("a[href]")){
    const u=new URL(t.href);
    if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||t.target||u.hash||u.origin!==location.origin||location.protocol==="file:"||!/(\/|\.html)$/.test(u.pathname))return;
    e.preventDefault();closeMenus();
    if(u.href!==location.href)go(u.href,true);
  }
});
document.addEventListener("input",e=>{const i=e.target;if(i.id==="find")filter("#langs .row",i.value);if(i.id==="q")filter(".item",i.value)});
$("#navsearch input").onkeydown=e=>{if(e.key!=="Enter")return;const u="index.html?q="+encodeURIComponent(e.target.value);location.protocol==="file:"?location.assign(u):go(new URL(u,location.href).href,true)};
setup();
