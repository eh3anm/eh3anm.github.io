/**
 * ==========================================================================
 * EHSAN KHODADUST — PORTFOLIO ENGINE
 * Clean bilingual (FA/EN) logic, theme toggle, project filtering,
 * native <dialog> modal with light-dismiss fallback, and Jalali age engine.
 * ==========================================================================
 */

const CONFIG = {
  birthDate: { year: 1382, month: 11, day: 25 }, // 25 Bahman 1382 (Feb 14, 2004)
  defaultLang: 'fa',
  defaultTheme: 'dark',
  storageLangKey: 'ehsan-portfolio-lang',
  storageThemeKey: 'ehsan-portfolio-theme'
};

let currentLang = CONFIG.defaultLang;
let currentTheme = CONFIG.defaultTheme;
let currentFilter = 'all';

const TRANSLATIONS = {
  fa: {
    'brand.first': 'احسان',
    'brand.last': 'خدادوست',
    'nav.hero': 'خانه',
    'nav.skills': 'مهارت‌ها',
    'nav.projects': 'پروژه‌ها',
    'nav.experience': 'سوابق و دوره‌ها',
    'nav.about': 'درباره من',
    'nav.contact': 'تماس',
    'header.cv': 'مشاهده رزومه',

    // Hero
    'hero.prefix': 'من احسان',
    'hero.surname': 'خدادوستم',
    'hero.subtitle': 'مهندس کامپیوتر · توسعه‌دهنده Backend، هوش مصنوعی و امبدد',
    'hero.description': 'تمرکزم روی حل مسائل واقعی، ساخت سیستم‌های پایدار و مقیاس‌پذیر سمت سرور، بینایی ماشین (OCR)، شبکه و سیستم‌های میکروکنترلر است. خودم را محدود به یک زبان یا فریم‌ورک نمی‌دانم؛ هر نیازی را با مناسب‌ترین تکنولوژی پیاده‌سازی می‌کنم.',
    'hero.cta.contact': 'شروع همکاری',
    'hero.cta.projects': 'مشاهده پروژه‌ها',
    'hero.socialsLabel': 'شبکه‌های من:',

    // Categorized Skills
    'skills.title': 'مهارت‌های من',
    'skills.subtitle': 'تکنولوژی‌ها و ابزارهایی که به‌صورت دسته‌بندی‌شده در پروژه‌ها استفاده می‌کنم',
    'skills.cat.backend.title': 'بک‌اند و دیتابیس',
    'skills.cat.backend.desc': 'طراحی معماری سمت سرور، ساخت REST APIهای استاندارد، احراز هویت و بهینه‌سازی پایگاه‌داده‌های رابطه‌ای و NoSQL.',
    'skills.cat.frontend.title': 'فرانت‌اند و رابط کاربری',
    'skills.cat.frontend.desc': 'پیاده‌سازی پنل‌های مدیریت، وب‌اپلیکیشن‌های تعاملی و رابط‌های کاربری سریع و واکنش‌گرا.',
    'skills.cat.embedded.title': 'امبدد، سخت‌افزار و سیستم',
    'skills.cat.embedded.desc': 'برنامه‌نویسی میکروکنترلرها، طراحی شماتیک و بردهای PCB، زبان‌های سیستمی و شبیه‌سازی مدارات منطقی و صنعتی.',
    'skills.cat.other.title': 'هوش مصنوعی، شبکه و سایر مهارت‌ها',
    'skills.cat.other.desc': 'مدل‌های بینایی ماشین و OCR، شبکه و روترهای سیسکو، لینوکس، استقرار سیستم‌ها، وردپرس و اپلیکیشن موبایل.',
    'skills.item.circuits': 'مدارات منطقی و الکتریکی',

    // Projects
    'projects.title': 'پروژه‌های شاخص و نمونه‌کارها',
    'projects.subtitle': 'مجموعه‌ای از پروژه‌های هوش مصنوعی، سامانه‌های بک‌اند، سخت‌افزار و وب‌اپلیکیشن‌ها',
    'projects.viewAll': 'مشاهده همه در GitHub',
    'projects.filter.all': 'همه پروژه‌ها',
    'projects.filter.ai': 'هوش مصنوعی',
    'projects.filter.backend': 'بک‌اند و CRUD',
    'projects.filter.web': 'وب‌اپلیکیشن',
    'projects.filter.other': 'امبدد و سایر',
    'projects.details': 'جزئیات فنی',
    'projects.viewCode': 'مشاهده سورس در GitHub',
    'projects.compact.title': 'سایر ریپازیتوری‌ها و پروژه‌ها',

    // Experience, Education & Courses
    'experience.work.title': 'سوابق کاری',
    'experience.teska.role': 'مهندس میکروکنترلر و R&D',
    'experience.teska.status': 'مهر ۱۴۰۵ — اکنون',
    'experience.teska.company': 'شرکت تسکا صنعت آراد · بیرجند',
    'experience.teska.desc': 'طراحی و پیاده‌سازی سیستم‌های تعبیه‌شده مبتنی بر میکروکنترلر، برنامه‌نویسی میکروکنترلرها با زبان‌های C و C++، طراحی شماتیک و بردهای مدار چاپی (PCB) با Altium Designer، شبیه‌سازی در Proteus و تحقیق و توسعه سخت‌افزارهای صنعتی.',
    'experience.it.role': 'کارشناس IT (کار دانشجویی)',
    'experience.it.period': 'فروردین ۱۴۰۳ — دی ۱۴۰۴',
    'experience.it.company': 'دانشگاه بزرگمهر قائنات · قائن',
    'experience.it.desc': 'مدیریت و پیاده‌سازی مفاهیم شبکه و روترهای سیسکو (Cisco)، کار با سرورهای لینوکس و کنترل، پایش و نگهداری شبکه پخش اینترنت دانشگاه.',
    'experience.rabo.role': 'برنامه‌نویس بک‌اند PHP (Laravel)',
    'experience.rabo.status': 'تیر — شهریور ۱۴۰۴',
    'experience.rabo.company': 'شرکت برنامه‌نویسی رابو · بیرجند',
    'experience.rabo.desc': 'توسعه سامانه‌های سمت سرور با فریم‌ورک Laravel، مدیریت و توسعه پروژه‌های وردپرسی و همکاری در پیاده‌سازی فرانت‌اند با React و Next.js در کنار دیتابیس‌های رابطه‌ای.',

    'experience.uni.title': 'تحصیلات، افتخارات و فعالیت‌های دانشگاهی',
    'education.degree': 'کارشناسی مهندسی کامپیوتر — نرم‌افزار',
    'education.period': '۱۴۰۱ — ۱۴۰۵',
    'education.university': 'دانشگاه بزرگمهر قائنات',
    'education.desc': 'فارغ‌التحصیل مقطع کارشناسی · پروژه پایانی سامانه هوشمند تشخیص پلاک خودرو (AI-PLATE) با یادگیری عمیق و OCR (۱۴۰۴) تحت راهنمایی دکتر غلامعلی‌نژاد.',
    'experience.ctf.title': 'مسابقات CTF امنیت سایبری (سایبرباگ)',
    'experience.ctf.meta': 'کادر اجرایی و افتخارات CTF Bozorgmehr · ۱۴۰۴',
    'experience.ctf.desc': 'عضو کادر اجرایی مسابقات امنیت سایبری (سایبرباگ) و مشارکت در طراحی، توسعه و راه‌اندازی بستر مسابقات فتح پرچم (CTF) دانشگاه بزرگمهر قائنات.',
    'experience.icpc.title': 'مسابقات کشوری برنامه‌نویسی ICPC (زرشکد)',
    'experience.icpc.meta': 'کادر اجرایی و افتخارات ICPC زرشکد · ۱۴۰۳ — ۱۴۰۴',
    'experience.icpc.desc': 'عضو کادر اجرایی مسابقات کشوری برنامه‌نویسی زرشکد (ICPC) و همکاری در پیاده‌سازی سامانه و وب‌سایت برگزاری مسابقات دانشجویی دانشگاه بزرگمهر قائنات.',

    // Certificates & Courses
    'certs.title': 'دوره‌های آموزشی و گواهینامه‌ها',
    'certs.sub': 'دارای گواهینامه معتبر',
    'certs.c1.year': '۱۴۰۴',
    'certs.c1.duration': '۱ ماه · با گواهینامه',
    'certs.c1.title': 'هم‌افزایی سایبری و امنیت',
    'certs.c1.org': 'دانشگاه بیرجند',
    'certs.c2.year': '۱۴۰۴',
    'certs.c2.duration': '۷ روز · با گواهینامه',
    'certs.c2.title': 'چالش ساخت و تحلیل پروژه',
    'certs.c2.org': 'مرکز نوآوری افق',
    'certs.c3.year': '۱۴۰۲',
    'certs.c3.duration': '۳ ماه · با گواهینامه',
    'certs.c3.title': 'هوش مصنوعی در اتوماسیون و بینایی ماشین',
    'certs.c3.org': 'دانشگاه بزرگمهر قائنات',

    // About, Principles & Soft Skills
    'about.title': 'درباره من و رویکرد مهندسی',
    'about.p1': 'من احسان خدادوست هستم، فارغ‌التحصیل مهندسی کامپیوتر — گرایش نرم‌افزار از دانشگاه بزرگمهر قائنات. فردی منطقی، عمل‌گرا و علاقه‌مند به درک عمیق نحوه کارکرد سیستم‌ها و تبدیل ایده‌ها به نرم‌افزارهای قابل اتکا هستم.',
    'about.p2': 'تمرکز اصلی من بر توسعه Backend (PHP/Laravel، Python، Node.js)، پایگاه‌داده‌ها، سیستم‌های بینایی ماشین و OCR، شبکه و لینوکس و همچنین مهندسی میکروکنترلر و سخت‌افزار است. هدفم تبدیل‌شدن به یک توسعه‌دهنده همه‌جانبه و همواره در حال یادگیری و ساختن است.',
    'about.p3': 'در همکاری تیمی به ارتباط شفاف، پیگیری منظم و تمرکز روی پیدا کردن راه‌حل (به‌جای توقف روی مشکل) اهمیت می‌دهم و آماده یادگیری سریع تکنولوژی‌های جدید متناسب با نیاز پروژه هستم.',
    'about.detail.age': 'سن',
    'about.detail.location': 'موقعیت',
    'about.detail.locationVal': 'بیرجند / قائن، ایران',
    'about.detail.languages': 'زبان‌ها',
    'about.detail.languagesVal': 'فارسی (مادری) · انگلیسی (متوسط)',
    'about.detail.focus': 'تمرکز اصلی',
    'about.detail.personality': 'تیپ شخصیتی',
    'about.detail.personalityVal': 'ISTP (تحلیل‌گر و عمل‌گرا)',
    'about.detail.os': 'محیط کار',

    'whyme.title': 'زمینه‌های همکاری و مزیت‌های فنی',
    'whyme.problem.title': 'تمرکز بر حل مسئله واقعی و عمل‌گرایی',
    'whyme.problem.desc': 'شناخت دقیق صورت مسئله و خلق ساده‌ترین، پایدارترین و بهینه‌ترین راه‌حل بدون پیچیدگی‌های بی‌مورد.',
    'whyme.stack.title': 'تسلط بر بک‌اند، دیتابیس و REST API',
    'whyme.stack.desc': 'طراحی منطق سرور با Laravel، Python و Node.js، دیتابیس‌های MySQL/PostgreSQL/Redis و درک کامل از React و Next.js.',
    'whyme.hardware.title': 'تجربه عملی سخت‌افزار، شبکه و هوش مصنوعی',
    'whyme.hardware.desc': 'از طراحی برد و برنامه‌نویسی C/C++ میکروکنترلرها و شبکه سیسکو/لینوکس تا بینایی ماشین و OCR با YOLOv5 و PyTorch.',
    'whyme.learn.title': 'یادگیری سریع، کار تیمی و مسئولیت‌پذیری',
    'whyme.learn.desc': 'تطبیق سریع با ابزارهای جدید، مدیریت مستقل وظایف و ارتباط شفاف با تیم در طول پروژه.',

    'softskills.title': 'مهارت‌های نرم',
    'softskills.s1': 'حل مسئله و تفکر تحلیلی',
    'softskills.s2': 'یادگیری مستمر و سریع',
    'softskills.s3': 'کار تیمی و ارتباط مؤثر',
    'softskills.s4': 'مسئولیت‌پذیری',
    'softskills.s5': 'مدیریت مستقل وظایف',
    'softskills.s6': 'توجه به جزئیات',

    // Contact & Footer
    'contact.title': 'بیایید با هم همکاری کنیم!',
    'contact.subtitle': 'آماده دریافت پیشنهادات کاری، پروژه‌های فریلنسری و همکاری‌های فنی.',
    'contact.email': 'ایمیل',
    'contact.phone': 'تلفن',
    'contact.telegram': 'تلگرام',
    'contact.cvBtn': 'رزومه جاب‌ویژن',
    'footer.copyText': 'احسان خدادوست. تمامی حقوق محفوظ است.'
  },
  en: {
    'brand.first': 'Ehsan',
    'brand.last': 'Khodadust',
    'nav.hero': 'Home',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'header.cv': 'View CV',

    // Hero
    'hero.prefix': "I'm Ehsan",
    'hero.surname': 'Khodadust',
    'hero.subtitle': 'Computer Engineer · Backend, AI & Embedded Developer',
    'hero.description': 'Focused on solving real-world problems, building reliable & scalable backend systems, computer vision (OCR), networking, and microcontroller hardware. Pragmatic and tech-agnostic — always picking the right stack for the job.',
    'hero.cta.contact': 'Start Collaborating',
    'hero.cta.projects': 'View Projects',
    'hero.socialsLabel': 'Find me on:',

    // Categorized Skills
    'skills.title': 'My Skills',
    'skills.subtitle': 'Technologies and engineering tools organized by domain',
    'skills.cat.backend.title': 'Backend & Databases',
    'skills.cat.backend.desc': 'Server-side architecture, standardized RESTful APIs, secure authentication, and relational & NoSQL database optimization.',
    'skills.cat.frontend.title': 'Frontend & UI',
    'skills.cat.frontend.desc': 'Building fast, responsive web applications, admin dashboards, and clean user interfaces.',
    'skills.cat.embedded.title': 'Embedded, Hardware & Systems',
    'skills.cat.embedded.desc': 'Microcontroller firmware, schematic & PCB layout design, systems languages, and industrial circuit simulation.',
    'skills.cat.other.title': 'AI, Networking & Other Skills',
    'skills.cat.other.desc': 'Computer vision & OCR models, Cisco networking, Linux servers, containerization, WordPress, and mobile development.',
    'skills.item.circuits': 'Digital & Electrical Circuits',

    // Projects
    'projects.title': 'Featured & Delivered Projects',
    'projects.subtitle': 'A selection of computer vision, backend systems, embedded hardware, and web applications',
    'projects.viewAll': 'View All on GitHub',
    'projects.filter.all': 'All Projects',
    'projects.filter.ai': 'AI & Vision',
    'projects.filter.backend': 'Backend & CRUD',
    'projects.filter.web': 'Web Apps',
    'projects.filter.other': 'Embedded & Other',
    'projects.details': 'Details',
    'projects.viewCode': 'View Source on GitHub',
    'projects.compact.title': 'Other Repositories & Tools',

    // Experience, Education & Courses
    'experience.work.title': 'Work Experience',
    'experience.teska.role': 'Microcontroller & R&D Engineer',
    'experience.teska.status': 'Oct 2026 — Present',
    'experience.teska.company': 'Teska Sanat Arad Co. · Birjand, Iran',
    'experience.teska.desc': 'Designing microcontroller-based embedded systems, firmware programming in C and C++, schematic and PCB layout in Altium Designer, Proteus simulation, and industrial hardware R&D.',
    'experience.it.role': 'IT Specialist (Student Role)',
    'experience.it.period': 'Mar 2024 — Jan 2026',
    'experience.it.company': 'University of Bozorgmehr Qaenat · Qaen, Iran',
    'experience.it.desc': 'Cisco router & networking infrastructure administration, Linux server management, and monitoring/controlling the university internet distribution network.',
    'experience.rabo.role': 'PHP Backend Developer (Laravel)',
    'experience.rabo.status': 'Jun — Sep 2025',
    'experience.rabo.company': 'Rabo Software Co. · Birjand, Iran',
    'experience.rabo.desc': 'Built server-side applications with Laravel, managed WordPress websites, and collaborated on React and Next.js frontend interfaces alongside relational databases.',

    'experience.uni.title': 'Education, Honors & Campus Platforms',
    'education.degree': 'B.Sc. Computer Engineering (Software)',
    'education.period': '2022 — 2026',
    'education.university': 'University of Bozorgmehr Qaenat',
    'education.desc': "Graduated B.Sc. · Capstone project: AI-PLATE Iranian license plate recognition system with deep learning & OCR (2025), supervised by Dr. Gholamalinezhad.",
    'experience.ctf.title': 'Cybersecurity CTF Contest (CyberBug)',
    'experience.ctf.meta': 'Organizing Committee & CTF Bozorgmehr Honors · 2025',
    'experience.ctf.desc': 'Executive committee member for the CyberBug CTF competition and contributor to building and deploying the university Capture The Flag platform.',
    'experience.icpc.title': 'National ICPC Programming Contest (ZereshkCode)',
    'experience.icpc.meta': 'Organizing Committee & ICPC ZereshkCode Honors · 2024 — 2025',
    'experience.icpc.desc': 'Executive committee member for the national ICPC ZereshkCode contest and contributor to developing the official collegiate contest web platform.',

    // Certificates & Courses
    'certs.title': 'Courses & Certifications',
    'certs.sub': 'Certified training',
    'certs.c1.year': '2025',
    'certs.c1.duration': '1 Month · Certified',
    'certs.c1.title': 'Cybersecurity & Cyber Synergy',
    'certs.c1.org': 'University of Birjand',
    'certs.c2.year': '2025',
    'certs.c2.duration': '7 Days · Certified',
    'certs.c2.title': 'Project Building & Analysis Challenge',
    'certs.c2.org': 'Ofogh Innovation Center',
    'certs.c3.year': '2023',
    'certs.c3.duration': '3 Months · Certified',
    'certs.c3.title': 'AI in Automation & Computer Vision',
    'certs.c3.org': 'University of Bozorgmehr Qaenat',

    // About, Principles & Soft Skills
    'about.title': 'About Me & Engineering Approach',
    'about.p1': "I'm Ehsan Khodadust, a Computer Engineering (Software) graduate from the University of Bozorgmehr Qaenat. I'm logical, pragmatic, and deeply curious about how systems work under the hood.",
    'about.p2': 'My core focus spans Backend Development (PHP/Laravel, Python, Node.js), databases, Computer Vision & OCR, Linux/networking, and embedded microcontroller engineering. My goal is to keep growing as a well-rounded engineer who builds reliable products.',
    'about.p3': 'I value clear team communication, ownership, and focusing on solutions rather than obstacles — and I never limit myself to a single language or framework when a project needs something new.',
    'about.detail.age': 'Age',
    'about.detail.location': 'Location',
    'about.detail.locationVal': 'Birjand / Qaen, Iran',
    'about.detail.languages': 'Languages',
    'about.detail.languagesVal': 'Persian (Native) · English (Intermediate)',
    'about.detail.focus': 'Primary Focus',
    'about.detail.personality': 'Personality',
    'about.detail.personalityVal': 'ISTP (Analytical & Pragmatic)',
    'about.detail.os': 'Environment',

    'whyme.title': 'Capabilities & Why Work With Me',
    'whyme.problem.title': 'Problem-First & Pragmatic',
    'whyme.problem.desc': 'Understanding the exact problem and crafting the simplest, most reliable solution without unnecessary bloat.',
    'whyme.stack.title': 'Backend, Database & REST API Depth',
    'whyme.stack.desc': 'Server-side architecture with Laravel, Python & Node.js, MySQL/PostgreSQL/Redis databases, plus solid React & Next.js experience.',
    'whyme.hardware.title': 'Hands-on Hardware, Network & AI',
    'whyme.hardware.desc': 'From PCB layout, C/C++ microcontrollers, and Cisco/Linux networking to Computer Vision & OCR pipelines with YOLOv5 and PyTorch.',
    'whyme.learn.title': 'Fast Adoption, Teamwork & Ownership',
    'whyme.learn.desc': 'Quickly mastering unfamiliar stacks, managing tasks independently, and maintaining transparent collaboration.',

    'softskills.title': 'Soft Skills',
    'softskills.s1': 'Analytical Problem Solving',
    'softskills.s2': 'Fast & Continuous Learning',
    'softskills.s3': 'Teamwork & Clear Communication',
    'softskills.s4': 'Ownership & Accountability',
    'softskills.s5': 'Independent Task Management',
    'softskills.s6': 'Attention to Detail',

    // Contact & Footer
    'contact.title': "Let's Build Something Great!",
    'contact.subtitle': 'Open to full-time roles, freelance backend contracts, and technical collaborations.',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.telegram': 'Telegram',
    'contact.cvBtn': 'Jobvision CV',
    'footer.copyText': 'Ehsan Khodadust. All rights reserved.'
  }
};

