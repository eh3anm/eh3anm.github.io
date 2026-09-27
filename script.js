/**
 * ==========================================================================
 * EHSAN KHODADUST — MASTER PORTFOLIO LOGIC ENGINE
 * Features: Preloader, Custom Cursor, Dark/Light Theme, Typewriter Effect,
 * 3D Tilt Parallax, Live Animated Counters, Project Details Modal, 
 * Contact Form Simulation, Circular Scroll Progress Ring, i18n & Age Engine
 * ==========================================================================
 */

// 1. CONFIGURATION & STATE
const CONFIG = {
  social: {
    github: 'https://github.com/eh3anm',
    telegram: 'https://t.me/eh3anmo',
    youtube: 'https://www.youtube.com/@eh3anmo',
    linkedin: 'https://www.linkedin.com/in/eh3anmo/',
    jobvision: 'https://jobvision.ir/cv/44585359-123823',
    email: 'ehkhodadust@gmail.com',
    phone: '+989999018201'
  },
  birthDate: { year: 1382, month: 11, day: 25 }, // 25 Bahman 1382 (Feb 14, 2004)
  defaultLang: 'fa',
  defaultTheme: 'dark',
  storageLangKey: 'ehsan-portfolio-lang',
  storageThemeKey: 'ehsan-portfolio-theme'
};

let currentLang = CONFIG.defaultLang;
let currentTheme = CONFIG.defaultTheme;
let currentFilter = 'all';

