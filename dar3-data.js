/* درع — البيانات: الأنظمة، المخاطر، المهام، السياسات، الأدوات، المؤشرات.
   كل التكاليف تقديرية للسوق المصري (جنيه) ومحتاجة عرض سعر فعلي. */
var D = {};

D.meta = {
  version: '1.0',
  title: 'درع',
  sub: 'خطة أمن سيبراني وذكاء اصطناعي على مقاسك',
  currency: 'ج.م',
  disclaimer: 'كل الأرقام هنا تقديرات مبدئية للسوق المصري، مش عروض سعر. اطلب عرض سعر مكتوب من مزوّد قبل أي التزام.'
};

D.userTypes = [
  { id: 'ind', name: 'فرد', icon: '👤', hint: 'شخص بيشتغل لنفسه أو فريلانسر' },
  { id: 'sme', name: 'شركة صغيرة', icon: '🏢', hint: 'من ٢ لـ ٥٠ شخص' },
  { id: 'edu', name: 'مدرسة أو جامعة', icon: '🎓', hint: 'بيانات طلبة وأولياء أمور' },
  { id: 'gov', name: 'جهة حكومية', icon: '🏛️', hint: 'خدمات عامة والتزامات أعلى' },
  { id: 'train', name: 'مركز تدريب', icon: '📚', hint: 'قاعات، مشتركين، واي فاي عام' }
];

D.sectors = ['خدمات', 'تجارة إلكترونية', 'صحة', 'تعليم', 'تصنيع', 'مالي أو محاسبة', 'حكومي', 'غير ذلك'];

D.sizeDevices = [
  { id: 'd1', name: '١ – ٥ أجهزة', n: 3 },
  { id: 'd2', name: '٦ – ٢٠ جهاز', n: 13 },
  { id: 'd3', name: '٢١ – ٥٠ جهاز', n: 35 },
  { id: 'd4', name: '٥١ – ٢٠٠ جهاز', n: 110 },
  { id: 'd5', name: 'أكثر من ٢٠٠', n: 260 }
];
D.sizeUsers = [
  { id: 'u1', name: '١ – ٥ مستخدمين', n: 3 },
  { id: 'u2', name: '٦ – ٢٠ مستخدم', n: 12 },
  { id: 'u3', name: '٢١ – ٥٠ مستخدم', n: 35 },
  { id: 'u4', name: '٥١ – ٢٠٠ مستخدم', n: 100 },
  { id: 'u5', name: 'أكثر من ٢٠٠', n: 250 }
];

D.systems = [
  { id: 'gmail', name: 'Gmail أو Google Workspace', icon: '✉️', hint: 'بريد وديسك جوجل' },
  { id: 'm365', name: 'Microsoft 365', icon: '🪟', hint: 'Outlook و Teams و OneDrive' },
  { id: 'wordpress', name: 'ووردبريس', icon: '🌐', hint: 'موقع أو متجر على ووردبريس' },
  { id: 'server', name: 'سيرفر محلي', icon: '🖥️', hint: 'سيرفر أو NAS جوه المكتب' },
  { id: 'cloud', name: 'كلاود', icon: '☁️', hint: 'Drive أو OneDrive أو S3' },
  { id: 'whatsapp', name: 'واتساب للأعمال', icon: '💬', hint: 'رقم العمل والتواصل مع العملاء' },
  { id: 'payments', name: 'نظام دفع', icon: '💳', hint: 'فيزا أو محفظة أو تحويل' },
  { id: 'cctv', name: 'كاميرات IP', icon: '📷', hint: 'كاميرات على نفس الشبكة' },
  { id: 'wifi', name: 'شبكة Wi-Fi عامة', icon: '📶', hint: 'بتدي واي فاي للزوار' }
];

D.concerns = [
  { id: 'phish', name: 'تصيّد', icon: '🎣', hint: 'إيميلات ورسايل بتخدع الفريق' },
  { id: 'ransom', name: 'فدية', icon: '🔒', hint: 'ملفات مشفّرة ومطلب دفع' },
  { id: 'leak', name: 'تسريب بيانات', icon: '📤', hint: 'بيانات عملاء أو ملفات تطلع بره' },
  { id: 'account', name: 'اختراق حسابات', icon: '🔑', hint: 'حد يدخل على إيميل أو حسابك' },
  { id: 'fake', name: 'مواقع مزيّفة', icon: '🎭', hint: 'حد ينتحل اسمك أو اسم متجرك' },
  { id: 'ai', name: 'هجمات AI', icon: '🤖', hint: 'أدوات AI تسرّب بيانات أو محتوى مزيف' },
  { id: 'unknown', name: 'مش عارف', icon: '❓', hint: 'رتب لي الأولويات وأنا أمشي' }
];

D.budgets = [
  { id: 'b0', name: 'أقل من ٥٬٠٠٠ ج.م', cap: 5000 },
  { id: 'b1', name: '٥٬٠٠٠ – ١٥٬٠٠٠ ج.م', cap: 15000 },
  { id: 'b2', name: '١٥٬٠٠٠ – ٥٠٬٠٠٠ ج.م', cap: 50000 },
  { id: 'b3', name: 'أكثر من ٥٠٬٠٠٠ ج.م', cap: 200000 },
  { id: 'b4', name: 'مش محدد لسه', cap: 0 }
];

D.durations = [
  { id: 'm1', name: 'شهر واحد', days: 30 },
  { id: 'm3', name: '٣ شهور', days: 90 },
  { id: 'm12', name: 'سنة', days: 365 }
];

D.experience = [
  { id: 'e0', name: 'مبتدئ', hint: 'مش متأكد من الأساسيات' },
  { id: 'e1', name: 'متوسط', hint: 'بعرف أعمل إعدادات بسيطة' },
  { id: 'e2', name: 'متقدم', hint: 'بتعامل مع الشبكات والسيرفرات' }
];

/* ===== المخاطر =====
   l = احتمال ١-٥، i = تأثير ١-٥، sys = الأنظمة المرتبطة (all = أي حد)، con = القلق المرتبط */