const PROJECTS = [
  {
    id: 'ai-plate',
    featured: true,
    category: 'ai',
    thumbType: 'plate',
    badgeTag: 'YOLOv5 · OCR · 1404',
    title: {
      fa: 'پلاک‌بین (AI-PLATE) — تشخیص پلاک خودرو',
      en: 'AI-PLATE — Iranian License Plate Recognition'
    },
    description: {
      fa: 'سامانه هوشمند مبتنی بر یادگیری عمیق و OCR با YOLOv5 و PyTorch برای تشخیص پلاک خودروهای ایرانی از تصویر و ویدیو با تقویم جلالی و خروجی اکسل.',
      en: 'Deep learning & OCR system built with YOLOv5 and PyTorch for real-time Iranian license plate detection from photos and videos, featuring Jalali calendar and Excel export.'
    },
    descriptionDetailed: {
      fa: 'پروژه کارشناسی (۱۴۰۴) تحت راهنمایی دکتر غلامعلی‌نژاد. این سیستم با بهره‌گیری از مدل‌های بهینه‌سازی‌شده YOLOv5، فریم‌ورک PyTorch و تکنیک‌های OCR پلاک خودرو را در شرایط نوری مختلف مکان‌یابی و استخراج می‌کند. رابط کاربری کامل با PySide6 (Qt) طراحی شده و قابلیت‌هایی نظیر پشتیبانی کامل از تقویم جلالی، جستجوی پیشرفته، تحلیل آماری، خروجی اکسل و ذخیره‌سازی در دیتابیس SQLite را داراست.',
      en: "Bachelor's capstone project (2025) supervised by Dr. Gholamalinezhad. Utilizing customized YOLOv5 models, PyTorch, and OCR pipelines, it detects and extracts license plates under varied lighting conditions. Features a responsive PySide6 (Qt) desktop GUI, Jalali date support, query filtering, statistical charts, Excel export, and SQLite persistence."
    },
    tech: ['Python', 'YOLOv5', 'PyTorch', 'OpenCV', 'OCR', 'PySide6 (Qt)', 'SQLite', 'Pandas'],
    github: 'https://github.com/eh3anm/AI-PLATE',
    language: 'Python',
    inMainGrid: true
  },
  {
    id: 'aero-desk',
    featured: false,
    category: 'web',
    thumbType: 'bars',
    badgeTag: 'Aviation Web · 1404',
    title: {
      fa: 'سایت هوانوردی Aero Desk',
      en: 'Aero Desk — Aviation Web Platform'
    },
    description: {
      fa: 'پلتفرم و وب‌سایت تخصصی هوانوردی (۱۴۰۴) با تمرکز بر رابط کاربری مدرن، ساختار واکنش‌گرا و تجربه کاربری سریع.',
      en: 'Dedicated aviation web platform (2025) built with a modern responsive interface and clean information architecture.'
    },
    descriptionDetailed: {
      fa: 'پروژه وب‌سایت هوانوردی Aero Desk طراحی و توسعه داده شده در سال ۱۴۰۴ با تمرکز بر ارائه خدمات و اطلاعات حوزه هوانوردی در یک رابط کاربری مدرن، سریع و کاملاً واکنش‌گرا.',
      en: 'Aero Desk aviation web application developed in 2025, delivering aviation information and interactive workflows through a fast, responsive modern frontend.'
    },
    tech: ['Web Platform', 'Frontend', 'Responsive UI', 'JavaScript'],
    github: null,
    language: 'Web',
    inMainGrid: true
  },
  {
    id: 'parking-manger',
    featured: false,
    category: 'backend',
    thumbType: 'bars',
    badgeTag: 'CRUD · MySQL',
    title: {
      fa: 'سامانه مدیریت پارکینگ هوشمند',
      en: 'Urban Parking Management System'
    },
    description: {
      fa: 'سیستم جامع مدیریت تردد و محاسبه خودکار هزینه پارکینگ‌های شهری با PHP و MySQL و عملیات کامل CRUD.',
      en: 'Complete urban parking management application handling vehicle check-ins, rate calculations, and CRUD records with PHP and MySQL.'
    },
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML5/CSS3'],
    github: 'https://github.com/eh3anm/parking-manger',
    language: 'PHP',
    inMainGrid: true
  },
  {
    id: 'smart-sports-scoreboard',
    featured: false,
    category: 'other',
    thumbType: 'bars',
    badgeTag: 'Dual-Arduino · UART',
    title: {
      fa: 'تابلو هوشمند مسابقات ورزشی',
      en: 'Smart Sports Scoreboard (Dual-Arduino)'
    },
    description: {
      fa: 'پردازش موازی دو میکروکنترلر آردوینو (Master-Slave با UART)، سون‌سگمنت مالتی‌پلکس، LCD، حافظه EEPROM و شبیه‌سازی پروتئوس.',
      en: 'Dual-Arduino Master-Slave UART scoreboard with multiplexed 7-segment displays, 16x2 LCD, keypad, EEPROM storage, and Proteus simulation.'
    },
    descriptionDetailed: {
      fa: 'سامانه هوشمند و صنعتی ثبت و نمایش نتایج مسابقات ورزشی مبتنی بر پردازش موازی دو میکروکنترلر آردوینو (Master-Slave با ارتباط UART)، سون‌سگمنت‌های مالتی‌پلکس، LCD، کی‌پد، حافظه EEPROM و شبیه‌سازی کامل در پروتئوس.',
      en: 'Dual-Arduino sports scoreboard & match management system with Master-Slave UART architecture, multiplexed 7-segment displays, 16x2 LCD, keypad, non-volatile EEPROM storage, and Proteus simulation.'
    },
    tech: ['Arduino', 'C/C++', 'Proteus', 'UART', 'Embedded Systems', 'Digital Logic', 'EEPROM'],
    github: 'https://github.com/eh3anm/smart-sports-scoreboard',
    language: 'C++',
    inMainGrid: true
  },
  {
    id: 'versa-cafe',
    featured: false,
    category: 'web',
    thumbType: 'bars',
    badgeTag: 'Offline-First UI',
    title: {
      fa: 'پنل مدیریت کافه ورسا (Versa Cafe)',
      en: 'Versa Cafe — Offline Management Panel'
    },
    description: {
      fa: 'پنل مدیریت آفلاین سفارشات، منوی رستوران و کافه با رابط کاربری سریع و بدون نیاز به اینترنت.',
      en: 'Offline-first cafe order registration, billing, and menu administration web panel with a modern responsive UI.'
    },
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Local Storage'],
    github: 'https://github.com/eh3anm/versa-cafe',
    language: 'JavaScript',
    inMainGrid: true
  },
  {
    id: 'cafemanger',
    featured: false,
    category: 'backend',
    thumbType: 'bars',
    badgeTag: 'PHP · MySQL',
    title: {
      fa: 'سیستم مدیریت کافه و رستوران',
      en: 'Cafe & Restaurant Management'
    },
    description: {
      fa: 'سامانه مدیریت فاکتور، سفارشات و حسابداری پایه کافه‌ها توسعه داده شده با PHP و پایگاه داده MySQL.',
      en: 'Invoice and order management system with basic bookkeeping tailored for cafes using PHP and MySQL.'
    },
    tech: ['PHP', 'MySQL', 'Bootstrap'],
    github: 'https://github.com/eh3anm/cafemanger',
    language: 'PHP',
    inMainGrid: true
  },
  {
    id: 'student-academic-performance-datamining',
    featured: false,
    category: 'other',
    thumbType: 'bars',
    badgeTag: 'Decision Tree · K-Means',
    title: {
      fa: 'داده‌کاوی عملکرد تحصیلی دانشجویان',
      en: 'Student Academic Performance Analytics'
    },
    description: {
      fa: 'تحلیل عادات مطالعه و پیش‌بینی ریسک مشروطی دانشجویان با الگوریتم‌های درخت تصمیم و خوشه‌بندی K-Means در RapidMiner.',
      en: 'Academic predictive data mining project analyzing study habits and forecasting probation risks using Decision Tree and K-Means clustering in RapidMiner.'
    },
    tech: ['RapidMiner', 'Data Mining', 'Decision Tree', 'K-Means', 'Analytics'],
    github: 'https://github.com/eh3anm/student-academic-performance-datamining',
    language: 'Data',
    inMainGrid: true
  },
  {
    id: 'skill-antygravity-agent',
    featured: false,
    category: 'other',
    thumbType: 'bars',
    badgeTag: 'Node.js · AI CLI',
    title: {
      fa: 'یکپارچه‌ساز ایجنت Antigravity',
      en: 'SKILL-ANTYGRAVITY-AGENT CLI'
    },
    description: {
      fa: 'پکیج CLI ارتباطی و یکپارچه‌سازی ایجنت‌های هوش مصنوعی Antigravity با مسیر محلی /.agent برای مدیریت مهارت‌ها.',
      en: 'CLI utility connecting Antigravity AI agents with local (/.agent) directories for seamless skill management and automation.'
    },
    tech: ['Node.js', 'AI Agents', 'Automation', 'CLI'],
    github: 'https://github.com/eh3anm/SKILL-ANTYGRAVITY-AGENT',
    language: 'JavaScript',
    inMainGrid: true
  },
  {
    id: 'dc-play',
    featured: false,
    category: 'web',
    thumbType: 'bars',
    badgeTag: 'Interactive Web',
    title: {
      fa: 'پروژه تعاملی DC-PLAY',
      en: 'DC-PLAY Interactive Web Project'
    },
    description: {
      fa: 'پروژه تعاملی وب با تمرکز بر انیمیشن‌های فرانت‌اند و تعاملات داینامیک کاربر.',
      en: 'Interactive frontend web application focusing on rich UI animations and dynamic user interactions.'
    },
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Web APIs'],
    github: 'https://github.com/eh3anm/DC-PLAY',
    language: 'Web',
    inMainGrid: false
  },
  {
    id: 'curtainshop',
    featured: false,
    category: 'backend',
    thumbType: 'bars',
    badgeTag: 'PHP · CRUD',
    title: {
      fa: 'سیستم فروشگاهی و مدیریت پرده‌سرا',
      en: 'Curtain Shop Inventory & Orders'
    },
    description: {
      fa: 'نرم‌افزار مدیریت انبار، ثبت سفارشات متراژی و محاسبه قیمت در فروشگاه‌های پرده.',
      en: 'Measurement calculation, inventory tracking, and sales management application built with PHP and MySQL.'
    },
    tech: ['PHP', 'MySQL', 'CRUD'],
    github: 'https://github.com/eh3anm/curtainshop',
    language: 'PHP',
    inMainGrid: false
  },
  {
    id: 'warehouse-mgr',
    featured: false,
    category: 'backend',
    thumbType: 'bars',
    badgeTag: 'PHP · Inventory',
    title: {
      fa: 'سیستم انبارداری و کنترل موجودی',
      en: 'Warehouse & Inventory Manager'
    },
    description: {
      fa: 'سیستم مدیریت انبار کالا با قابلیت ثبت ورود/خروج، هشدار کسری موجودی و گزارش‌گیری.',
      en: 'Warehouse stock tracking system with check-in/out logging, low inventory warnings, and report generation.'
    },
    tech: ['PHP', 'MySQL'],
    github: 'https://github.com/eh3anm/warehouse-mgr',
    language: 'PHP',
    inMainGrid: false
  },
  {
    id: 'toolshop-car',
    featured: false,
    category: 'backend',
    thumbType: 'bars',
    badgeTag: 'PHP · Invoices',
    title: {
      fa: 'سامانه مدیریت فروشگاه لوازم خودرو',
      en: 'Auto Parts Inventory System'
    },
    description: {
      fa: 'مدیریت قطعات یدکی خودرو و کنترل فاکتورهای مشتریان با PHP.',
      en: 'Automotive spare parts catalog and customer invoice management built with PHP and MySQL.'
    },
    tech: ['PHP', 'MySQL'],
    github: 'https://github.com/eh3anm/toolshop-car',
    language: 'PHP',
    inMainGrid: false
  },
  {
    id: 'arch-guide',
    featured: false,
    category: 'other',
    thumbType: 'bars',
    badgeTag: 'Arch Linux · MySQL',
    title: {
      fa: 'راهنمای سرور MySQL و آرچ لینوکس',
      en: 'Arch Linux & MySQL Server Guide'
    },
    description: {
      fa: 'مستندات و راهنمای جامع پیکربندی سرور دیتابیس MySQL و ریموت کانکشن در توزیع آرچ لینوکس.',
      en: 'Step-by-step technical guide for configuring MySQL Server and remote Workbench connections on Arch Linux.'
    },
    tech: ['Linux', 'Arch Linux', 'MySQL', 'Bash'],
    github: 'https://github.com/eh3anm/arch-mysql-workbench-server-guide',
    language: 'Linux',
    inMainGrid: false
  }
];