// 2. COMPLETE BILINGUAL TRANSLATIONS DICTIONARY
const TRANSLATIONS = {
  fa: {
    // Header & Navigation
    'header.status': 'آماده همکاری',
    'nav.hero': 'خانه',
    'nav.about': 'درباره من',
    'nav.whatIdo': 'تخصص‌ها',
    'nav.skills': 'مهارت‌ها',
    'nav.projects': 'پروژه‌ها',
    'nav.experience': 'سوابق',
    'nav.whyMe': 'چرا من؟',
    'nav.contact': 'تماس',
    'nav.cta': 'ارتباط مستقیم',
    'lang.switch': 'EN',

    // Hero Section
    'hero.badge': 'مهندس کامپیوتر • میکروکنترلر و R&D',
    'hero.greeting': 'سلام، من',
    'hero.name': 'احسان خدادوست',
    'hero.role': 'هستم',
    'hero.typewriterPrefix': 'توسعه‌دهنده ',
    'hero.description': 'مهندس نرم‌افزاری که تمرکزش روی حل مسائل واقعی، ساخت سیستم‌های پایدار و مقیاس‌پذیر و تبدیل ایده‌ها به کدهای تمیز و کارآمد است. به ابزار خاصی تعصب ندارم؛ هر نیازی را با مناسب‌ترین تکنولوژی برطرف می‌کنم.',
    'hero.stackLabel': 'تکنولوژی‌های کلیدی:',
    'hero.cta.contact': 'شروع همکاری',
    'hero.cta.resume': 'رزومه در جاب‌ویژن',
    'hero.cta.projects': 'مشاهده پروژه‌ها',
    'hero.badge1Title': 'توسعه مطمئن',
    'hero.badge1Desc': 'Backend & APIs',
    'hero.badge2Title': 'هوش مصنوعی',
    'hero.badge2Desc': 'YOLOv5 & Vision',
    'hero.scroll': 'اسکرول کنید',

    // Metrics Strip
    'about.metricRepos': 'مخزن و پروژه در GitHub',
    'about.metricStudy': 'تحصیل مهندسی نرم‌افزار',
    'about.metricTechs': 'فناوری و فریم‌ورک اصلی',
    'about.metricAge': 'سن',

    // About Section
    'about.tag': 'درباره من',
    'about.title': 'کمی بیشتر با من آشنا شوید',
    'about.subtitle': 'ترکیب تفکر مهندسی، تمرکز بر نیازمندی واقعی و کدنویسی ساختاریافته',
    'about.storyTitle': 'مسیر و رویکرد من',
    'about.p1': 'من احسان خدادوست هستم، فارغ‌التحصیل مهندسی کامپیوتر — گرایش نرم‌افزار از دانشگاه بزرگمهر قائنات. هدف من از برنامه‌نویسی، تولید کدهایی است که ارزش تجاری واقعی خلق کنند و بار کاری کسب‌وکارها را کاهش دهند.',
    'about.p2': 'بخش عمده فعالیت و تمرکز حرفه‌ای من روی طراحی معماری پایگاه داده، سیستم‌های Backend با فریم‌ورک‌های مدرن PHP (Laravel) و پایتون (Django/FastAPI) و پیاده‌سازی مدل‌های یادگیری عمیق در زمینه بینایی ماشین است.',
    'about.p3': 'کار با سیستم‌عامل‌های لینوکسی (Ubuntu و Arch Linux) و تسلط بر ابزارهای خط فرمان به من کمک می‌کند تا دید عمیق‌تری نسبت به عملکرد سرور، دپلوی و پایداری سیستم‌ها داشته باشم.',
    'about.specsTitle': 'مشخصات کلیدی',
    'about.detail.name': 'نام و نام‌خانوادگی:',
    'about.detail.nameVal': 'احسان خدادوست',
    'about.detail.age': 'سن:',
    'about.detail.degree': 'مدرک تحصیلی:',
    'about.detail.degreeVal': 'مهندسی کامپیوتر — نرم‌افزار',
    'about.detail.focus': 'زمینه اصلی:',
    'about.detail.focusVal': 'توسعه Backend & سیستم‌ها',
    'about.detail.personality': 'تیپ شخصیتی:',
    'about.uniTitle': 'دانشگاه بزرگمهر قائنات',
    'about.uniDesc': 'کارشناسی مهندسی نرم‌افزار (۱۴۰۱ — ۱۴۰۵)',
    'about.osTitle': 'محیط توسعه و ابزار',
    'about.osDesc': 'لینوکس روزمره، گیت و معماری ماژولار',

    // Services Section
    'whatido.tag': 'تخصص‌ها',
    'whatido.title': 'چه کارهایی می‌توانم برای شما انجام دهم؟',
    'whatido.subtitle': 'ارائه راهکارهای جامع فنی از طراحی دیتابیس تا پیاده‌سازی هوش مصنوعی',
    'whatido.backend.title': 'توسعه Backend و میکروسرویس',
    'whatido.backend.desc': 'طراحی و پیاده‌سازی منطق سرور، پردازش داده‌ها، احراز هویت امن و ساختارهای مقیاس‌پذیر با Laravel و Python.',
    'whatido.web.title': 'توسعه برنامه‌های تحت وب',
    'whatido.web.desc': 'پیاده‌سازی پنل‌های مدیریت، پلتفرم‌های تعاملی و وب‌اپلیکیشن‌های کامل با فرانت‌اند مدرن و ریسپانسیو.',
    'whatido.api.title': 'طراحی و توسعه REST API',
    'whatido.api.desc': 'طراحی وب‌سرویس‌های استاندارد، پرسرعت و دارای مستندات کامل جهت اتصال کلاینت‌های وب، موبایل و سرویس‌های خارجی.',
    'whatido.db.title': 'معماری و بهینه‌سازی دیتابیس',
    'whatido.db.desc': 'طراحی جداول رابطه‌ای، بهینه‌سازی کوئری‌های سنگین، ایندکس‌گذاری و نگهداری دیتابیس‌های MySQL و PostgreSQL.',
    'whatido.ai.title': 'هوش مصنوعی و بینایی ماشین',
    'whatido.ai.desc': 'پیاده‌سازی مدل‌های پردازش تصویر و تشخیص اشیاء (Object Detection) مانند تشخیص پلاک با مدل‌های YOLO و PyTorch.',
    'whatido.wp.title': 'توسعه و سفارشی‌سازی وردپرس',
    'whatido.wp.desc': 'توسعه قابلیت‌های سفارشی، بهینه‌سازی سرعت و امنیت سایت‌های وردپرسی و سازمانی برای مشتریان تجاری.',

    // Skills Section
    'skills.tag': 'مهارت‌ها',
    'skills.title': 'تکنولوژی‌ها و ابزارهای مورد استفاده',
    'skills.subtitle': 'ابزارهایی که برای ساخت سیستم‌های قدرتمند و پایدار استفاده می‌کنم',
    'skills.group.core': 'زبان‌های اصلی برنامه‌نویسی',
    'skills.group.embedded': 'میکروکنترلر و سخت‌افزار',
    'skills.group.backend': 'فریم‌ورک‌های Backend',
    'skills.group.frontend': 'فرانت‌اند و رابط کاربری',
    'skills.group.db': 'پایگاه داده‌ها',
    'skills.group.ai': 'هوش مصنوعی و بینایی ماشین',
    'skills.group.tools': 'ابزارهای مهندسی و سرور',
    'skills.group.other': 'سایر زمینه‌ها و مهارت‌ها',
    'skills.badge.core': 'اصلی',
    'skills.badge.system': 'سیستمی',
    'skills.badge.hardware': 'سخت‌افزار',

    // Projects Section
    'projects.tag': 'نمونه‌کارها',
    'projects.title': 'پروژه‌های شاخص و توسعه داده شده',
    'projects.subtitle': 'مجموعه‌ای از پروژه‌های هوش مصنوعی، وب‌اپلیکیشن‌ها و سیستم‌های کاربردی',
    'projects.filter.all': 'همه پروژه‌ها',
    'projects.filter.ai': 'هوش مصنوعی',
    'projects.filter.backend': 'بک‌اند و CRUD',
    'projects.filter.web': 'وب‌اپلیکیشن',
    'projects.filter.other': 'سایر پروژه‌ها',
    'projects.featured': 'پروژه ویژه و شاخص',
    'projects.viewCode': 'مشاهده سورس در GitHub',
    'projects.details': 'مشاهده جزئیات فنی',
    'projects.compact.title': 'سایر ریپازیتوری‌ها و پروژه‌ها',
    'projects.academic': 'پروژه مقطع کارشناسی',

    // Experience Section
    'experience.tag': 'سوابق',
    'experience.title': 'تجربه حرفه‌ای و فعالیت‌های دانشگاهی',
    'experience.subtitle': 'مسیر کاری و پروژه‌های شاخص در مقیاس دانشگاهی و شرکتی',
    'experience.work.title': 'سوابق کاری و فعالیت‌های صنعتی',
    'experience.teska.company': 'شرکت تسکا صنعت آراد (Teska Sanat Arad)',
    'experience.teska.role': 'مهندس میکروکنترلر و R&D',
    'experience.teska.status': 'مشغول به کار (جاری)',
    'experience.teska.desc': 'طراحی و پیاده‌سازی سیستم‌های تعبیه‌شده مبتنی بر میکروکنترلر، برنامه‌نویسی میکروکنترلرها با زبان‌های C و C++، طراحی شماتیک و بردهای مدار چاپی (PCB) با آلتیوم دیزاینر (Altium Designer)، شبیه‌سازی و تست در پروتئوس (Proteus) و تحقیق و توسعه سخت‌افزارهای صنعتی.',
    'experience.rabo.role': 'توسعه‌دهنده Backend',
    'experience.rabo.company': 'شرکت رابو (Rabo)',
    'experience.rabo.desc': 'توسعه سامانه‌های پایدار سمت سرور با فریم‌ورک لاراول (Laravel) و مدیریت و توسعه پروژه‌های وردپرسی. پیاده‌سازی منطق‌های تجاری، ساخت API برای سرویس‌ها و کار مستقیم با دیتابیس‌های رابطه‌ای.',
    'experience.uni.title': 'پروژه‌های دانشگاهی و مسابقات',
    'experience.ctf.title': 'پلتفرم مسابقات CTF دانشگاه',
    'experience.ctf.desc': 'طراحی، توسعه و همکاری در راه‌اندازی بستر مسابقات فتح پرچم (CTF) در دانشگاه بزرگمهر قائنات جهت ارزیابی مهارت‌های امنیت و برنامه‌نویسی دانشجویان.',
    'experience.icpc.title': 'سامانه مسابقات ICPC دانشگاه',
    'experience.icpc.desc': 'توسعه و همکاری در پیاده‌سازی سامانه و وب‌سایت برگزاری مسابقات برنامه‌نویسی دانشجویی ICPC دانشگاه بزرگمهر قائنات.',

    // Education
    'education.tag': 'تحصیلات دانشگاهی',
    'education.degree': 'مهندسی کامپیوتر — گرایش نرم‌افزار',
    'education.university': 'دانشگاه بزرگمهر قائنات',
    'education.period': '۱۴۰۱ — ۱۴۰۵',
    'education.status': 'تکمیل شده',

    // Why Me Section
    'whyme.tag': 'مزیت‌ها',
    'whyme.title': 'چرا با من کار کنید؟',
    'whyme.subtitle': 'ویژگی‌هایی که در همکاری با من تجربه خواهید کرد',
    'whyme.problem.title': 'تمرکز بر حل مسئله واقعی',
    'whyme.problem.desc': 'کدنویسی فقط ابزار است؛ هدف اصلی، شناخت دقیق صورت مسئله و خلق ساده‌ترین و بهینه‌ترین راه‌حل ممکن است.',
    'whyme.stack.title': 'درک عمیق از تمام لایه‌های وب',
    'whyme.stack.desc': 'تسلط بر بک‌اند در کنار آشنایی با فرانت‌اند، دیتابیس و شبکه باعث هماهنگی بسیار روان‌تر با تیم و مدیران پروژه می‌شود.',
    'whyme.learn.title': 'یادگیری سریع تکنولوژی‌های جدید',
    'whyme.learn.desc': 'در صورت نیاز پروژه به یک ابزار یا کتابخانه ناآشنا، در کمترین زمان ممکن آن را یاد گرفته و به کار می‌گیرم.',
    'whyme.practical.title': 'عمل‌گرایی و ساخت نرم‌افزار مفید',
    'whyme.practical.desc': 'ترجیح می‌دهم کدی بنویسم که در عمل به کار بیاید و نیاز کاربران را رفع کند، تا اینکه درگیر پیچیدگی‌های بی‌مورد شوم.',
    'whyme.adapt.title': 'انعطاف‌پذیری و مسئولیت‌پذیری',
    'whyme.adapt.desc': 'شرایط پروژه‌ها و نیازمندی‌ها تغییر می‌کنند؛ من توانایی تطبیق‌پذیری سریع با شرایط جدید و ادامه مسیر را دارم.',

    // Contact Section & Form
    'contact.tag': 'تماس',
    'contact.title': 'بیایید با هم در ارتباط باشیم',
    'contact.subtitle': 'آماده دریافت پیشنهادات کاری، پروژه‌های فریلنسری و همکاری‌های فنی',
    'contact.email': 'ایمیل مستقیم',
    'contact.cv': 'رزومه تایید شده در جاب‌ویژن',
    'contact.telegram': 'تلگرام',
    'contact.phone': 'تلفن همراه',
    'contact.copy': 'کپی',
    'contact.copied': 'در کلیپ‌بورد کپی شد!',
    'contact.formTitle': 'ارسال پیام مستقیم',
    'contact.formName': 'نام و نام خانوادگی',
    'contact.formEmail': 'آدرس ایمیل',
    'contact.formMessage': 'متن پیام یا توضیحات پروژه',
    'contact.formSubmit': 'ارسال پیام',
    'contact.formSuccess': 'پیام شما با موفقیت ثبت شد!',
    'preloader.subtitle': 'احسان خدادوست • پورتفولیو',
    'about.metricStudyUnit': ' سال',
    'about.metricAgeUnit': ' ساله',
    'about.detail.personalityVal': 'ISTP (تحلیل‌گر و عمل‌گرا)',
    'skills.badge.core': 'اصلی',
    'skills.badge.system': 'سیستمی',
    'footer.tagline': 'طراحی و ساخت سیستم‌های پایدار سمت سرور و نرم‌افزارهای مدرن',
    'footer.copy': '© {year} احسان خدادوست. تمامی حقوق محفوظ است.',
    'footer.copyText': 'احسان خدادوست. تمامی حقوق محفوظ است.',
    'footer.backToTop': 'بازگشت به بالا'
  },
  en: {
    // Header & Navigation
    'header.status': 'Available for Hire',
    'nav.hero': 'Home',
    'nav.about': 'About',
    'nav.whatIdo': 'Services',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.whyMe': 'Why Me?',
    'nav.contact': 'Contact',
    'nav.cta': 'Get in Touch',
    'lang.switch': 'FA',

    // Hero Section
    'hero.badge': 'Computer Engineer • Microcontroller & R&D',
    'hero.greeting': "Hi, I'm",
    'hero.name': 'Ehsan Khodadust',
    'hero.role': '',
    'hero.typewriterPrefix': 'Specialized in ',
    'hero.description': 'A software engineer focused on solving real-world problems, architecting robust & scalable server-side systems, and turning complex ideas into clean, efficient code. Pragmatic with tools — always picking the best technology for the job.',
    'hero.stackLabel': 'Key Technologies:',
    'hero.cta.contact': 'Hire Me',
    'hero.cta.resume': 'View CV (Jobvision)',
    'hero.cta.projects': 'View Projects',
    'hero.badge1Title': 'Solid Engineering',
    'hero.badge1Desc': 'Backend & APIs',
    'hero.badge2Title': 'Computer Vision',
    'hero.badge2Desc': 'YOLOv5 & Deep Learning',
    'hero.scroll': 'Scroll Down',

    // Metrics Strip
    'about.metricRepos': 'Repositories on GitHub',
    'about.metricStudy': 'Years Software Eng. Study',
    'about.metricStudyUnit': ' Years',
    'about.metricTechs': 'Core Frameworks & Tools',
    'about.metricAge': 'Age',
    'about.metricAgeUnit': ' y/o',

    // About Section
    'about.tag': 'About Me',
    'about.title': 'Get to Know Me Better',
    'about.subtitle': 'Combining engineering mindset, real-world utility, and clean architecture',
    'about.storyTitle': 'My Journey & Philosophy',
    'about.p1': "I'm Ehsan Khodadust, a Computer Engineering graduate (Software) from the University of Bozorgmehr Qaenat. My ultimate coding goal is building software that creates tangible business value and eliminates operational friction.",
    'about.p2': "My primary engineering focus centers on relational database design, high-performance Backend systems using modern PHP (Laravel) and Python (Django/FastAPI), along with practical deep learning models for computer vision.",
    'about.p3': 'Daily Linux usage (Ubuntu and Arch Linux) coupled with terminal mastery provides me with a comprehensive grasp of server operations, containerized workflows, deployment pipelines, and rock-solid system stability.',
    'about.specsTitle': 'Core Profile',
    'about.detail.name': 'Full Name:',
    'about.detail.nameVal': 'Ehsan Khodadust',
    'about.detail.age': 'Age:',
    'about.detail.degree': 'Degree:',
    'about.detail.degreeVal': 'B.Sc. Computer Engineering (Software)',
    'about.detail.focus': 'Primary Focus:',
    'about.detail.focusVal': 'Backend Development & Systems',
    'about.detail.personality': 'Personality Type:',
    'about.detail.personalityVal': 'ISTP (Analytical & Pragmatic)',
    'about.uniTitle': 'University of Bozorgmehr Qaenat',
    'about.uniDesc': 'B.Sc. in Software Engineering (2022 — 2026)',
    'about.osTitle': 'Dev Environment & Workflow',
    'about.osDesc': 'Daily Linux, Git, Modular & Clean Architecture',

    // Services Section
    'whatido.tag': 'Services',
    'whatido.title': 'What Can I Build for You?',
    'whatido.subtitle': 'Delivering end-to-end technical solutions from database architecture to AI integration',
    'whatido.backend.title': 'Backend & Microservices',
    'whatido.backend.desc': 'Architecting robust server-side logic, high-throughput data processing, secure authentication, and scalable systems using Laravel and Python.',
    'whatido.web.title': 'Web Applications',
    'whatido.web.desc': 'Building dynamic management dashboards, interactive client platforms, and full-stack web applications with modern responsive frontends.',
    'whatido.api.title': 'RESTful API Engineering',
    'whatido.api.desc': 'Designing standardized, lightning-fast, and thoroughly documented APIs to connect web interfaces, mobile apps, and third-party services.',
    'whatido.db.title': 'Database Architecture',
    'whatido.db.desc': 'Designing relational schemas, complex query optimization, indexing strategies, and database maintenance with MySQL and PostgreSQL.',
    'whatido.ai.title': 'AI & Computer Vision',
    'whatido.ai.desc': 'Implementing real-time object detection and computer vision solutions (such as automated license plate recognition) using YOLOv5 and PyTorch.',
    'whatido.wp.title': 'Custom WordPress Development',
    'whatido.wp.desc': 'Developing tailored plugins, bespoke features, speed optimization, and security hardening for enterprise WordPress installations.',

    // Skills Section
    'skills.tag': 'Skills',
    'skills.title': 'Technologies & Toolstack',
    'skills.subtitle': 'The trusted tools I use to build scalable, resilient software solutions',
    'skills.group.core': 'Core Programming Languages',
    'skills.group.embedded': 'Embedded Systems & Hardware',
    'skills.group.backend': 'Backend Frameworks',
    'skills.group.frontend': 'Frontend & Interface',
    'skills.group.db': 'Databases & Storage',
    'skills.group.ai': 'AI & Computer Vision',
    'skills.group.tools': 'Engineering Tools & OS',
    'skills.group.other': 'Other Technical Skills',
    'skills.badge.core': 'Core',
    'skills.badge.system': 'System',
    'skills.badge.hardware': 'Hardware',

    // Projects Section
    'projects.tag': 'Portfolio',
    'projects.title': 'Featured & Delivered Projects',
    'projects.subtitle': 'A showcase of computer vision systems, web applications, and backend solutions',
    'projects.filter.all': 'All Projects',
    'projects.filter.ai': 'Artificial Intelligence',
    'projects.filter.backend': 'Backend & CRUD',
    'projects.filter.web': 'Web Applications',
    'projects.filter.other': 'Other Projects',
    'projects.featured': 'Featured Spotlight Project',
    'projects.viewCode': 'View Source on GitHub',
    'projects.details': 'Technical Details',
    'projects.compact.title': 'Other Repositories & Tools',
    'projects.academic': "Bachelor's Capstone Project",

    // Experience Section
    'experience.tag': 'Experience',
    'experience.title': 'Professional History & University Projects',
    'experience.subtitle': 'Career milestones and industrial & academic platform implementations',
    'experience.work.title': 'Work Experience & Industrial Roles',
    'experience.teska.company': 'Teska Sanat Arad Co.',
    'experience.teska.role': 'Microcontroller & R&D Engineer',
    'experience.teska.status': 'Current Role',
    'experience.teska.desc': 'Designing and developing microcontroller-based embedded systems, firmware development in C and C++, schematic and PCB layout design using Altium Designer, circuit simulation and verification in Proteus, and R&D for next-generation industrial hardware solutions.',
    'experience.rabo.role': 'Backend Developer',
    'experience.rabo.company': 'Rabo Company',
    'experience.rabo.desc': 'Developed high-stability server-side platforms using the Laravel framework and maintained enterprise WordPress systems. Implemented core business logic, built integration APIs, and managed relational database schemas.',
    'experience.uni.title': 'University Platforms & Contests',
    'experience.ctf.title': 'University CTF Platform',
    'experience.ctf.desc': 'Designed, developed, and contributed to deploying the Capture The Flag (CTF) cybersecurity platform for the University of Bozorgmehr Qaenat.',
    'experience.icpc.title': 'University ICPC Contest Platform',
    'experience.icpc.desc': 'Developed and contributed to implementing the competitive programming contest management platform for the ICPC collegiate competitions.',

    // Education
    'education.tag': 'Academic Degree',
    'education.degree': 'B.Sc. Computer Engineering (Software)',
    'education.university': 'University of Bozorgmehr Qaenat',
    'education.period': '2022 — 2026',
    'education.status': 'Graduated',

    // Why Me Section
    'whyme.tag': 'Why Me?',
    'whyme.title': 'Why Work With Me?',
    'whyme.subtitle': 'The principles and mindset you can expect when collaborating with me',
    'whyme.problem.title': 'Problem-First Mindset',
    'whyme.problem.desc': 'Code is a tool; the primary objective is understanding the exact business problem and crafting the cleanest, most efficient solution.',
    'whyme.stack.title': 'Comprehensive Web Understanding',
    'whyme.stack.desc': 'Deep backend strength backed by frontend, database, and infrastructure knowledge enables seamless synergy with multidisciplinary teams.',
    'whyme.learn.title': 'Rapid Technology Adoption',
    'whyme.learn.desc': 'Whenever a project demands an unfamiliar tool or emerging framework, I quickly master it and put it into production effectively.',
    'whyme.practical.title': 'Pragmatic & Product-Driven',
    'whyme.practical.desc': 'I prioritize building software that works reliably in production and serves users, avoiding unnecessary architectural bloat.',
    'whyme.adapt.title': 'Adaptability & Ownership',
    'whyme.adapt.desc': 'Project specifications evolve; I possess the flexibility to adapt swiftly, maintain momentum, and take full ownership of deliverables.',

    // Contact Section & Form
    'contact.tag': 'Contact',
    'contact.title': "Let's Build Something Great",
    'contact.subtitle': 'Open to full-time roles, freelance backend contracts, and technical collaborations',
    'contact.email': 'Direct Email',
    'contact.cv': 'Verified CV on Jobvision',
    'contact.telegram': 'Telegram',
    'contact.phone': 'Mobile Phone',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied to clipboard!',
    'contact.formTitle': 'Send a Direct Message',
    'contact.formName': 'Full Name',
    'contact.formEmail': 'Email Address',
    'contact.formMessage': 'Project Brief or Message',
    'contact.formSubmit': 'Send Message',
    'contact.formSuccess': 'Message sent successfully!',
    'preloader.subtitle': 'Ehsan Khodadust • Portfolio',

    // Footer
    'footer.tagline': 'Architecting resilient backend systems and high-performance software',
    'footer.copy': '© {year} Ehsan Khodadust. All rights reserved.',
    'footer.copyText': 'Ehsan Khodadust. All rights reserved.',
    'footer.backToTop': 'Back to Top'
  }
};