D.risks = [
  { id: 'r_pass', title: 'كلمات مرور ضعيفة أو متكررة', why: 'نفس كلمة المرور على أكتر من حساب؛ لو واحد اتكشف، الباقي يقع معاه.', sys: ['all'], con: ['account'], l: 4, i: 3 },
  { id: 'r_2fa', title: 'حسابات حساسة بدون تحقق بخطوتين', why: 'كلمة مرور لوحدها مش كفاية؛ أغلب حالات الاستيلاء على الحسابات بتتوقف بخطوة تانية.', sys: ['gmail', 'm365', 'cloud', 'wordpress', 'server', 'payments', 'whatsapp'], con: ['account'], l: 4, i: 5 },
  { id: 'r_phish', title: 'تصيّد عبر البريد أو الرسايل', why: 'رسالة مقنعة بتخلي حد يدوس لينك أو يفتح ملف، والضرر بيبدأ من جهازه.', sys: ['gmail', 'm365', 'whatsapp'], con: ['phish'], l: 4, i: 3 },
  { id: 'r_bec', title: 'اختراق بريد العمل واستغلاله ضد عملائك', why: 'المهاجم بيقرأ المحادثات ويبعت بدالك طلبات تحويل أو فواتير معدّلة.', sys: ['gmail', 'm365'], con: ['account', 'fake'], l: 3, i: 5 },
  { id: 'r_spoof', title: 'انتحال نطاق بريدك (Spoofing)', why: 'من غير SPF و DKIM و DMARC، أي حد يقدر يبعت إيميل يبان من عندك.', sys: ['gmail', 'm365'], con: ['fake', 'phish'], l: 3, i: 3 },
  { id: 'r_ransom', title: 'فدية تشفّر الملفات', why: 'ملف مرفق أو سيرفر مكشوف بيقفل ملفاتك ويطلب فلوس. الرجوع للنسخة هو الفرق بين يوم أزمة وشهر.', sys: ['server', 'cloud', 'm365', 'wordpress'], con: ['ransom'], l: 3, i: 5 },
  { id: 'r_backup', title: 'نسخة احتياطية غير موجودة أو مش متجرّبة', why: 'نسخة مش مجرّب استرجاعها = نسخة مش موجودة. أغلب اللي دفعوا فدية كان عندهم نسخة بايظة.', sys: ['all'], con: ['ransom', 'leak'], l: 3, i: 5 },
  { id: 'r_wp_plugin', title: 'ثغرة في إضافة أو قالب ووردبريس قديم', why: 'أغلب اختراقات ووردبريس بتيجي من إضافة متروكة، مش من ووردبريس نفسه.', sys: ['wordpress'], con: ['account', 'ransom'], l: 4, i: 4 },
  { id: 'r_wp_login', title: 'محاولات دخول متكررة على لوحة ووردبريس', why: 'wp-login و xmlrpc بيستقبلوا آلاف المحاولات يوميًا من بوتات آلية.', sys: ['wordpress'], con: ['account'], l: 4, i: 2 },
  { id: 'r_server_patch', title: 'سيرفر محلي بدون تحديثات أمنية', why: 'نظام أو خدمة قديمة على السيرفر = باب مفتوح، وأغلب الهجمات بتستغل ثغرات معروفة ومتصلّحة.', sys: ['server'], con: ['ransom', 'account'], l: 4, i: 5 },
  { id: 'r_exposed', title: 'لوحات إدارة ومنافذ مكشوفة على الإنترنت', why: 'لوحة تحكم أو RDP أو كاميرا مفتوحة للعالم بتتفحص آليًا خلال ساعات من ظهورها.', sys: ['server', 'cctv'], con: ['account'], l: 3, i: 5 },
  { id: 'r_cctv', title: 'كاميرات IP بإعدادات المصنع', why: 'كاميرا بكلمة مرور افتراضية ممكن تتشاف من بره الشبكة، وده تسريب مباشر للخصوصية.', sys: ['cctv'], con: ['leak'], l: 4, i: 3 },
  { id: 'r_wifi_guest', title: 'شبكة الزوار على نفس شبكة العمل', why: 'زائر أو جهاز مصاب على نفس الشبكة يقدر يوصل لأجهزة الموظفين والطابعات والسيرفر.', sys: ['wifi'], con: ['account', 'ransom'], l: 4, i: 2 },
  { id: 'r_wifi_fake', title: 'شبكة واي فاي مزيّفة (Evil Twin)', why: 'شبكة باسم قريب من اسمك بتخلي الناس تدخل بياناتها عندها، خصوصًا في الكافيهات والقاعات.', sys: ['wifi', 'gmail', 'm365'], con: ['phish', 'fake'], l: 3, i: 3 },
  { id: 'r_payment_fraud', title: 'احتيال دفع أو استرداد', why: 'طلب استرداد مزيف أو لينك دفع معدّل بيخلي الفلوس تطلع بدل ما تدخل.', sys: ['payments'], con: ['fake'], l: 3, i: 5 },
  { id: 'r_pci', title: 'بيانات كروت متخزنة أو متبادلة بشكل غير آمن', why: 'أرقام كروت على واتساب أو إكسل أو سيرفر بتحمّلك مسؤولية كبيرة ومخالفة لمعايير الدفع.', sys: ['payments'], con: ['leak'], l: 3, i: 5 },
  { id: 'r_share', title: 'روابط مشاركة كلاود مفتوحة للجميع', why: 'رابط anyone-with-link بيتنقل في المحادثات ويبقى مفتوح للأبد من غير ما حد ياخد باله.', sys: ['cloud', 'm365', 'gmail'], con: ['leak'], l: 3, i: 3 },
  { id: 'r_wa_takeover', title: 'الاستيلاء على واتساب الأعمال', why: 'كود تحقق بيتبعت لموظف، وبعد دقايق الرقم كله بيتحول للمهاجم ويبعت لعملائك.', sys: ['whatsapp'], con: ['account', 'phish'], l: 4, i: 3 },
  { id: 'r_wa_leak', title: 'بيانات عملاء متسيبة في واتساب', why: 'صور بطاقات وصور هوية ومحادثات على موبايلات شخصية بدون نسخة ولا صلاحية محددة.', sys: ['whatsapp'], con: ['leak'], l: 3, i: 3 },
  { id: 'r_fake_site', title: 'موقع أو إعلان ينتحل اسمك', why: 'صفحة مزيّفة أو إعلان ممول باسمك بياخد عملاءك وبيضر السمعة، وممكن ياخد بياناتهم.', sys: ['wordpress', 'payments'], con: ['fake'], l: 3, i: 3 },
  { id: 'r_ai_leak', title: 'بيانات عملاء بتتحط في أدوات AI عامة', why: 'لصق عقد أو بيانات عميل في شات AI عام معناه إنها طلعت على سيرفر حد تاني.', sys: ['all'], con: ['ai', 'leak'], l: 4, i: 4 },
  { id: 'r_ai_shadow', title: 'أدوات AI غير معتمدة (Shadow AI)', why: 'كل واحد بيجرب أداة لوحده، والمخرجات بتترجع للشغل من غير مراجعة ولا سجل.', sys: ['all'], con: ['ai'], l: 4, i: 2 },
  { id: 'r_ai_deepfake', title: 'انتحال صوت أو صورة بالـ AI', why: 'مكالمة بصوت مديرك أو فيديو قصير ممكن يخلي حد يحوّل فلوس أو يغيّر بيانات.', sys: ['all'], con: ['ai', 'fake'], l: 3, i: 4 },
  { id: 'r_ai_prompt', title: 'هندسة أوامر ضد أدوات AI بتستخدمها', why: 'محتوى أو ملف بيخلي الأداة تتصرف غلط أو تفشي بيانات جواها.', sys: ['all'], con: ['ai'], l: 2, i: 3 },
  { id: 'r_device', title: 'أجهزة موظفين بدون قفل أو تشفير', why: 'لابتوب مسروق بدون تشفير = كل الملفات والبريد في إيد حد تاني.', sys: ['all'], con: ['leak'], l: 3, i: 3 },
  { id: 'r_offboard', title: 'حسابات موظفين سابقين لسه شغالة', why: 'حساب قديم نشط بيبقى مدخل صامت ومحدش بيسأل عنه.', sys: ['all'], con: ['account'], l: 3, i: 3 },
  { id: 'r_incident', title: 'مفيش خطة استجابة للحوادث', why: 'أول ٦٠ دقيقة بتحدد حجم الخسارة، ومعرفة مين يعمل إيه بتوفر أيام.', sys: ['all'], con: ['ransom', 'leak'], l: 3, i: 5 },
  { id: 'r_aware', title: 'الفريق مش متدرب على الأمان', why: 'أغلب الحوادث بتبدأ بضغطة من شخص مش عارف إنها خطر؛ التدريب أرخص إجراء عندك.', sys: ['all'], con: ['phish', 'unknown'], l: 4, i: 2 },
  { id: 'r_assets', title: 'مفيش حصر للأجهزة والحسابات', why: 'اللي مش محسوب مش محمي؛ وأول سؤال في أي حادثة: إيه اللي عندنا أصلًا؟', sys: ['all'], con: ['unknown'], l: 3, i: 2 }
];

/* ===== المهام =====
   phase: 30 | 60 | 90 ، effort: ساعات تقديرية، cost: تكلفة أساسية تقديرية بالجنيه، perDevice: زيادة لكل جهاز */