/* ================= JALALI CONVERTER & DYNAMIC AGE ================= */
function jalaliToGregorian(jy, jm, jd) {
  let gy;
  if (jy > 979) {
    gy = 1600;
    jy -= 979;
  } else {
    gy = 621;
  }
  let days =
    365 * jy +
    Math.floor(jy / 33) * 8 +
    Math.floor(((jy % 33) + 3) / 4) +
    78 +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);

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
  const isLeap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
  let gm = 0;
  const monthDays = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  for (let m = 1; m <= 12; m++) {
    const mDays = m === 2 && isLeap ? 29 : monthDays[m];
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
  if (ageEl) {
    ageEl.textContent = currentLang === 'fa' ? `${age} سال` : `${age} years`;
  }
}

/* ================= I18N & THEME ================= */
function setLanguage(lang) {
  currentLang = lang;
  try {
    localStorage.setItem(CONFIG.storageLangKey, lang);
  } catch {
    // Ignore storage access restriction
  }

  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'fa' ? 'rtl' : 'ltr';

  document.title =
    lang === 'fa'
      ? 'احسان خدادوست | مهندس کامپیوتر و توسعه‌دهنده نرم‌افزار'
      : 'Ehsan Khodadust | Computer Engineer & Software Developer';

  const langBtn = document.getElementById('lang-switch');
  if (langBtn) {
    langBtn.textContent = lang === 'fa' ? 'EN' : 'FA';
  }

  const currentYear = new Date().getFullYear();
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const text = TRANSLATIONS[lang][key];
    if (typeof text === 'string') {
      el.textContent = text.replace('{year}', currentYear);
    }
  });

  updateDynamicAge();
  renderProjects();
}