// 3. COMPLETE REPOSITORY & PROJECT DATA
const PROJECTS = [
  {
    id: 'ai-plate',
    featured: true,
    category: 'ai',
    title: {
      fa: 'پلاک‌بین (AI-PLATE) — سامانه هوشمند تشخیص پلاک خودروهای ایرانی',
      en: 'AI-PLATE — Intelligent Iranian License Plate Recognition System'
    },
    descriptionSimple: {
      fa: 'سامانه نرم‌افزاری هوشمند مبتنی بر یادگیری عمیق برای تشخیص و پلاک‌خوانی دقیق خودروهای ایرانی از روی تصاویر و ویدیوها.',
      en: 'An intelligent deep learning system designed for real-time detection and recognition of Iranian vehicle license plates from photos and video streams.'
    },
    descriptionDetailed: {
      fa: 'پروژه کارشناسی تحت راهنمایی دکتر غلامعلی‌نژاد. این سیستم با بهره‌گیری از مدل‌های بهینه‌سازی‌شده YOLOv5 و فریم‌ورک PyTorch پلاک خودرو را در شرایط نوری مختلف مکان‌یابی و استخراج می‌کند. رابط کاربری کامل با PySide6 (Qt) طراحی شده و قابلیت‌هایی نظیر پشتیبانی کامل از تقویم جلالی، جستجوی پیشرفته، تحلیل آماری، خروجی اکسل و ذخیره‌سازی در دیتابیس SQLite را داراست.',
      en: "Bachelor's capstone project supervised by Dr. Gholamalinezhad. Utilizing customized YOLOv5 models and PyTorch, it detects and extracts license plates under varied lighting conditions. Features a responsive PySide6 (Qt) desktop GUI, Jalali date support, query filtering, statistical charts, Excel export, and SQLite persistence."
    },
    tech: ['Python', 'YOLOv5', 'PyTorch', 'OpenCV', 'PySide6 (Qt)', 'SQLite', 'Pandas', 'NumPy'],
    github: 'https://github.com/eh3anm/AI-PLATE',
    language: 'Python',
    size: 'featured'
  },
  {
    id: 'parking-manger',
    featured: false,
    category: 'backend',
    title: { fa: 'سامانه مدیریت پارکینگ هوشمند', en: 'Urban Parking Management System' },
    description: {
      fa: 'سیستم جامع مدیریت تردد و محاسبه هزینه پارکینگ‌های شهری با PHP و MySQL و عملیات کامل CRUD.',
      en: 'A complete urban parking management application handling vehicle check-ins, rate calculations, and CRUD records with PHP and MySQL.'
    },
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML5/CSS3'],
    github: 'https://github.com/eh3anm/parking-manger',
    language: 'PHP',
    size: 'medium'
  },
  {
    id: 'versa-cafe',
    featured: false,
    category: 'web',
    title: { fa: 'پنل مدیریت کافه ورسا (Versa Cafe)', en: 'Versa Cafe — Offline Management Panel' },
    description: {
      fa: 'پنل مدیریت آفلاین سفارشات، منوی رستوران و کافه با رابط کاربری سریع و بدون نیاز به اینترنت.',
      en: 'An offline-first cafe order registration, billing, and menu administration web panel with a modern responsive UI.'
    },
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Local Storage'],
    github: 'https://github.com/eh3anm/versa-cafe',
    language: 'JavaScript',
    size: 'medium'
  },
  {
    id: 'dc-play',
    featured: false,
    category: 'web',
    title: { fa: 'پروژه تعاملی DC-PLAY', en: 'DC-PLAY Interactive Web Project' },
    description: {
      fa: 'پروژه تعاملی وب با تمرکز بر انیمیشن‌های فرانت‌اند و تعاملات داینامیک کاربر.',
      en: 'An interactive frontend web application focusing on rich UI animations and dynamic user interactions.'
    },
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Web APIs'],
    github: 'https://github.com/eh3anm/DC-PLAY',
    language: 'Web',
    size: 'medium'
  },
  {
    id: 'cafemanger',
    featured: false,
    category: 'backend',
    title: { fa: 'سیستم مدیریت کافه و رستوران', en: 'Cafe & Restaurant Management' },
    description: {
      fa: 'سامانه مدیریت فاکتور، سفارشات و حسابداری پایه کافه‌ها توسعه داده شده با PHP و پایگاه داده MySQL.',
      en: 'Invoice and order management system with basic bookkeeping tailored for cafes using PHP and MySQL.'
    },
    tech: ['PHP', 'MySQL', 'Bootstrap'],
    github: 'https://github.com/eh3anm/cafemanger',
    language: 'PHP',
    size: 'medium'
  },
  {
    id: 'curtainshop',
    featured: false,
    category: 'backend',
    title: { fa: 'سیستم فروشگاهی و مدیریت پرده‌سرا', en: 'Curtain Shop Inventory & Orders' },
    description: {
      fa: 'نرم‌افزار مدیریت انبار، ثبت سفارشات متراژی و محاسبه قیمت در فروشگاه‌های پرده.',
      en: 'Measurement calculation, inventory tracking, and sales management application built with PHP and MySQL.'
    },
    tech: ['PHP', 'MySQL', 'CRUD'],
    github: 'https://github.com/eh3anm/curtainshop',
    language: 'PHP',
    size: 'small'
  },
  {
    id: 'warehouse-mgr',
    featured: false,
    category: 'backend',
    title: { fa: 'سیستم انبارداری و کنترل موجودی', en: 'Warehouse & Inventory Manager' },
    description: {
      fa: 'سیستم مدیریت انبار کالا با قابلیت ثبت ورود/خروج، هشدار کسری موجودی و گزارش‌گیری.',
      en: 'Warehouse stock tracking system with check-in/out logging, low inventory warnings, and report generation.'
    },
    tech: ['PHP', 'MySQL'],
    github: 'https://github.com/eh3anm/warehouse-mgr',
    language: 'PHP',
    size: 'small'
  },
  {
    id: 'toolshop-car',
    featured: false,
    category: 'backend',
    title: { fa: 'سامانه مدیریت فروشگاه لوازم خودرو', en: 'Auto Parts Inventory System' },
    description: {
      fa: 'مدیریت قطعات یدکی خودرو و کنترل فاکتورهای مشتریان با PHP.',
      en: 'Automotive spare parts catalog and customer invoice management built with PHP and MySQL.'
    },
    tech: ['PHP', 'MySQL'],
    github: 'https://github.com/eh3anm/toolshop-car',
    language: 'PHP',
    size: 'small'
  },
  {
    id: 'smart-sports-scoreboard',
    featured: false,
    category: 'other',
    title: {
      fa: 'تابلو هوشمند مسابقات ورزشی (Smart Sports Scoreboard)',
      en: 'Dual-Arduino Smart Sports Scoreboard & Match System'
    },
    description: {
      fa: 'سامانه هوشمند و صنعتی ثبت و نمایش نتایج مسابقات ورزشی مبتنی بر پردازش موازی دو میکروکنترلر آردوینو (Master-Slave با ارتباط UART)، سون‌سگمنت‌های مالتی‌پلکس، LCD، کی‌پد، حافظه EEPROM و شبیه‌سازی کامل در پروتئوس.',
      en: 'Dual-Arduino sports scoreboard & match management system with Master-Slave UART architecture, multiplexed 7-segment displays, 16x2 LCD, keypad, non-volatile EEPROM storage, and Proteus simulation.'
    },
    tech: ['Arduino', 'C/C++', 'Proteus', 'UART', 'Embedded Systems', 'Digital Logic', 'EEPROM'],
    github: 'https://github.com/eh3anm/smart-sports-scoreboard',
    language: 'C++',
    size: 'medium'
  },
  {
    id: 'student-academic-performance-datamining',
    featured: false,
    category: 'other',
    title: {
      fa: 'داده‌کاوی عملکرد تحصیلی دانشجویان و پیش‌بینی مشروطی',
      en: 'Student Academic Performance & Probation Risk Analytics'
    },
    description: {
      fa: 'پروژه داده‌کاوی دانشگاهی برای تحلیل عادات مطالعه و شناسایی زودهنگام دانشجویان در معرض خطر مشروطی با الگوریتم‌های درخت تصمیم (Decision Tree) و خوشه‌بندی K-Means در RapidMiner.',
      en: 'Academic predictive data mining project analyzing study habits and forecasting academic probation risks using Decision Tree classification and K-Means clustering in RapidMiner.'
    },
    tech: ['RapidMiner', 'Data Mining', 'Decision Tree', 'K-Means', 'Analytics'],
    github: 'https://github.com/eh3anm/student-academic-performance-datamining',
    language: 'Data',
    size: 'medium'
  },
  {
    id: 'skill-antygravity-agent',
    featured: false,
    category: 'other',
    title: { fa: 'یکپارچه‌ساز ایجنت Antigravity', en: 'SKILL-ANTYGRAVITY-AGENT CLI' },
    description: {
      fa: 'پکیج ارتباطی و یکپارچه‌سازی ایجنت‌های هوش مصنوعی Antigravity با مسیر محلی /.agent جهت نصب و اجرای خودکار مهارت‌ها.',
      en: 'CLI utility connecting Antigravity AI agents with local (/.agent) directories for seamless package management and automation.'
    },
    tech: ['Node.js', 'AI Agents', 'Automation', 'CLI'],
    github: 'https://github.com/eh3anm/SKILL-ANTYGRAVITY-AGENT',
    language: 'JavaScript',
    size: 'small'
  },
  {
    id: 'arch-guide',
    featured: false,
    category: 'other',
    title: { fa: 'راهنمای راه‌اندازی سرور MySQL و آرچ لینوکس', en: 'Arch Linux & MySQL Workbench Server Guide' },
    description: {
      fa: 'مستندات و راهنمای جامع پیکربندی سرور دیتابیس MySQL و ریموت کانکشن در توزیع آرچ لینوکس.',
      en: 'Step-by-step technical guide for configuring MySQL Server and remote Workbench connections on Arch Linux.'
    },
    tech: ['Linux', 'Arch Linux', 'MySQL', 'Bash'],
    github: 'https://github.com/eh3anm/arch-mysql-workbench-server-guide',
    language: 'Linux',
    size: 'small'
  }
];