D.tasks = [
  { id: 't2fa', phase: 30, title: 'فعّل التحقق بخطوتين على كل حساب حساس', why: 'أسرع إجراء بيقفل أغلب محاولات الاستيلاء على الحساب.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'مفيش دخول لحسابك بكلمة مرور مسروقة لوحدها.', tools: ['gauth', 'msauth', 'aegis', 'yubikey'], risks: ['r_2fa', 'r_bec'], policy: 'p_2fa' },
  { id: 'tpm', phase: 30, title: 'ركّب مدير كلمات مرور وغيّر الكلمات المكشوفة', why: 'مدير كلمات مرور بيشيل التكرار والتخمين، وبيكشف الكلمات المسرّبة.', owner: 'أنا', effort: 3, cost: 0, perDevice: 0, outcome: 'كلمة مرور فريدة لكل حساب، ومراجعة واحدة للمكشوف.', tools: ['bitwarden', 'keepassxc', 'kpdx', 'hibp', 'hibppw'], risks: ['r_pass'], policy: 'p_pass' },
  { id: 'tbak', phase: 30, title: 'اعمل أول نسخة احتياطية ٣-٢-١ وجرّب استرجاعها', why: 'نسخة مش مجرّبة مش نسخة. جرّب ترجّع ملف واحد النهاردة.', owner: 'أنا', effort: 4, cost: 400, perDevice: 15, outcome: 'نسخة تلقائية يومية + نسخة بره المكتب + استرجاع مجرّب.', tools: ['duplicati', 'restic', 'takeout', 'acronis', 'gdrive'], risks: ['r_backup', 'r_ransom'], policy: 'p_backup' },
  { id: 'tlock', phase: 30, title: 'قفل شاشة تلقائي وتشفير الأجهزة', why: 'جهاز مسروق بدون تشفير = كل ملفاتك في إيد حد تاني.', owner: 'الجميع', effort: 2, cost: 0, perDevice: 0, outcome: 'كل جهاز مقفول بعد ٥ دقايق ومشفّر بالكامل.', tools: ['bitlocker', 'veracrypt'], risks: ['r_device'], policy: 'p_device' },
  { id: 'tusers', phase: 30, title: 'راجع المستخدمين والصلاحيات واشيل الحسابات القديمة', why: 'الحساب المنسي هو أسهل باب لدخول.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'قايمة محدثة بمين له حق الدخول على إيه.', tools: ['hibpdomain'], risks: ['r_offboard'], policy: 'p_pass' },
  { id: 'twa', phase: 30, title: 'أمّن واتساب الأعمال', why: 'التحقق بخطوتين ومراجعة الأجهزة المرتبطة بيقفلوا أشهر طريقة استيلاء.', owner: 'أنا', effort: 1, cost: 0, perDevice: 0, outcome: 'رقم العمل محمي، ومفيش أجهزة مجهولة مرتبطة.', tools: ['wasec', 'wafaq', 'wabiz'], risks: ['r_wa_takeover', 'r_wa_leak'], policy: 'p_2fa' },
  { id: 'tdmarc', phase: 30, title: 'ظبط SPF و DKIM و DMARC على نطاقك', why: 'ده اللي بيمنع أي حد يبعت إيميل يبان من عندك.', owner: 'مزود الخدمة', effort: 2, cost: 0, perDevice: 0, outcome: 'انتحال بريدك بيتفلتر تلقائيًا.', tools: ['mxtoolbox', 'dmarcian', 'mailtester', 'gsuitecheck', 'mssecurescore'], risks: ['r_spoof', 'r_phish'], policy: 'p_pass' },
  { id: 'taware', phase: 30, title: 'جلسة توعية ٤٥ دقيقة + اختبار تصيّد', why: 'الفريق هو خط الدفاع الأول، والتدريب أرخص إجراء عندك.', owner: 'أنا', effort: 3, cost: 0, perDevice: 0, outcome: 'الفريق بيعرف يبلّغ عن رسالة مشبوهة بدل ما يدوس.', tools: ['phishquiz', 'ouch', 'stopthink', 'netacad', 'safebrowsing'], risks: ['r_aware', 'r_phish'], policy: 'p_incident' },
  { id: 'tpol', phase: 30, title: 'اعتمد سياسة كلمات المرور والتحقق بخطوتين', why: 'السياسة المكتوبة بتحوّل العادات الشخصية لالتزام على الشركة.', owner: 'أنا', effort: 1, cost: 0, perDevice: 0, outcome: 'سياسة موقّعة وموزّعة على الجميع.', tools: ['nist63'], risks: ['r_pass', 'r_2fa'], policy: 'p_pass' },
  { id: 'tcctv', phase: 30, title: 'أمّن كاميرات IP', why: 'كلمة مرور المصنع والمنفذ المفتوح بيخلوا الكاميرا تتشاف من الإنترنت.', owner: 'مزود الخدمة', effort: 3, cost: 700, perDevice: 60, outcome: 'كاميرات مشفّرة ومحدّثة ومش مكشوفة للإنترنت.', tools: ['hiksec', 'censys', 'ncscdev'], risks: ['r_cctv', 'r_exposed'], policy: 'p_device' },
  { id: 'tupdate', phase: 30, title: 'حدّث كل الأجهزة والأنظمة', why: 'أغلب الهجمات بتستغل ثغرات معروفة ومتصلّحة من شهور.', owner: 'الجميع', effort: 3, cost: 0, perDevice: 0, outcome: 'مفيش جهاز بنظام قديم بلا تحديثات.', tools: ['nvd', 'virustotal', 'clamav', 'ncscdev'], risks: ['r_server_patch', 'r_wp_plugin'], policy: 'p_device' },
  { id: 'twifi', phase: 30, title: 'افصل شبكة الزوار عن شبكة العمل', why: 'الزائر على نفس شبكتك يقدر يوصل لأجهزتك.', owner: 'مزود الخدمة', effort: 2, cost: 800, perDevice: 0, outcome: 'شبكتين منفصلتين، الزوار معزولين تمامًا.', tools: ['pfsense', 'opnsense'], risks: ['r_wifi_guest'], policy: 'p_device' },
  { id: 'tai_rule', phase: 30, title: 'قاعدة AI: إيه اللي ممنوع يتحط في أدوات AI', why: 'لصق بيانات عميل في شات عام معناه إنها طلعت بره.', owner: 'أنا', effort: 1, cost: 0, perDevice: 0, outcome: 'قايمة واضحة للممنوع والمباح، معلّقة للجميع.', tools: ['genai', 'nistai', 'hit'], risks: ['r_ai_leak', 'r_ai_shadow'], policy: 'p_ai' },
  { id: 'tir', phase: 30, title: 'اكتب خطة استجابة للحوادث في صفحة واحدة', why: 'أول ٦٠ دقيقة هي اللي بتحدد حجم الخسارة.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'كل واحد عارف يعمل إيه ويكلم مين لو حصلت حادثة.', tools: ['nistir', 'ncscir'], risks: ['r_incident'], policy: 'p_incident' },
  { id: 'tcloud_auto', phase: 30, title: 'شغّل النسخ التلقائي على الكلاود', why: 'OneDrive أو Drive بيعملوا نسخة لحظية من ملفات الشغل.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'ملفات الشغل موجودة في نسختين على الأقل تلقائيًا.', tools: ['gdrive', 'onedrive'], risks: ['r_backup'], policy: 'p_backup' },
  { id: 'tpatch_cycle', phase: 60, title: 'إدارة تحديثات شهرية بموعد ثابت', why: 'التحديث العشوائي بيتنسي؛ موعد شهري بيمنع التراكم.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'سجل تحديثات شهري معروف للجميع.', tools: ['nvd'], risks: ['r_server_patch', 'r_wp_plugin'], policy: 'p_device' },
  { id: 'twp_clean', phase: 60, title: 'نضّف إضافات ووردبريس واحذف المتروك', why: 'الإضافات القديمة هي المدخل الأول لاختراق المواقع.', owner: 'مزود الخدمة', effort: 2, cost: 0, perDevice: 0, outcome: 'قايمة إضافات قصيرة ومحدّثة ومعروفة المصدر.', tools: ['wphard', 'wpscan', 'wpdev'], risks: ['r_wp_plugin'], policy: 'p_device' },
  { id: 'twp_guard', phase: 60, title: 'حماية تسجيل الدخول وواجهة الموقع', why: 'WAF وتسجيل دخول محمي بيوقفوا البوتات قبل ما توصل للنظام.', owner: 'مزود الخدمة', effort: 2, cost: 500, perDevice: 0, outcome: 'محاولات الدخول الآلية متقفلة، والموقع خلف حماية.', tools: ['cloudflare', 'cfzt', 'letsencrypt', 'ssllabs'], risks: ['r_wp_login', 'r_wp_plugin', 'r_fake_site'], policy: 'p_device' },
  { id: 'tpm_team', phase: 60, title: 'مدير كلمات مرور للفريق بمشاركة آمنة', why: 'كلمات مشتركة في واتساب أو إكسل بتضيع وتتنسى.', owner: 'أنا', effort: 1, cost: 900, perDevice: 0, outcome: 'خزنة واحدة للفريق مع صلاحيات وسجل.', tools: ['bitwardenp', 'onepass', 'protonpass'], risks: ['r_pass', 'r_offboard'], policy: 'p_pass' },
  { id: 'tfw', phase: 60, title: 'جدار حماية ومراقبة أساسية للشبكة', why: 'الفايروول بيقلل سطح الهجوم ويسجل مين بيحاول.', owner: 'مزود الخدمة', effort: 4, cost: 2500, perDevice: 0, outcome: 'قواعد واضحة للداخل والخارج + لوجات قابلة للمراجعة.', tools: ['pfsense', 'opnsense'], risks: ['r_exposed', 'r_wifi_guest', 'r_ransom'], policy: 'p_device' },
  { id: 'tbak_enc', phase: 60, title: 'شفّر النسخ وخزّنها بره المكان', why: 'نسخة في نفس المكتب بتضيع مع نفس الحادثة.', owner: 'أنا', effort: 3, cost: 1200, perDevice: 0, outcome: 'نسخة مشفّرة عند مكان تاني، ومفتاحها محفوظ بأمان.', tools: ['restic', 'duplicati', 'veracrypt'], risks: ['r_backup', 'r_ransom'], policy: 'p_backup' },
  { id: 'tvpn2fa', phase: 60, title: 'وصول عن بُعد للسيرفر بـ VPN وتحقق بخطوتين', why: 'فتح منفذ إدارة للإنترنت أخطر من أي ثغرة برمجية.', owner: 'مزود الخدمة', effort: 2, cost: 0, perDevice: 0, outcome: 'مفيش لوحة إدارة مكشوفة؛ الدخول من خلال VPN فقط.', tools: ['wireguard', 'cfzt', '1dot1'], risks: ['r_exposed', 'r_server_patch'], policy: 'p_device' },
  { id: 'tpay_rule', phase: 60, title: 'فصل صلاحيات الدفع ومراجعة مزدوجة', why: 'شخص واحد بس يقدر يبعت فلوس = نقطة فشل واحدة.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'أي تحويل فوق حد معين محتاج موافقة تانية.', tools: ['pci'], risks: ['r_payment_fraud', 'r_pci'], policy: 'p_incident' },
  { id: 'tshare', phase: 60, title: 'راجع مشاركات الكلاود واقفل الروابط العامة', why: 'رابط anyone-with-link بيفضل مفتوح للأبد.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'مفيش ملف عملاء متاح للي معاه رابط.', tools: ['gdrive', 'mssecurescore'], risks: ['r_share'], policy: 'p_ai' },
  { id: 'ttrain2', phase: 60, title: 'توعية ربع سنوية + محاكاة تصيّد', why: 'التدريب مرة واحدة بينسى؛ التكرار هو اللي بيبني العادة.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'نسبة الضغط على التصيّد بتنزل كل ربع.', tools: ['phishquiz', 'ouch', 'knowbe4'], risks: ['r_aware', 'r_phish'], policy: 'p_incident' },
  { id: 'tbyod', phase: 60, title: 'سياسة أجهزة العمل والموبايلات الشخصية', why: 'من غير سياسة، بيانات الشغل بتتوزع على أجهزة محدش بيراقبها.', owner: 'أنا', effort: 1, cost: 0, perDevice: 0, outcome: 'قواعد واضحة: إيه المسموح على جهاز الشغل.', tools: ['ncscdev'], risks: ['r_device'], policy: 'p_device' },
  { id: 'tassets', phase: 60, title: 'اعمل سجل أصول: أجهزة وحسابات وأنظمة', why: 'اللي مش محسوب مش محمي.', owner: 'أنا', effort: 3, cost: 0, perDevice: 0, outcome: 'جدول واحد فيه كل جهاز وحساب ومسؤول عنه.', tools: ['grist'], risks: ['r_assets', 'r_offboard'], policy: 'p_pass' },
  { id: 'tsecrets', phase: 60, title: 'رتّب مفاتيح وأسرار الأنظمة', why: 'مفتاح API في كود أو شات = وصول مفتوح.', owner: 'مزود الخدمة', effort: 2, cost: 0, perDevice: 0, outcome: 'مفاتيح في خزنة واحدة مع تدوير دوري.', tools: ['bitwarden', 'veracrypt'], risks: ['r_ai_leak'], policy: 'p_pass' },
  { id: 'tmonitor', phase: 60, title: 'راقب توفر المواقع والخدمات', why: 'تعرف إن حاجة وقعت قبل ما عميلك يقولك.', owner: 'أنا', effort: 1, cost: 0, perDevice: 0, outcome: 'تنبيه فوري لو موقع أو خدمة وقعت.', tools: ['uptimerobot'], risks: ['r_incident'], policy: 'p_incident' },
  { id: 'tai_list', phase: 60, title: 'اعمل قايمة أدوات AI المعتمدة', why: 'Shadow AI بيحصل لما مفيش بديل معتمد.', owner: 'أنا', effort: 1, cost: 0, perDevice: 0, outcome: 'الأدوات المسموحة معروفة، والباقي محتاج موافقة.', tools: ['genai', 'atlas', 'euaia', 'msred'], risks: ['r_ai_shadow', 'r_ai_leak'], policy: 'p_ai' },
  { id: 'tdeep', phase: 60, title: 'قاعدة تحقق من الطلبات الحساسة (Callback)', why: 'صوت أو رسالة AI ممكنة تخلي حد يحوّل فلوس؛ التحقق بمكالمة بيقفلها.', owner: 'أنا', effort: 1, cost: 0, perDevice: 0, outcome: 'أي طلب تحويل بيتأكد بمكالمة على رقم معروف.', tools: ['atlas'], risks: ['r_ai_deepfake', 'r_payment_fraud'], policy: 'p_ai' },
  { id: 'tpentest', phase: 90, title: 'تقييم ثغرات أو اختبار اختراق خفيف', why: 'فحص من بره بيكشف اللي إنت مش شايفه من جوه.', owner: 'مزود الخدمة', effort: 8, cost: 7000, perDevice: 0, outcome: 'تقرير ثغرات مرتب بالأولوية وخطة إصلاح.', tools: ['wpscan', 'censys', 'urlscan', 'owasp', 'cvss'], risks: ['r_exposed', 'r_wp_plugin', 'r_server_patch'], policy: 'p_incident' },
  { id: 'tdrill', phase: 90, title: 'تمرين استرجاع كامل من النسخة', why: 'التمرين هو اللي بيحوّل النسخة لضمانة حقيقية.', owner: 'أنا', effort: 4, cost: 0, perDevice: 0, outcome: 'وقت الاسترجاع معروف ومكتوب، والنسخة مضمونة.', tools: ['restic', 'duplicati'], risks: ['r_backup', 'r_ransom'], policy: 'p_backup' },
  { id: 'tdata_class', phase: 90, title: 'صنّف بياناتك وحدد مدة الاحتفاظ', why: 'مش كل حاجة محتاجة تتحفظ للأبد؛ التصنيف بيقلل حجم الضرر.', owner: 'أنا', effort: 3, cost: 0, perDevice: 0, outcome: 'تصنيف: عام / داخلي / سري، ومدة حفظ لكل نوع.', tools: ['nistprivacy'], risks: ['r_share', 'r_wa_leak'], policy: 'p_ai' },
  { id: 'tedr', phase: 90, title: 'حماية أجهزة متقدمة (EDR) على الأجهزة المهمة', why: 'الإنتبفاير التقليدي مش بيشوف الهجمات اللي بتتصرف بهدوء.', owner: 'مزود الخدمة', effort: 3, cost: 0, perDevice: 320, outcome: 'كشف واستجابة على الأجهزة الحساسة.', tools: ['eset', 'bitdefender', 'malwarebytes'], risks: ['r_ransom', 'r_server_patch'], policy: 'p_device' },
  { id: 'tframework', phase: 90, title: 'قيس نفسك على إطار معروف (NIST CSF)', why: 'إطار بيدي تقدم قابل للقياس وسهل الشرح للعميل أو الجهة المانحة.', owner: 'مزود الخدمة', effort: 14, cost: 12000, perDevice: 0, outcome: 'تقييم فجوة وخطة تحسين لسنة قدام.', tools: ['nistcsf', 'nvd'], risks: ['r_assets', 'r_incident'], policy: 'p_incident' },
  { id: 'tmssp', phase: 90, title: 'مراقبة مُدارة (MSSP) أو SOC خارجي', why: 'المراقبة ٢٤/٧ مش واقعية داخليًا لشركة صغيرة، بس ممكن تتأجر.', owner: 'مزود الخدمة', effort: 4, cost: 4500, perDevice: 0, outcome: 'حد شايف التنبيهات ويرد عليها في وقت متفق عليه.', tools: ['uptimerobot', 'urlscan'], risks: ['r_incident'], policy: 'p_incident' },
  { id: 'ttabletop', phase: 90, title: 'سيناريو استجابة (Tabletop) مع الفريق', why: 'التمرين على الورق بيكشف الفجوات قبل حادثة حقيقية.', owner: 'الجميع', effort: 3, cost: 0, perDevice: 0, outcome: 'خطة محدثة بناء على اللي اتعلمناه من التمرين.', tools: ['ncscir'], risks: ['r_incident'], policy: 'p_incident' },
  { id: 'tannual', phase: 90, title: 'مراجعة سنوية للسياسات واعتمادها', why: 'السياسة القديمة بتبقى غير واقعية، والناس بتبطل تلتزم بيها.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'كل سياسة لها تاريخ مراجعة قادم ومسؤول.', tools: ['mcit', 'itida'], risks: ['r_assets', 'r_aware'], policy: 'p_pass' },
  { id: 'tcert', phase: 90, title: 'شهادة أو تدريب معتمد لمسؤول النظام', why: 'شخص واحد عنده الأساسيات بيوفر تكاليف استشارات متكررة.', owner: 'أنا', effort: 20, cost: 6000, perDevice: 0, outcome: 'مسؤول داخلي قادر يتعامل مع الحوادث اليومية.', tools: ['netacad', 'cyberaware'], risks: ['r_aware'], policy: 'p_incident' },
  { id: 'tkpi', phase: 90, title: 'شغّل مراجعة شهرية للمؤشرات', why: 'اللي مش بيتقاس مش بيتحسن.', owner: 'أنا', effort: 2, cost: 0, perDevice: 0, outcome: 'اجتماع شهري قصير بقرارات مكتوبة.', tools: ['grist'], risks: ['r_assets', 'r_incident'], policy: 'p_incident' }
];

/* ===== الأدوات ===== free: 1 مجاني، 0 مدفوع، 2 مجاني جزئيًا. كل اللينكات اتفحصت وبتفتح. */
D.tools = [
  { id: 'bitwarden', name: 'Bitwarden', url: 'https://bitwarden.com', free: 1, note: 'مدير كلمات مرور مفتوح المصدر، مجاني للأفراد.', tasks: ['tpm', 'tsecrets'] },
  { id: 'bitwardenp', name: 'Bitwarden Teams', url: 'https://bitwarden.com/pricing/', free: 0, note: 'خزنة مشتركة للفريق بصلاحيات وسجل.', tasks: ['tpm_team'] },
  { id: 'keepassxc', name: 'KeePassXC', url: 'https://keepassxc.org', free: 1, note: 'خزنة محلية على الكمبيوتر بدون سحابة.', tasks: ['tpm', 'tsecrets'] },
  { id: 'kpdx', name: 'KeePassDX', url: 'https://www.keepassdx.com', free: 1, note: 'نفس فكرة KeePassXC على أندرويد.', tasks: ['tpm'] },
  { id: 'onepass', name: '1Password', url: 'https://www.1password.com', free: 0, note: 'مدير كلمات مرور مدفوع بسهولة استخدام عالية.', tasks: ['tpm_team'] },
  { id: 'protonpass', name: 'Proton Pass', url: 'https://proton.me/pass', free: 2, note: 'خطة مجانية مع إخفاء الإيميلات.', tasks: ['tpm_team'] },
  { id: 'nist63', name: 'NIST SP 800-63B', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html', free: 1, note: 'المرجع العالمي لقواعد كلمات المرور والمصادقة.', tasks: ['tpol'] },
  { id: 'hibp', name: 'Have I Been Pwned', url: 'https://haveibeenpwned.com', free: 1, note: 'اكشف لو إيميلك ظهر في تسريب معروف.', tasks: ['tpm'] },
  { id: 'hibppw', name: 'HIBP Passwords', url: 'https://haveibeenpwned.com/Passwords', free: 1, note: 'اكشف لو كلمة مرور معينة اتسربت.', tasks: ['tpm'] },
  { id: 'hibpdomain', name: 'HIBP Domain Search', url: 'https://haveibeenpwned.com/DomainSearch', free: 0, note: 'مراقبة تسريبات نطاق الشركة كله.', tasks: ['tusers'] },
  { id: 'gauth', name: 'Google Authenticator', url: 'https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2', free: 1, note: 'تطبيق رموز بسيط ومجاني.', tasks: ['t2fa'] },
  { id: 'msauth', name: 'Microsoft Authenticator', url: 'https://www.microsoft.com/en-us/security/mobile-authenticator-app', free: 1, note: 'رموز + موافقة بالضغط، مجاني.', tasks: ['t2fa'] },
  { id: 'aegis', name: 'Aegis Authenticator', url: 'https://getaegis.app', free: 1, note: 'مفتوح المصدر مع نسخة احتياطية للتطبيق نفسه.', tasks: ['t2fa'] },
  { id: 'yubikey', name: 'YubiKey', url: 'https://www.yubico.com', free: 0, note: 'مفتاح أمان فيزيائي لأعلى مستوى حماية.', tasks: ['t2fa'] },
  { id: 'gcheckup', name: 'Google Security Checkup', url: 'https://myaccount.google.com/security-checkup', free: 1, note: 'مراجعة سريعة لأمان حساب جوجل.', tasks: ['t2fa', 'tusers'] },
  { id: 'mssec', name: 'Microsoft Account Security', url: 'https://account.microsoft.com/security', free: 1, note: 'إدارة أجهزة الحساب وجلسات الدخول.', tasks: ['t2fa', 'tusers'] },
  { id: 'mxtoolbox', name: 'MXToolbox', url: 'https://mxtoolbox.com', free: 1, note: 'فحص SPF و DKIM و DMARC وقوايم الحظر.', tasks: ['tdmarc'] },
  { id: 'dmarcian', name: 'DMARC.org', url: 'https://dmarc.org', free: 1, note: 'الشرح الرسمي لسجلات DMARC وكيفية ضبطها.', tasks: ['tdmarc'] },
  { id: 'mailtester', name: 'Mail Tester', url: 'https://www.mail-tester.com', free: 1, note: 'اختبر رسالة إيميل ودرجة وصولها للإنبوكس.', tasks: ['tdmarc'] },
  { id: 'gsuitecheck', name: 'Google Workspace Security Checklist', url: 'https://support.google.com/a/answer/7587183', free: 1, note: 'قايمة تحقق رسمية لتأمين Google Workspace.', tasks: ['tdmarc'] },
  { id: 'mssecurescore', name: 'Microsoft Secure Score', url: 'https://learn.microsoft.com/en-us/defender-xdr/microsoft-secure-score', free: 1, note: 'درجة جاهزية تنظيمية لأمان Microsoft 365.', tasks: ['tdmarc', 'tshare'] },
  { id: 'safebrowsing', name: 'Google Safe Browsing', url: 'https://safebrowsing.google.com/', free: 1, note: 'افحص لينك قبل ما حد يفتحه.', tasks: ['taware'] },
  { id: 'duplicati', name: 'Duplicati', url: 'https://www.duplicati.com', free: 1, note: 'نسخ احتياطي مجاني مع تشفير ووجهة متعددة.', tasks: ['tbak', 'tbak_enc', 'tdrill'] },
  { id: 'restic', name: 'restic', url: 'https://restic.net', free: 1, note: 'أداة سطر أوامر سريعة للنسخ المشفّرة.', tasks: ['tbak', 'tbak_enc', 'tdrill'] },
  { id: 'acronis', name: 'Acronis Cyber Protect', url: 'https://www.acronis.com', free: 0, note: 'نسخ احتياطي + حماية على مستوى الصورة.', tasks: ['tbak'] },
  { id: 'takeout', name: 'Google Takeout', url: 'https://takeout.google.com', free: 1, note: 'تصدير نسخة من بيانات حساب جوجل.', tasks: ['tbak'] },
  { id: 'gdrive', name: 'Google Drive', url: 'https://www.google.com/drive/', free: 2, note: 'نسخة سحابية تلقائية للملفات.', tasks: ['tcloud_auto', 'tshare'] },
  { id: 'onedrive', name: 'OneDrive', url: 'https://www.microsoft.com/en-us/microsoft-365/onedrive/online-cloud-storage', free: 2, note: 'مزامنة الملفات + نسخة على السحابة.', tasks: ['tcloud_auto'] },
  { id: 'bitlocker', name: 'BitLocker', url: 'https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/', free: 1, note: 'تشفير أقراص ويندوز المدمج.', tasks: ['tlock'] },
  { id: 'veracrypt', name: 'VeraCrypt', url: 'https://www.veracrypt.fr', free: 1, note: 'تشفير حاويات وأقراص مجاني.', tasks: ['tlock', 'tbak_enc', 'tsecrets'] },
  { id: 'wasec', name: 'WhatsApp Security', url: 'https://www.whatsapp.com/security', free: 1, note: 'إعدادات الأمان الرسمية: التحقق بخطوتين والأجهزة المرتبطة.', tasks: ['twa'] },
  { id: 'wafaq', name: 'WhatsApp FAQ', url: 'https://faq.whatsapp.com/', free: 1, note: 'خطوات التحقق بخطوتين وإدارة الأجهزة.', tasks: ['twa'] },
  { id: 'wabiz', name: 'WhatsApp Business', url: 'https://business.whatsapp.com/', free: 2, note: 'حساب أعمال مع أدوات إدارة ورسايل جاهزة.', tasks: ['twa'] },
  { id: 'wphard', name: 'WordPress Hardening', url: 'https://wordpress.org/documentation/article/hardening-wordpress/', free: 1, note: 'دليل التقوية الرسمي من ووردبريس.', tasks: ['twp_clean'] },
  { id: 'wpdev', name: 'WordPress Hardening (Developer)', url: 'https://developer.wordpress.org/advanced-administration/security/hardening/', free: 1, note: 'نسخة المطورين بتفاصيل أعمق.', tasks: ['twp_clean'] },
  { id: 'wpscan', name: 'WPScan', url: 'https://wpscan.com', free: 2, note: 'افحص إضافات وقوالب موقعك بحثًا عن ثغرات معروفة.', tasks: ['twp_clean', 'tpentest'] },
  { id: 'cloudflare', name: 'Cloudflare (الخطة المجانية)', url: 'https://www.cloudflare.com/plans/free/', free: 2, note: 'CDN و WAF وحماية من البوتات.', tasks: ['twp_guard'] },
  { id: 'cfzt', name: 'Cloudflare Zero Trust', url: 'https://www.cloudflare.com/products/zero-trust/', free: 2, note: 'وصول داخلي بدون فتح منافذ للإنترنت.', tasks: ['twp_guard', 'tvpn2fa'] },
  { id: 'letsencrypt', name: 'Let us Encrypt', url: 'https://letsencrypt.org', free: 1, note: 'شهادة SSL مجانية تلقائية.', tasks: ['twp_guard'] },
  { id: 'ssllabs', name: 'SSL Labs Test', url: 'https://www.ssllabs.com/ssltest/', free: 1, note: 'قيّم إعداد شهادة وتشفير موقعك.', tasks: ['twp_guard'] },
  { id: 'pfsense', name: 'pfSense', url: 'https://www.pfsense.org', free: 1, note: 'فايروول وراوتر مفتوح المصدر بشبكات معزولة.', tasks: ['twifi', 'tfw'] },
  { id: 'opnsense', name: 'OPNsense', url: 'https://opnsense.org', free: 1, note: 'بديل pfSense بواجهة أحدث.', tasks: ['twifi', 'tfw'] },
  { id: 'wireguard', name: 'WireGuard', url: 'https://www.wireguard.com', free: 1, note: 'VPN سريع وبسيط للوصول عن بُعد.', tasks: ['tvpn2fa'] },
  { id: '1dot1', name: 'Cloudflare 1.1.1.1 (WARP)', url: 'https://1.1.1.1', free: 1, note: 'حماية DNS واتصال مشفّر على أجهزة الفريق.', tasks: ['tvpn2fa'] },
  { id: 'hiksec', name: 'Hikvision Cybersecurity', url: 'https://www.hikvision.com/en/support/cybersecurity/', free: 1, note: 'تحديثات وإرشادات أمان الكاميرات الرسمية.', tasks: ['tcctv'] },
  { id: 'censys', name: 'Censys', url: 'https://www.censys.io', free: 2, note: 'اعرف إيه اللي ظاهر من شبكتك على الإنترنت.', tasks: ['tcctv', 'tpentest'] },
  { id: 'ncscdev', name: 'NCSC Device Security', url: 'https://www.ncsc.gov.uk/collection/device-security-guidance', free: 1, note: 'إرشادات تأمين الأجهزة للموظفين.', tasks: ['tbyod', 'tcctv', 'tupdate'] },
  { id: 'nvd', name: 'NIST NVD', url: 'https://nvd.nist.gov', free: 1, note: 'قاعدة الثغرات المعروفة بأرقام CVE.', tasks: ['tupdate', 'tpatch_cycle', 'tframework'] },
  { id: 'virustotal', name: 'VirusTotal', url: 'https://www.virustotal.com', free: 1, note: 'افحص ملف أو لينك قبل ما تفتحه.', tasks: ['tupdate'] },
  { id: 'clamav', name: 'ClamAV', url: 'https://www.clamav.net', free: 1, note: 'مكافح فيروسات مفتوح المصدر للسيرفرات.', tasks: ['tupdate'] },
  { id: 'phishquiz', name: 'Google Phishing Quiz', url: 'https://phishingquiz.withgoogle.com', free: 1, note: 'اختبار تصيّد تفاعلي مجاني.', tasks: ['taware', 'ttrain2'] },
  { id: 'ouch', name: 'SANS OUCH!', url: 'https://www.sans.org/newsletters/ouch/', free: 1, note: 'نشرات توعية شهرية جاهزة للتوزيع.', tasks: ['taware', 'ttrain2'] },
  { id: 'stopthink', name: 'Stop.Think.Connect.', url: 'https://www.stopthinkconnect.org', free: 1, note: 'مواد توعية وأدلة للموظفين.', tasks: ['taware'] },
  { id: 'netacad', name: 'Cisco Networking Academy', url: 'https://www.netacad.com/courses/cybersecurity/introduction-cybersecurity', free: 1, note: 'كورس أساسيات أمن سيبراني مجاني بشهادة.', tasks: ['taware', 'tcert'] },
  { id: 'knowbe4', name: 'KnowBe4', url: 'https://www.knowbe4.com', free: 0, note: 'منصة تدريب ومحاكاة تصيّد مدفوعة.', tasks: ['ttrain2'] },
  { id: 'cyberaware', name: 'Cyber Aware (NCSC)', url: 'https://www.cyberaware.gov.uk', free: 1, note: 'نصايح سريعة للأفراد والشركات الصغيرة.', tasks: ['tcert'] },
  { id: 'genai', name: 'OWASP Top 10 for LLM', url: 'https://genai.owasp.org', free: 1, note: 'أشهر ١٠ مخاطر في تطبيقات الذكاء الاصطناعي.', tasks: ['tai_rule', 'tai_list'] },
  { id: 'nistai', name: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', free: 1, note: 'إطار رسمي لإدارة مخاطر AI.', tasks: ['tai_rule'] },
  { id: 'atlas', name: 'MITRE ATLAS', url: 'https://atlas.mitre.org', free: 1, note: 'قاعدة تكتيكات هجمات AI المعروفة.', tasks: ['tai_list', 'tdeep'] },
  { id: 'euaia', name: 'EU AI Act', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai', free: 1, note: 'التزامات قانونية لو بتشتغل مع عملاء في أوروبا.', tasks: ['tai_list'] },
  { id: 'msred', name: 'Microsoft AI Red Team', url: 'https://learn.microsoft.com/en-us/security/ai-red-team/', free: 1, note: 'منهجية اختبار أمان أنظمة AI.', tasks: ['tai_list'] },
  { id: 'hit', name: 'Have I Been Trained', url: 'https://haveibeentrained.com', free: 1, note: 'اعرف لو صورك أو محتواك اتدرّب عليها نماذج.', tasks: ['tai_rule'] },
  { id: 'nistir', name: 'NIST SP 800-61 (Incident Handling)', url: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final', free: 1, note: 'المرجع الرسمي لدورة الاستجابة للحوادث.', tasks: ['tir'] },
  { id: 'ncscir', name: 'NCSC Small Business Response', url: 'https://www.ncsc.gov.uk/collection/small-business-guidance--response-and-recovery', free: 1, note: 'خطوات عملية للاستجابة والتعافي.', tasks: ['tir', 'ttabletop'] },
  { id: 'owasp', name: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', free: 1, note: 'أشهر ١٠ ثغرات في تطبيقات الويب.', tasks: ['tpentest'] },
  { id: 'urlscan', name: 'urlscan.io', url: 'https://www.urlscan.io', free: 1, note: 'افحص لينك وشوفه بيحمّل إيه من غير ما تفتحه.', tasks: ['tpentest', 'tmssp'] },
  { id: 'cvss', name: 'CVSS Calculator', url: 'https://www.first.org/cvss/calculator/4-0', free: 1, note: 'احسب خطورة ثغرة بشكل موحّد.', tasks: ['tpentest'] },
  { id: 'pci', name: 'PCI Security Standards', url: 'https://www.pcisecuritystandards.org', free: 1, note: 'متطلبات أمان بيانات الكروت.', tasks: ['tpay_rule'] },
  { id: 'nistprivacy', name: 'NIST Privacy Framework', url: 'https://www.nist.gov/privacy-framework', free: 1, note: 'إطار لتصنيف البيانات وحمايتها.', tasks: ['tdata_class'] },
  { id: 'nistcsf', name: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework', free: 1, note: 'الإطار الأشهر لقياس الجاهزية.', tasks: ['tframework'] },
  { id: 'eset', name: 'ESET', url: 'https://www.eset.com', free: 0, note: 'حماية أجهزة و EDR للشركات.', tasks: ['tedr'] },
  { id: 'bitdefender', name: 'Bitdefender', url: 'https://www.bitdefender.com', free: 0, note: 'حماية متقدمة مع إدارة مركزية.', tasks: ['tedr'] },
  { id: 'malwarebytes', name: 'Malwarebytes', url: 'https://www.malwarebytes.com', free: 2, note: 'كشف برمجيات خبيثة، نسخة مجانية للفحص.', tasks: ['tedr'] },
  { id: 'uptimerobot', name: 'UptimeRobot', url: 'https://www.uptimerobot.com', free: 2, note: 'تنبيه لو موقع أو خدمة وقعت.', tasks: ['tmonitor', 'tmssp'] },
  { id: 'grist', name: 'Grist', url: 'https://www.getgrist.com', free: 2, note: 'جدول سجل أصول ومؤشرات سهل التعديل.', tasks: ['tassets', 'tkpi'] },
  { id: 'mcit', name: 'وزارة الاتصالات (الأمن السيبراني)', url: 'https://www.mcit.gov.eg/En/Topics/Cybersecurity', free: 1, note: 'اللوائح والتوجهات المصرية للأمن السيبراني.', tasks: ['tannual'] },
  { id: 'itida', name: 'ITIDA', url: 'https://itida.gov.eg', free: 1, note: 'دعم وبرامج للشركات التقنية في مصر.', tasks: ['tannual'] }
];

/* ===== السياسات ===== كل سياسة بتتبني من إجابات المستخدم (c = سياق محسوب). */
D.policies = [
  {
    id: 'p_pass', name: 'سياسة كلمات المرور وإدارة الوصول', icon: '🔑',
    desc: 'مين يقدر يدخل على إيه، وكلمة المرور تبقى إزاي.',
    build: function (c) { return {
      purpose: 'تحمي حسابات ' + c.orgLabel + ' من الدخول غير المصرّح به، وتضمن إن كل حساب له مالك معروف.',
      scope: 'كل الحسابات المرتبطة بالعمل: ' + c.systemsNames + '، وأي خدمة بتستخدمها المنظمة ببريد العمل.',
      rules: [
        'طول كلمة المرور ١٤ حرف على الأقل، أو عبارة مرور من ٤ كلمات. الطول أهم من الرموز.',
        'ممنوع منعًا باتًا إعادة استخدام كلمة مرور العمل في أي حساب شخصي أو خدمة تانية.',
        'كل الحسابات بتتخزن في مدير كلمات مرور معتمد (' + c.pmName + '). ممنوع حفظ كلمات المرور في ملفات إكسل أو محادثات واتساب.',
        'التحقق بخطوتين إلزامي على: ' + c.twofaTargets + '.',
        'حساب المسؤول (Admin) منفصل عن حساب الاستخدام اليومي، ومستخدم في حالات الإدارة بس.',
        'أي حساب جديد بيتعمل بطلب من ' + c.owner + ' وبيتسجل في سجل الأصول.',
        'عند انتهاء عمل أي شخص، بتتقفل حساباته في نفس اليوم، وبتتراجع الأجهزة المرتبطة والجلسات المفتوحة.',
        'مراجعة صلاحيات كل الحسابات مرة كل ٦ شهور، وتوثيق نتيجة المراجعة.',
        'كلمات المرور المسرّبة (المكشوفة في تسريب) بتتغير فورًا، مش بعدين.'
      ],
      notes: 'المدير المسؤول عن تنفيذ السياسة: ' + c.owner + '. المخالفة المتكررة بتتصعّد لـ ' + c.escalate + '.'
    }; }
  },
  {
    id: 'p_2fa', name: 'سياسة التحقق بخطوتين', icon: '🛡️',
    desc: 'الخطوة التانية على كل حساب حساس، وإيه اللي يحصل لو الجهاز ضاع.',
    build: function (c) { return {
      purpose: 'تمنع الدخول على الحسابات بكلمة مرور مسروقة، وهي أكتر إجراء بيقلل خطر الاستيلاء على الحساب.',
      scope: 'كل حسابات ' + c.userCount + ' على الأنظمة: ' + c.twofaTargets + '.',
      rules: [
        'التطبيق المعتمد للرموز: ' + c.authenticator + '. رقم الموبايل بالرسائل (SMS) مقبول كخطة بديلة بس.',
        'كل مستخدم بيسجّل جهازه بنفسه، وبيحفظ رموز الاسترجاع (Recovery Codes) في مكان آمن بره الجهاز.',
        'ممنوع مشاركة كود التحقق مع أي شخص، مهما كان اللي بيطلبه أو قال إنه من الدعم الفني.',
        'لو حد طلب كود تحقق في مكالمة أو رسالة، ده تصيّد. البلاغ فورًا لـ ' + c.owner + '.',
        'فقدان الجهاز = إلغاء الجلسات وتغيير كلمة المرور وإعادة تسجيل التحقق في نفس اليوم.',
        'الحسابات الحساسة (المدير، الدفع، البريد الرئيسي) بتحتاج تحقق بمفتاح أمان فيزيائي أو موافقة تطبيق، مش SMS.',
        'مراجعة الحسابات اللي مفعّلة التحقق مرة كل ٣ شهور من لوحة الإدارة.'
      ],
      notes: 'الحساب المسؤول عن المتابعة: ' + c.owner + '. هدف التغطية: ١٠٠٪ من الحسابات الحساسة خلال ٣٠ يوم.'
    }; }
  },
  {
    id: 'p_backup', name: 'سياسة النسخ الاحتياطي والاسترجاع', icon: '💾',
    desc: 'قاعدة ٣-٢-١، ومين مسؤول إن النسخة ترجع فعلًا.',
    build: function (c) { return {
      purpose: 'تضمن إن بيانات ' + c.orgLabel + ' ترجع في وقت معروف لو حصل حذف أو فدية أو عطل.',
      scope: 'ملفات العمل، البريد، قواعد البيانات، إعدادات ' + c.systemsNames + '.',
      rules: [
        'قاعدة ٣-٢-١: ٣ نسخ من البيانات، على وسيطين مختلفين، ونسخة واحدة بره مكان العمل.',
        'النسخة اليومية تلقائية، والنسخة بره المكان أسبوعية على الأقل.',
        'النسخ بتتشفّر، ومفتاح التشفير محفوظ منفصل عن النسخة نفسها.',
        'تجربة استرجاع واحدة كل شهر لملف أو مجلد، وتُسجَّل بالتاريخ والنتيجة.',
        'تمرين استرجاع كامل مرة كل ٩٠ يوم بوقت مستهدف للاسترجاع (RTO) ' + c.rto + '.',
        'النسخ محمية من الحذف: أي حد يقدر يمسح النسخ لازم يبقى شخصين بموافقة.',
        'سجل النسخ متاح لـ ' + c.owner + '، وأي فشل متكرر في النسخة بيتصعّد فورًا.',
        'قبل أي تغيير كبير على الأنظمة، بتتعمل نسخة يدوية إضافية.'
      ],
      notes: 'مسؤول النسخ: ' + c.backupOwner + '. آخر نسخة ناجحة بيتسجل تاريخها في سجل المؤشرات الشهري.'
    }; }
  },
  {
    id: 'p_device', name: 'سياسة أجهزة العمل والشبكة', icon: '💻',
    desc: 'إيه المسموح على الجهاز، ومين يدخل شبكتك.',
    build: function (c) { return {
      purpose: 'تحمي ' + c.deviceCount + ' وشبكة ' + c.orgLabel + ' من الفقد والتسلل.',
      scope: 'كل الأجهزة اللي بتوصل لبيانات العمل، سواء جهاز شركة أو جهاز شخصي مستخدم في الشغل (BYOD).',
      rules: [
        'قفل تلقائي للشاشة بعد ٥ دقايق، وتشفير كامل للقرص على كل جهاز (BitLocker أو FileVault أو ما يعادلهما).',
        'تحديثات النظام والتطبيقات شهريًا في موعد ثابت، والتحديثات الحرجة خلال ٤٨ ساعة.',
        'ممنوع تركيب برامج من مصادر غير رسمية أو تعطيل الحماية المدمجة.',
        'شبكة الزوار منفصلة تمامًا عن شبكة العمل، وممنوعة من الوصول للسيرفر أو الطابعات أو الكاميرات.',
        'الأجهزة المشتركة (قاعة تدريب أو استقبال) بحساب استخدام محدود، وبيتم تسجيل الخروج بعد كل استخدام.',
        'ممنوع توصيل فلاشة مجهولة المصدر؛ أي فلاشة بتتفحص قبل الفتح.',
        'الأجهزة اللي بتوصل بيانات العمل لازم تكون مقفولة برقم أو بصمة، وبيتم مسح بيانات العمل منها عند ترك العمل.',
        'الكاميرات وأجهزة الشبكة بكلمات مرور غير افتراضية، وتحديثات من الشركة المصنّعة، ومش مكشوفة للإنترنت.'
      ],
      notes: 'مسؤول الأجهزة: ' + c.owner + '. أي استثناء بيتكتب ويتراجع كل ٦ شهور.'
    }; }
  },
  {
    id: 'p_ai', name: 'سياسة استخدام الذكاء الاصطناعي', icon: '🤖',
    desc: 'إيه اللي ينفع يتحط في أداة AI، ومين يعتمد الأداة.',
    build: function (c) { return {
      purpose: 'تمنع تسريب بيانات ' + c.orgLabel + ' عبر أدوات AI عامة، وتضمن إن المخرجات بتراجع قبل الاستخدام.',
      scope: 'كل الموظفين والمتعاونين، وكل أداة AI بتستخدم في سياق العمل، مجانية أو مدفوعة.',
      rules: [
        'ممنوع لصق بيانات عملاء أو عقود أو أرقام هوية أو بيانات دفع في أدوات AI عامة.',
        'الأدوات المعتمدة بس هي اللي تنفع للشغل، وهي المسجلة في قايمة الأدوات المعتمدة عند ' + c.owner + '.',
        'أي أداة جديدة بتحتاج موافقة مكتوبة قبل الاستخدام، وبتتسجل بغرضها ونوع البيانات المسموح بها.',
        'المخرجات بتتراجع بشريًا قبل ما تروح لعميل أو تتضمن في مستند رسمي.',
        'ممنوع استخدام AI لتوليد قرارات نهائية في أمور مالية أو قانونية أو شخصية بدون مراجعة مسؤول.',
        'أي طلب تحويل فلوس أو تغيير بيانات دفع بيتأكد بمكالمة على رقم معروف، حتى لو جالك صوت أو فيديو من المدير.',
        'لو حسّيت إن محتوى أو ملف بيوجّه الأداة تتصرف غلط، بلّغ ' + c.owner + ' واقفل المهمة.',
        'بيانات التدريب والاحتفاظ: اختار في الأداة إعداد عدم استخدام بياناتك للتدريب لو متاح.'
      ],
      notes: 'مسؤول الاعتماد: ' + c.owner + '. مراجعة القايمة المعتمدة كل ٦ شهور.'
    }; }
  },
  {
    id: 'p_incident', name: 'سياسة الاستجابة للحوادث والإبلاغ', icon: '🚨',
    desc: 'أول ٦٠ دقيقة: مين يعمل إيه، ومين يتكلم.',
    build: function (c) { return {
      purpose: 'تقلل وقت التعافي والخسارة، وتضمن إن كل حادثة بتتسجل وبتتعلم منها ' + c.orgLabel + '.',
      scope: 'أي حادثة يشتبه فيها: تصيّد، فدية، تسريب، اختراق حساب، موقع مزيّف، أو أداة AI بتتصرف غلط.',
      rules: [
        'أي حد يشك في حادثة بيبلّغ فورًا على ' + c.reportChannel + '، من غير ما يحاول يصلّح بنفسه.',
        'ممنوع مسح أي دليل: ممنوع إعادة تشغيل الجهاز المصاب أو حذف الرسالة المشبوهة قبل التسجيل.',
        'خطوات أول ٦٠ دقيقة: عزل الجهاز عن الشبكة، تغيير كلمات المرور من جهاز سليم، إلغاء الجلسات، وإبلاغ ' + c.owner + '.',
        'في حالة فدية: ممنوع الدفع، ويتم استرجاع النسخة الاحتياطية بعد التأكد من نظافتها.',
        'في حالة تسريب بيانات: تحديد البيانات المتأثرة والأشخاص، وتقييم الالتزام القانوني بالإبلاغ.',
        'التواصل مع العملاء والجهات بيتم من ' + c.spokesperson + ' فقط. ممنوع أي تصريح فردي.',
        'كل حادثة بتتسجل في سجل الحوادث: التاريخ، النوع، التأثير، الإجراء، والوقت المستغرق.',
        'مراجعة بعد كل حادثة (بعد أسبوع) لتحسين الإجراءات، وتمرين سنوي على السيناريو.'
      ],
      notes: 'قناة البلاغ: ' + c.reportChannel + '. المسؤول: ' + c.owner + '. المراجعة السنوية إلزامية.'
    }; }
  }
];

/* ===== مؤشرات القياس الشهرية ===== */
D.kpis = [
  { name: 'نسبة الحسابات الحساسة المفعّل عليها التحقق بخطوتين', target: '١٠٠٪', how: 'من لوحة إدارة كل نظام: احسب المفعّل ÷ الإجمالي.' },
  { name: 'عدد الحسابات اللي ظهرت في تسريب جديد', target: 'صفر، وأي حساب بيتغير في ٢٤ ساعة', how: 'Have I Been Pwned - Domain Search مرة كل شهر.' },
  { name: 'عدد الأجهزة اللي فاتها تحديث أمني', target: 'أقل من ٥٪ من الأجهزة', how: 'تقرير التحديثات من نظام إدارة الأجهزة أو مراجعة يدوية.' },
  { name: 'آخر نسخة احتياطية ناجحة + نتيجة آخر استرجاع', target: 'نسخة ناجحة خلال ٢٤ ساعة، واسترجاع مجرّب خلال ٣٠ يوم', how: 'سجل النسخ: التاريخ، الحجم، والاسترجاع المجرّب.' },
  { name: 'عدد بلاغات التصيّد من الفريق', target: 'بلاغ واحد على الأقل شهريًا (مؤشر وعي، مش مشكلة)', how: 'عدّ البلاغات على القناة المخصصة.' },
  { name: 'نسبة الفريق اللي خلّص توعية الشهر', target: '١٠٠٪ في الربع', how: 'قايمة حضور الجلسة أو نتيجة الاختبار.' },
  { name: 'عدد محاولات الدخول الفاشلة على لوحة الموقع أو السيرفر', target: 'تراجع شهري مع تفعيل الحماية', how: 'سجل الدخول أو تقرير الحماية.' },
  { name: 'زمن الاستجابة لأول بلاغ (دقايق)', target: 'أقل من ٣٠ دقيقة في وقت العمل', how: 'وقت البلاغ مقابل وقت أول رد.' },
  { name: 'وقت التعافي من نسخة احتياطية (ساعات)', target: 'أقل من ٨ ساعات', how: 'من تمرين الاسترجاع الفعلي، مش تقدير.' },
  { name: 'عدد الروابط العامة المفتوحة على ملفات حساسة', target: 'صفر', how: 'مراجعة مشاركات الكلاود شهريًا.' },
  { name: 'عدد أدوات AI غير المعتمدة المكتشفة', target: 'صفر جديد كل شهر', how: 'مراجعة الفواتير والحسابات المستخدمة.' },
  { name: 'نسبة المهام المكتملة من خطة ٣٠/٦٠/٩٠', target: '٨٠٪ في نهاية كل مرحلة', how: 'من نفس التطبيق: عدد المهام المعلّمة كمنتهية ÷ الإجمالي.' }
];