function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  if (metaColorScheme) {
    metaColorScheme.setAttribute('content', theme);
  }
  try {
    localStorage.setItem(CONFIG.storageThemeKey, theme);
  } catch {
    // Ignore storage access restriction
  }
}

function initThemeToggle() {
  let savedTheme = CONFIG.defaultTheme;
  try {
    savedTheme = localStorage.getItem(CONFIG.storageThemeKey) || CONFIG.defaultTheme;
  } catch {
    savedTheme = CONFIG.defaultTheme;
  }
  setTheme(savedTheme);

  const themeBtn = document.getElementById('theme-toggle');
  themeBtn?.addEventListener('click', () => {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
}

function initLanguageToggle() {
  const langBtn = document.getElementById('lang-switch');
  langBtn?.addEventListener('click', () => {
    setLanguage(currentLang === 'fa' ? 'en' : 'fa');
  });
}

/* ================= PROJECTS RENDERING & NATIVE DIALOG ================= */
function buildProjectThumb(project) {
  const thumbClass = `thumb-${project.category}`;
  if (project.thumbType === 'plate') {
    return `
      <div class="project-thumb ${thumbClass}">
        <div class="mini-window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="mini-plate" aria-hidden="true">
          <div class="mini-plate-flag">IR</div>
          <div class="mini-plate-txt">۴۲ ب ۷۸۵</div>
          <div class="mini-plate-ir">۵۲</div>
        </div>
        <span class="thumb-tag">${project.badgeTag}</span>
      </div>
    `;
  }

  return `
    <div class="project-thumb ${thumbClass}">
      <div class="mini-window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="mini-ui-bars" aria-hidden="true">
        <div class="mini-ui-row"><span class="mini-ui-pill" style="width:46%"></span><span class="mini-ui-pill-sm"></span></div>
        <div class="mini-ui-row"><span class="mini-ui-pill" style="width:62%"></span><span class="mini-ui-pill-sm"></span></div>
        <div class="mini-ui-row"><span class="mini-ui-pill" style="width:35%"></span><span class="mini-ui-pill-sm"></span></div>
      </div>
      <span class="thumb-tag">${project.badgeTag}</span>
    </div>
  `;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  const compactWrap = document.getElementById('projects-compact');
  if (!grid) return;

  const detailsLabel = TRANSLATIONS[currentLang]['projects.details'];
  const viewCodeLabel = TRANSLATIONS[currentLang]['projects.viewCode'];

  const list =
    currentFilter === 'all'
      ? PROJECTS.filter((p) => p.inMainGrid)
      : PROJECTS.filter((p) => p.category === currentFilter);

  grid.innerHTML = list
    .map((project) => {
      const title = project.title[currentLang] || project.title.en;
      const desc = project.description[currentLang] || project.description.en;
      const techLine = project.tech.slice(0, 4).join(', ');

      return `
        <article class="project-card" data-project-id="${project.id}">
          ${buildProjectThumb(project)}
          <div class="project-body">
            <h3 class="project-title">${title}</h3>
            <div class="project-tech">${techLine}</div>
            <p class="project-desc">${desc}</p>
            <div class="project-foot">
              <button type="button" class="project-demo" data-open-modal="${project.id}">
                <span>${detailsLabel}</span>
                <span aria-hidden="true">↗</span>
              </button>
              ${
                project.github
                  ? `<a href="${project.github}" target="_blank" rel="noopener" class="project-gh" aria-label="${viewCodeLabel}" title="${viewCodeLabel}" data-stop-card="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.18-.02-2.14-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.35.78 1.05.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                    </a>`
                  : ''
              }
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  if (compactWrap) {
    if (currentFilter === 'all') {
      const compactProjects = PROJECTS.filter((p) => !p.inMainGrid);
      const compactTitle = TRANSLATIONS[currentLang]['projects.compact.title'];
      compactWrap.style.display = '';
      compactWrap.innerHTML = `
        <h3 class="projects-compact-title">${compactTitle}</h3>
        <div class="compact-list">
          ${compactProjects
            .map((project) => {
              const title = project.title[currentLang] || project.title.en;
              const desc = project.description[currentLang] || project.description.en;
              return `
                <div class="compact-item" data-project-id="${project.id}" role="button" tabindex="0">
                  <div>
                    <div class="compact-item__title">${title}</div>
                    <div class="compact-item__desc">${desc}</div>
                  </div>
                  ${
                    project.github
                      ? `<a href="${project.github}" target="_blank" rel="noopener" class="project-gh" aria-label="${viewCodeLabel}" title="${viewCodeLabel}" data-stop-card="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.18-.02-2.14-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.35.78 1.05.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                        </a>`
                      : ''
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    } else {
      compactWrap.style.display = 'none';
    }
  }
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const dialog = document.getElementById('project-modal');
  const badgesEl = document.getElementById('project-modal-badges');
  const titleEl = document.getElementById('project-modal-title');
  const bodyEl = document.getElementById('project-modal-body');
  if (!project || !dialog || !badgesEl || !titleEl || !bodyEl) return;

  const title = project.title[currentLang] || project.title.en;
  const desc = project.descriptionDetailed
    ? project.descriptionDetailed[currentLang] || project.descriptionDetailed.en
    : project.description[currentLang] || project.description.en;
  const viewCodeText = TRANSLATIONS[currentLang]['projects.viewCode'];
  const techHeading = currentLang === 'fa' ? 'فناوری‌های به‌کاررفته' : 'Technologies & Architecture';

  badgesEl.innerHTML = `
    <span class="info-badge">${project.category.toUpperCase()}</span>
    <span class="info-badge info-badge--muted">${project.language}</span>
  `;
  titleEl.textContent = title;
  bodyEl.innerHTML = `
    <p class="project-dialog__desc">${desc}</p>
    <div class="project-dialog__tech-label">${techHeading}</div>
    <div class="skill-pills">
      ${project.tech.map((t) => `<span class="skill-pill">${t}</span>`).join('')}
    </div>
    ${
      project.github
        ? `<div class="project-dialog__actions">
            <a href="${project.github}" target="_blank" rel="noopener" class="btn btn--primary btn--full">
              <span>${viewCodeText}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
            </a>
          </div>`
        : ''
    }
  `;

  if (!dialog.open) {
    dialog.showModal();
  }
}

function initProjectsInteractions() {
  const projectsSection = document.getElementById('projects');
  projectsSection?.addEventListener('click', (e) => {
    if (e.target.closest('[data-stop-card]')) return;
    const trigger = e.target.closest('[data-project-id], [data-open-modal]');
    if (trigger) {
      const id = trigger.getAttribute('data-open-modal') || trigger.getAttribute('data-project-id');
      if (id) openProjectModal(id);
    }
  });

  projectsSection?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const compactCard = e.target.closest('.compact-item[data-project-id]');
    if (compactCard && !e.target.closest('a')) {
      e.preventDefault();
      openProjectModal(compactCard.getAttribute('data-project-id'));
    }
  });

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter') || 'all';
      renderProjects();
    });
  });

  const dialog = document.getElementById('project-modal');
  const closeBtn = document.getElementById('project-modal-close');
  closeBtn?.addEventListener('click', () => dialog?.close());

  dialog?.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  // Fallback for browsers without <dialog closedby="any">
  if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }
}