// 4. ACCURATE JALALI TO GREGORIAN CONVERTER & DYNAMIC AGE CALCULATOR
function jalaliToGregorian(jy, jm, jd) {
  const sal_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let gy;
  if (jy > 979) {
    gy = 1600;
    jy -= 979;
  } else {
    gy = 621;
  }
  let days = (365 * jy) + (Math.floor(jy / 33) * 8) + (Math.floor(((jy % 33) + 3) / 4)) + 78 + jd + ((jm < 7) ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);
  gy += 400 * Math.floor(days / 146097);
  days %= 146097;
  if (days > 36524) {
    gy += 100 * Math.floor(--days / 36524);
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    gy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  let gd = days + 1;
  const isLeap = ((gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0));
  let gm = 0;
  for (let m = 1; m <= 12; m++) {
    const mDays = (m === 2 && isLeap) ? 29 : [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
    if (gd <= mDays) {
      gm = m;
      break;
    }
    gd -= mDays;
  }
  return { year: gy, month: gm, day: gd };
}

function calculateDynamicAge() {
  const { year, month, day } = CONFIG.birthDate;
  const g = jalaliToGregorian(year, month, day);
  const birthDate = new Date(g.year, g.month - 1, g.day);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const mDiff = today.getMonth() - birthDate.getMonth();
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

function updateDynamicAge() {
  const age = calculateDynamicAge();
  const ageEl = document.getElementById('dynamic-age');
  const ageCounter = document.getElementById('dynamic-age-counter');
  if (ageEl) {
    ageEl.textContent = currentLang === 'fa' ? `${age} سال` : `${age} years`;
  }
  if (ageCounter) {
    ageCounter.textContent = age;
  }
}

// 5. I18N ENGINE & LANGUAGE SWITCHER
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(CONFIG.storageLangKey, lang);

  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'fa' ? 'rtl' : 'ltr';

  // Update Page Title
  if (lang === 'fa') {
    document.title = 'احسان خدادوست | مهندس کامپیوتر و توسعه‌دهنده Backend';
  } else {
    document.title = 'Ehsan Khodadust | Computer Engineer & Backend Developer';
  }

  // Update all [data-i18n] DOM elements
  const currentYear = new Date().getFullYear();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    let text = TRANSLATIONS[lang][key];
    if (typeof text === 'string') {
      text = text.replace('{year}', currentYear);
      if (text === '') {
        el.style.display = 'none';
      } else {
        el.style.display = '';
        el.textContent = text;
      }
    }
  });

  // Update Dynamic Age
  updateDynamicAge();

  // Reset Typewriter in new language
  restartTypewriter();

  // Re-render Dynamic Project Cards & Hero Ticker Subtitle
  renderHeroTicker();
  renderProjects();
}

// 6. THEME SWITCH ENGINE (DARK / LIGHT MODE)
function setTheme(theme) {
  currentTheme = theme;
  localStorage.setItem(CONFIG.storageThemeKey, theme);
  document.documentElement.setAttribute('data-theme', theme);
}

function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem(CONFIG.storageThemeKey) || CONFIG.defaultTheme;
  setTheme(savedTheme);

  themeBtn?.addEventListener('click', () => {
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });
}

// 7. PRELOADER ENGINE
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const hidePreloader = () => {
    preloader.classList.add('loaded');
    // Ensure all hero elements are instantly visible
    document.querySelectorAll('#hero .reveal, .hero-section .reveal').forEach(el => {
      el.classList.add('revealed');
    });
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 600);
  };

  if (document.readyState === 'complete') {
    setTimeout(hidePreloader, 200);
  } else {
    window.addEventListener('load', () => {
      setTimeout(hidePreloader, 350);
    });
  }

  // Fallback safety timeout
  setTimeout(hidePreloader, 1500);
}

// 8. CUSTOM DESKTOP MAGNETIC CURSOR
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor || window.matchMedia('(pointer: coarse)').matches) return;

  const dot = cursor.querySelector('.custom-cursor__dot');
  const ring = cursor.querySelector('.custom-cursor__ring');
  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function renderCursorRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(renderCursorRing);
  }
  requestAnimationFrame(renderCursorRing);

  // Hover magnetic magnification on interactive elements
  const hoverTargets = 'a, button, input, textarea, .project-card, .service-card, .skill-pill, .bento-card';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.add('custom-cursor--hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.remove('custom-cursor--hover');
    }
  });
}