/* ================= NAVIGATION & MOBILE DRAWER ================= */
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const updateActiveNav = () => {
    let current = 'hero';
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
    mobileNavLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  const menuToggle = document.getElementById('menu-toggle-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');
  const closeBtn = document.getElementById('mobile-drawer-close');

  const openDrawer = () => {
    drawer?.classList.add('open');
    drawer?.setAttribute('aria-hidden', 'false');
    menuToggle?.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    drawer?.classList.remove('open');
    drawer?.setAttribute('aria-hidden', 'true');
    menuToggle?.setAttribute('aria-expanded', 'false');
  };

  menuToggle?.addEventListener('click', () => {
    if (drawer?.classList.contains('open')) closeDrawer();
    else openDrawer();
  });
  backdrop?.addEventListener('click', closeDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  mobileNavLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* ================= SCROLL REVEAL ================= */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ================= CLIPBOARD TOAST ================= */
function showToast(message) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-msg');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function initClipboard() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (!value || !navigator.clipboard) return;
      navigator.clipboard.writeText(value).then(() => {
        showToast(currentLang === 'fa' ? 'ایمیل کپی شد!' : 'Email copied!');
      });
    });
  });
}

/* ================= BOOTSTRAP ================= */
document.addEventListener('DOMContentLoaded', () => {
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  let savedLang = CONFIG.defaultLang;
  try {
    savedLang = localStorage.getItem(CONFIG.storageLangKey) || CONFIG.defaultLang;
  } catch {
    savedLang = CONFIG.defaultLang;
  }

  initThemeToggle();
  setLanguage(savedLang);
  initLanguageToggle();
  initNavigation();
  initProjectsInteractions();
  initScrollReveal();
  initClipboard();
});