// 9. TYPEWRITER EFFECT IN HERO
let typewriterTimeout = null;
const ROLES = {
  fa: [
    'میکروکنترلر و سیستم‌های تعبیه‌شده (R&D)',
    'طراحی بردهای الکترونیکی و مدار چاپی (Altium)',
    'سیستم‌های پایدار Backend و REST API',
    'برنامه‌نویسی سیستمی با زبان C و C++',
    'فریم‌ورک‌های مدرن Laravel و Python',
    'مدل‌های هوش مصنوعی و بینایی ماشین (YOLO)',
    'طراحی رابط کاربری و تجربه کاربری (UI/UX)'
  ],
  en: [
    'Microcontroller & Embedded Systems (R&D)',
    'Hardware & PCB Layout (Altium Designer)',
    'High-Performance Backend & REST APIs',
    'Systems Programming with C & C++',
    'Modern Laravel & Python Ecosystem',
    'AI & Computer Vision Models (YOLOv5)',
    'Modern UI/UX & Responsive Frontends'
  ]
};

function restartTypewriter() {
  if (typewriterTimeout) clearTimeout(typewriterTimeout);
  const targetEl = document.getElementById('typed-text');
  if (!targetEl) return;

  const list = ROLES[currentLang] || ROLES.fa;
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeStep() {
    const currentRole = list[roleIndex];
    if (isDeleting) {
      charIndex--;
      targetEl.textContent = currentRole.substring(0, charIndex);
    } else {
      charIndex++;
      targetEl.textContent = currentRole.substring(0, charIndex);
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 2200; // Pause at end of sentence
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % list.length;
      typeSpeed = 400; // Pause before typing next
    }

    typewriterTimeout = setTimeout(typeStep, typeSpeed);
  }

  typeStep();
}

// 10. HERO TICKER SUBTITLE STREAM ENGINE
const TICKER_ITEMS = {
  fa: [
    { icon: 'bi-cpu-fill', text: 'مهندسی میکروکنترلر و R&D در شرکت تسکا صنعت آراد' },
    { icon: 'bi-motherboard-fill', text: 'طراحی بردهای الکترونیکی و مدار چاپی (Altium Designer)' },
    { icon: 'bi-code-slash', text: 'برنامه‌نویسی سخت‌افزار و سیستم با زبان C و C++' },
    { icon: 'bi-server', text: 'توسعه معماری Backend و سیستم‌های سمت سرور' },
    { icon: 'bi-lightning-fill', text: 'فریم‌ورک‌های مدرن Laravel & Django' },
    { icon: 'bi-eye-fill', text: 'بینایی ماشین و یادگیری عمیق (YOLOv5 & PyTorch)' },
    { icon: 'bi-shield-check', text: 'طراحی امن RESTful API' },
    { icon: 'bi-ubuntu', text: 'محیط لینوکس و ابزارهای خط فرمان سرور' },
    { icon: 'bi-database-fill', text: 'بهینه‌سازی دیتابیس‌های رابطه‌ای MySQL' },
    { icon: 'bi-mortarboard-fill', text: 'مهندسی کامپیوتر — دانشگاه بزرگمهر قائنات' }
  ],
  en: [
    { icon: 'bi-cpu-fill', text: 'Microcontroller & R&D Engineering at Teska Sanat Arad' },
    { icon: 'bi-motherboard-fill', text: 'Schematic & PCB Layout (Altium Designer)' },
    { icon: 'bi-code-slash', text: 'Firmware & Systems Programming in C & C++' },
    { icon: 'bi-server', text: 'Backend Systems Architecture & APIs' },
    { icon: 'bi-lightning-fill', text: 'Modern Laravel & Python Ecosystem' },
    { icon: 'bi-eye-fill', text: 'Computer Vision & Deep Learning (YOLOv5)' },
    { icon: 'bi-shield-check', text: 'Secure High-Throughput RESTful APIs' },
    { icon: 'bi-ubuntu', text: 'Linux Environment & Server Administration' },
    { icon: 'bi-database-fill', text: 'Relational Database Optimization' },
    { icon: 'bi-mortarboard-fill', text: 'B.Sc. Software Engineering' }
  ]
};

function renderHeroTicker() {
  const track = document.getElementById('hero-ticker-track');
  if (!track) return;

  const items = TICKER_ITEMS[currentLang] || TICKER_ITEMS.fa;
  const doubled = [...items, ...items];

  track.innerHTML = doubled.map(item => `
    <div class="ticker-item">
      <i class="bi ${item.icon}"></i>
      <span>${item.text}</span>
    </div>
    <span class="ticker-dot-divider"></span>
  `).join('');
}

// 11. 3D TILT & MOUSE PARALLAX ON SEAMLESS HERO STAGE
function init3DTilt() {
  const visual = document.getElementById('hero-visual-tilt');
  if (!visual || window.matchMedia('(pointer: coarse)').matches) return;

  const stage = visual.querySelector('.hero-stage');
  if (!stage) return;

  visual.addEventListener('mousemove', (e) => {
    const rect = visual.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = -(y / rect.height) * 12;
    const rotY = (x / rect.width) * 12;

    stage.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
  });

  visual.addEventListener('mouseleave', () => {
    stage.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
}

// 11. LIVE ANIMATED NUMERIC COUNTERS
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.counter[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10) || 0;
        let count = 0;
        const stepTime = Math.max(20, Math.floor(1500 / target));

        const timer = setInterval(() => {
          count++;
          el.textContent = count;
          if (count >= target) {
            el.textContent = target;
            clearInterval(timer);
          }
        }, stepTime);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// 12. DYNAMIC PROJECT RENDERING & MODAL SYSTEM
function renderProjects() {
  renderFeaturedProject();
  renderGridProjects();
  renderCompactProjects();
}

function renderFeaturedProject() {
  const container = document.getElementById('projects-featured');
  if (!container) return;

  const project = PROJECTS.find(p => p.featured);
  if (!project) return;

  const title = project.title[currentLang] || project.title.en;
  const descSimple = project.descriptionSimple[currentLang] || project.descriptionSimple.en;
  const descDetailed = project.descriptionDetailed[currentLang] || project.descriptionDetailed.en;
  const featuredTagText = TRANSLATIONS[currentLang]['projects.featured'];
  const academicTagText = TRANSLATIONS[currentLang]['projects.academic'];
  const viewCodeText = TRANSLATIONS[currentLang]['projects.viewCode'];
  const detailsText = TRANSLATIONS[currentLang]['projects.details'];

  container.innerHTML = `
    <div class="featured-project-card">
      <div class="featured-project-card__top">
        <span class="featured-tag"><i class="bi bi-star-fill"></i> ${featuredTagText}</span>
        <span class="status-badge" style="background: rgba(99,102,241,0.15); border-color: rgba(99,102,241,0.3); color: #818cf8;">
          <i class="bi bi-mortarboard-fill"></i> ${academicTagText}
        </span>
      </div>

      <h3 class="featured-project-card__title">${title}</h3>
      <p class="featured-project-card__simple-desc">${descSimple}</p>
      <p class="featured-project-card__deep-desc">${descDetailed}</p>

      <div class="featured-project-card__techs">
        ${project.tech.map(t => `<span class="featured-tech-tag">${t}</span>`).join('')}
      </div>

      <div class="featured-project-card__actions">
        <button class="btn btn--primary" onclick="openProjectModal('ai-plate')">
          <i class="bi bi-info-circle-fill"></i>
          <span>${detailsText}</span>
        </button>
        ${project.github ? `
          <a href="${project.github}" target="_blank" rel="noopener" class="btn btn--glass">
            <i class="bi bi-github"></i>
            <span>${viewCodeText}</span>
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

function renderGridProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  let filtered = PROJECTS.filter(p => !p.featured && p.size === 'medium');
  if (currentFilter !== 'all') {
    filtered = filtered.filter(p => p.category === currentFilter);
  }

  const viewCodeText = TRANSLATIONS[currentLang]['projects.viewCode'];
  const detailsText = TRANSLATIONS[currentLang]['projects.details'];

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-dim);">
        <i class="bi bi-inbox" style="font-size: 2rem; display: block; margin-bottom: 0.5rem;"></i>
        <span>${currentLang === 'fa' ? 'پروژه‌ای در این دسته‌بندی یافت نشد.' : 'No projects in this category.'}</span>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(project => {
    const title = project.title[currentLang] || project.title.en;
    const desc = project.description[currentLang] || project.description.en;

    return `
      <div class="project-card" onclick="openProjectModal('${project.id}')">
        <div>
          <div class="project-card__header">
            <span class="project-card__cat">${project.language || project.category}</span>
            ${project.github ? `
              <a href="${project.github}" target="_blank" rel="noopener" class="project-card__github-link" aria-label="GitHub Repository" title="${viewCodeText}" onclick="event.stopPropagation();">
                <i class="bi bi-github"></i>
              </a>
            ` : ''}
          </div>
          <h4 class="project-card__title">${title}</h4>
          <p class="project-card__desc">${desc}</p>
        </div>

        <div class="project-card__footer">
          <div class="project-card__tech-list">
            ${project.tech.slice(0, 3).map(t => `<span class="project-card__tech-tag">${t}</span>`).join(' • ')}
          </div>
          <span class="project-card__view-btn">
            <span>${detailsText}</span>
            <i class="bi bi-arrow-up-right"></i>
          </span>
        </div>
      </div>
    `;
  }).join('');
}

function renderCompactProjects() {
  const container = document.getElementById('projects-compact');
  if (!container) return;

  const compactProjects = PROJECTS.filter(p => !p.featured && p.size === 'small');
  const sectionTitle = TRANSLATIONS[currentLang]['projects.compact.title'];

  container.innerHTML = `
    <h4 class="projects-compact-box__title">${sectionTitle}</h4>
    <div class="compact-list">
      ${compactProjects.map(project => {
        const title = project.title[currentLang] || project.title.en;
        const desc = project.description[currentLang] || project.description.en;
        return `
          <div class="compact-item" onclick="openProjectModal('${project.id}')" style="cursor: pointer;">
            <div>
              <div class="compact-item__title">${title}</div>
              <div class="compact-item__desc">${desc}</div>
            </div>
            ${project.github ? `
              <a href="${project.github}" target="_blank" rel="noopener" class="contact-card__action" style="width: 36px; height: 36px; font-size: 1.05rem;" title="View on GitHub" aria-label="View on GitHub" onclick="event.stopPropagation();">
                <i class="bi bi-github"></i>
              </a>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// 13. PROJECT MODAL CONTROLLER
function openProjectModal(projectId) {
  const project = PROJECTS.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const body = document.getElementById('project-modal-body');
  if (!modal || !body) return;

  const title = project.title[currentLang] || project.title.en;
  const desc = project.descriptionDetailed
    ? (project.descriptionDetailed[currentLang] || project.descriptionDetailed.en)
    : (project.description ? (project.description[currentLang] || project.description.en) : '');
  const viewCodeText = TRANSLATIONS[currentLang]['projects.viewCode'];

  body.innerHTML = `
    <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem; align-items: center;">
      <span class="project-card__cat">${project.category.toUpperCase()}</span>
      <span class="status-badge" style="font-size: 0.72rem;">${project.language || 'Software'}</span>
    </div>
    <h3 style="font-size: 1.5rem; font-weight: 800; color: var(--text-highlight); margin-bottom: 1rem;">${title}</h3>
    <p style="color: var(--text-muted); line-height: 1.85; margin-bottom: 1.5rem; font-size: 0.98rem;">${desc}</p>
    
    <div style="margin-bottom: 1.5rem;">
      <h5 style="font-size: 0.85rem; text-transform: uppercase; color: var(--text-dim); margin-bottom: 0.6rem; letter-spacing: 0.5px;">${currentLang === 'fa' ? 'فناوری‌های به‌کار رفته' : 'Technologies & Architecture'}</h5>
      <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
        ${project.tech.map(t => `<span class="skill-pill" style="font-size: 0.8rem; padding: 0.3rem 0.7rem;">${t}</span>`).join('')}
      </div>
    </div>

    ${project.github ? `
      <div style="margin-top: 2rem; display: flex; gap: 1rem;">
        <a href="${project.github}" target="_blank" rel="noopener" class="btn btn--primary btn--full">
          <i class="bi bi-github"></i>
          <span>${viewCodeText}</span>
        </a>
      </div>
    ` : ''}
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function initModalListeners() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('project-modal-close');
  const backdrop = document.getElementById('project-modal-backdrop');

  closeBtn?.addEventListener('click', closeProjectModal);
  backdrop?.addEventListener('click', closeProjectModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
}

// 14. PROJECT FILTERING ENGINE
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-pill');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter') || 'all';
      renderGridProjects();
    });
  });
}

// 15. INTERACTIVE FLOATING HEADER & NAVIGATION SPY
function initNavigation() {
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        current = section.getAttribute('id');
      }
    });

    if (current) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
      mobileNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }
  });

  // Mobile Drawer Toggle
  const menuToggle = document.getElementById('menu-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('mobile-drawer-backdrop');
  const drawerClose = document.getElementById('mobile-drawer-close');

  function openDrawer() {
    mobileDrawer?.classList.add('open');
    menuToggle?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer?.classList.remove('open');
    menuToggle?.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuToggle?.addEventListener('click', () => {
    if (mobileDrawer?.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  drawerBackdrop?.addEventListener('click', closeDrawer);
  drawerClose?.addEventListener('click', closeDrawer);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

// 16. LANGUAGE TOGGLE BUTTON LISTENER
function initLanguageToggle() {
  const langSwitch = document.getElementById('lang-switch');
  if (langSwitch) {
    langSwitch.addEventListener('click', () => {
      const nextLang = currentLang === 'fa' ? 'en' : 'fa';
      setLanguage(nextLang);
    });
  }
}

// 17. SCROLL REVEAL OBSERVER
function initScrollReveal() {
  // Immediately reveal hero elements above the fold
  document.querySelectorAll('#hero .reveal, .hero-section .reveal').forEach(el => {
    el.classList.add('revealed');
  });

  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(r => r.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '60px 0px 0px 0px',
    threshold: 0.02
  });

  reveals.forEach(r => observer.observe(r));
}

// 18. CIRCULAR SCROLL PROGRESS RING & BACK TO TOP
function initScrollProgress() {
  const progressBtn = document.getElementById('scroll-progress-btn');
  const circle = document.querySelector('.progress-ring__circle');
  if (!progressBtn || !circle) return;

  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  circle.style.strokeDasharray = `${circumference} ${circumference}`;
  circle.style.strokeDashoffset = circumference;

  function updateProgress() {
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    const scrollCurrent = window.scrollY;

    if (scrollCurrent > 300) {
      progressBtn.classList.add('visible');
    } else {
      progressBtn.classList.remove('visible');
    }

    if (scrollTotal > 0) {
      const progressFraction = Math.min(1, Math.max(0, scrollCurrent / scrollTotal));
      const offset = circumference - (progressFraction * circumference);
      circle.style.strokeDashoffset = offset;
    }
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  progressBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 19. INTERACTIVE CONTACT FORM SIMULATION & CLIPBOARD TOAST
function showToast(message) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-msg');
  if (!toast || !msgEl) return;

  msgEl.textContent = message || (currentLang === 'fa' ? 'در کلیپ‌بورد کپی شد!' : 'Copied to clipboard!');
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

function initClipboard() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(currentLang === 'fa' ? 'ایمیل کپی شد!' : 'Email copied!');
        });
      }
    });
  });
}

// 20. MASTER INITIALIZATION ON DOM READY
document.addEventListener('DOMContentLoaded', () => {
  // Dynamic footer copyright year
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // Initialize Preloader & Cursor early
  initPreloader();
  initCustomCursor();

  // Load Saved Language & Theme
  const savedLang = localStorage.getItem(CONFIG.storageLangKey) || CONFIG.defaultLang;
  setLanguage(savedLang);

  // Initialize All Features
  initThemeToggle();
  initNavigation();
  initLanguageToggle();
  init3DTilt();
  initAnimatedCounters();
  initProjectFilters();
  initModalListeners();
  initScrollReveal();
  initScrollProgress();
  initClipboard();
});
