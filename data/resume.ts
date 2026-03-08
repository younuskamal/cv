import { MultiLanguageResume } from '../types';

export const resumeData: MultiLanguageResume = {
  en: {
    name: "Younis Yasser Kamal",
    title: "Software Developer | Full-Stack",
    summary: "Professional Software Developer with strong expertise in Python and JavaScript. Specialized in Full-Stack development, creating high-performance Web, Desktop, and Mobile applications. Passionate about building scalable solutions and bridging the gap between hardware and software through innovative engineering.",
    contact: {
      email: "yonsy205@gmail.com",
      phone: "+90 552 732 4029",
      secondPhone: "+964 787 422 7668",
      location: "Samsun, Turkey",
    },
    experience: [
      {
        role: "Full-Stack Developer",
        company: "Freelance / Tech Solutions",
        location: "Remote / Hybrid",
        description: [
          "Developing end-to-end web applications using React.js and Node.js for various clients.",
          "Building cross-platform mobile applications using modern frameworks.",
          "Creating desktop automation tools and UI-driven applications using Python (PyQt/Tkinter).",
          "Implementing robust Back-End systems and RESTful APIs for data-driven platforms."
        ]
      },
      {
        role: "Software & Hardware Technician",
        company: "Technical Services",
        location: "Various Locations",
        description: [
          "Diagnosed and resolved complex software architecture issues and hardware failures.",
          "Optimized system performance for enterprise-level computing environments.",
          "Developed local database solutions for inventory management and client tracking."
        ]
      },
      {
        role: "Technical Specialist (Electrical/Electronics)",
        company: "Industrial Engineering Group",
        location: "Zakho, Iraq",
        description: [
          "Integrated software control logic with industrial hardware and pump systems.",
          "Designed and implemented automated control panels using VFDs and PLC logic.",
          "Bridged communication between mechanical systems and digital monitoring interfaces."
        ]
      }
    ],
    education: [
      {
        degree: "Associate Degree in Computer Programming",
        institution: "Samsun Vocational School, Ondokuz Mayıs University",
        location: "Samsun, Turkey",
        keyValues: [
          "Department of Computer Technologies",
          "Graduated with Honors - February 13, 2026",
          "Advanced algorithms and system design focused on efficient computation."
        ],
        certificateUrl: "/Mezuniyet belgesi .pdf",
        certificateLabel: "View Graduation Certificate"
      },
      {
        degree: "Electrical & Electronics Engineering",
        institution: "Engineering Studies",
        location: "Samsun, Turkey",
        keyValues: [
          "Currently pursuing advanced studies in Electrical and Electronics Engineering.",
          "Focusing on Hardware-Software integration and Embedded Systems."
        ]
      }
    ],
    languages: [
      { name: "Arabic", level: "Native", proficiencyPercent: 100 },
      { name: "Kurdish", level: "Native", proficiencyPercent: 100 },
      { name: "Turkish", level: "C1 Certified (Fluent)", proficiencyPercent: 100 },
      { name: "English", level: "Advanced", proficiencyPercent: 90 }
    ],
    skills: [
      "Python (Django, Flask, PyQt)",
      "JavaScript (React.js, Node.js)",
      "Mobile Dev (React Native, Flutter)",
      "Full-Stack Development",
      "Typescript / Next.js",
      "SQL / NoSQL (PostgreSQL, MongoDB)",
      "RESTful API Design",
      "Git / GitHub / CI/CD",
      "Hardware-Software Integration"
    ],
    ui: {
      sectionTitles: {
        experience: "Work Experience",
        education: "Education",
        languages: "Languages",
        skills: "Technical Skills",
        contact: "Contact",
        about: "Profile Summary"
      },
      labels: {
        roleLabel: "Current Pursuits"
      }
    }
  },
  tr: {
    name: "Younis Yasser Kamal",
    title: "Yazılım Geliştirici | Full-Stack",
    summary: "Python ve JavaScript dillerinde güçlü deneyime sahip profesyonel Yazılım Geliştirici. Web, Masaüstü ve Mobil (Full-Stack) uygulama geliştirmede uzmanlaşmıştır. Ölçeklenebilir çözümler üretme ve yenilikçi mühendislik yoluyla donanım ile yazılım arasındaki boşluğu doldurma konusunda tutkuludur.",
    contact: {
      email: "yonsy205@gmail.com",
      phone: "+90 552 732 4029",
      secondPhone: "+964 787 422 7668",
      location: "Samsun, Türkiye",
    },
    experience: [
      {
        role: "Full-Stack Geliştirici",
        company: "Freelance / Teknoloji Çözümleri",
        location: "Uzaktan / Hibrit",
        description: [
          "Çeşitli müşteriler için React.js ve Node.js kullanarak uçtan uca web uygulamaları geliştirme.",
          "Modern frameworkler kullanarak platformlar arası mobil uygulamalar inşa etme.",
          "Python (PyQt/Tkinter) kullanarak masaüstü otomasyon araçları ve arayüz odaklı uygulamalar oluşturma.",
          "Veri odaklı platformlar için sağlam Back-End sistemleri ve RESTful API'ler uygulama."
        ]
      },
      {
        role: "Yazılım & Donanım Teknisyeni",
        company: "Teknik Servisler",
        location: "Çeşitli Lokasyonlar",
        description: [
          "Karmaşık yazılım mimarisi sorunlarını ve donanım arızalarını teşhis etme ve çözme.",
          "Kurumsal düzeydeki bilişim ortamları için sistem performansını optimize etme.",
          "Envanter yönetimi ve müşteri takibi için yerel veri tabanı çözümleri geliştirme."
        ]
      },
      {
        role: "Teknik Uzman (Elektrik/Elektronik)",
        company: "Endüstriyel Mühendislik Grubu",
        location: "Zakho, Irak",
        description: [
          "Yazılım kontrol mantığını endüstriyel donanım ve pompa sistemleriyle entegre etme.",
          "VFD'ler ve PLC mantığı kullanarak otomatik kontrol panelleri tasarlama ve uygulama.",
          "Mekanik sistemler ile dijital izleme arayüzleri arasındaki iletişimi sağlama."
        ]
      }
    ],
    education: [
      {
        degree: "Bilgisayar Programcılığı Ön Lisans Mezunu",
        institution: "Samsun Meslek Yüksekokulu, Ondokuz Mayıs Üniversitesi",
        location: "Samsun, Türkiye",
        keyValues: [
          "Bilgisayar Teknolojileri Bölümü",
          "Onur Derecesiyle Mezuniyet - 13 Şubat 2026",
          "Verimli hesaplamaya odaklanmış ileri düzey algoritmalar ve sistem tasarımı."
        ],
        certificateUrl: "/Mezuniyet belgesi .pdf",
        certificateLabel: "Mezuniyet Belgesini Görüntüle"
      },
      {
        degree: "Elektrik-Elektronik Mühendisliği",
        institution: "Mühendislik Fakültesi",
        location: "Samsun, Türkiye",
        keyValues: [
          "Elektrik-Elektronik Mühendisliği alanında ileri düzey eğitimine devam etmektedir.",
          "Donanım-Yazılım entegrasyonu ve Gömülü Sistemler (Embedded Systems) üzerine odaklanmaktadır."
        ]
      }
    ],
    languages: [
      { name: "Arapça", level: "Anadil", proficiencyPercent: 100 },
      { name: "Kürtçe", level: "Anadil", proficiencyPercent: 100 },
      { name: "Türkçe", level: "C1 Sertifikalı (Akıcı)", proficiencyPercent: 100 },
      { name: "İngilizce", level: "İleri Seviye", proficiencyPercent: 90 }
    ],
    skills: [
      "Python (Django, Flask, PyQt)",
      "JavaScript (React.js, Node.js)",
      "Mobil Geliştirme (React Native, Flutter)",
      "Full-Stack Geliştirme",
      "Typescript / Next.js",
      "SQL / NoSQL (PostgreSQL, MongoDB)",
      "RESTful API Tasarımı",
      "Git / GitHub / CI/CD",
      "Donanım-Yazılım Entegrasyonu"
    ],
    ui: {
      sectionTitles: {
        experience: "İş Deneyimi",
        education: "Eğitim",
        languages: "Diller",
        skills: "Teknik Beceriler",
        contact: "İletişim",
        about: "Profil Özeti"
      },
      labels: {
        roleLabel: "Güncel Çalışmalar"
      }
    }
  },
  ar: {
    name: "يونس ياسر كمال",
    title: "مطور برمجيات | Full-Stack",
    summary: "مطور برمجيات محترف بخبرة قوية في لغتي Python و JavaScript. متخصص في تطوير التطبيقات المتكاملة (Full-Stack) للويب، سطح المكتب، والهواتف المحمولة. شغوف ببناء حلول برمجية قابلة للتوسع والربط بين الأجهزة والبرامج من خلال الهندسة المبتكرة.",
    contact: {
      email: "yonsy205@gmail.com",
      phone: "+90 552 732 4029",
      secondPhone: "+964 787 422 7668",
      location: "سامسون، تركيا",
    },
    experience: [
      {
        role: "مطور Full-Stack",
        company: "عمل حر / حلول تقنية",
        location: "عن بعد / نظام هجين",
        description: [
          "تطوير تطبيقات ويب متكاملة باستخدام React.js و Node.js لمجموعة متنوعة من العملاء.",
          "بناء تطبيقات هواتف محمولة متعددة المنصات باستخدام أحدث أطر العمل التقنية.",
          "إنشاء أدوات أتمتة لسطح المكتب وتطبيقات واجهة مستخدم باستخدام Python (PyQt/Tkinter).",
          "تنفيذ أنظمة خلفية (Back-End) قوية وواجهات برمجة تطبيقات (RESTful APIs) للمنصات المعتمدة على البيانات."
        ]
      },
      {
        role: "فني برمجيات وأجهزة حاسوب",
        company: "خدمات تقنية",
        location: "مواقع متعددة",
        description: [
          "تشخيص وحل مشكلات هندسة البرمجيات المعقدة وأعطال أجهزة الحاسوب.",
          "تحسين أداء الأنظمة لبيئات الحوسبة على مستوى الشركات والمؤسسات.",
          "تطوير حلول قواعد بيانات محلية لإدارة المخزون وتتبع العملاء."
        ]
      },
      {
        role: "اختصاصي تقني (كهرباء وإلكترون)",
        company: "مجموعة الهندسة الصناعية",
        location: "زاخو، العراق",
        description: [
          "دمج منطق التحكم البرمجي مع الأجهزة الصناعية وأنظمة المضخات.",
          "تصميم وتنفيذ لوحات تحكم مؤتمتة باستخدام محولات التردد (VFDs) ومنطق PLC.",
          "الربط التقني بين الأنظمة الميكانيكية وواجهات المراقبة الرقمية."
        ]
      }
    ],
    education: [
      {
        degree: "درجة الدبلوم في برمجة الكمبيوتر",
        institution: "المدرسة المهنية في سامسون، جامعة أوندوكوز مايس",
        location: "سامسون، تركيا",
        keyValues: [
          "قسم تقنيات الكمبيوتر",
          "تخرجت بتفوق - 13 فبراير 2026",
          "دراسات متقدمة في الخوارزميات وتصميم الأنظمة."
        ],
        certificateUrl: "/Mezuniyet belgesi .pdf",
        certificateLabel: "عرض شهادة التخرج"
      },
      {
        degree: "هندسة الكهرباء والإلكترون",
        institution: "كلية الهندسة",
        location: "سامسون، تركيا",
        keyValues: [
          "أدرس حالياً في تخصص هندسة الكهرباء والإلكترون.",
          "التركيز على دمج الأجهزة والبرمجيات والأنظمة المدمجة (Embedded Systems)."
        ]
      }
    ],
    languages: [
      { name: "العربية", level: "اللغة الأم", proficiencyPercent: 100 },
      { name: "الكردية", level: "اللغة الأم", proficiencyPercent: 100 },
      { name: "التركية", level: "C1 (بطلاقة)", proficiencyPercent: 100 },
      { name: "الإنجليزية", level: "متقدم", proficiencyPercent: 90 }
    ],
    skills: [
      "Python (Django, Flask, PyQt)",
      "JavaScript (React.js, Node.js)",
      "تطوير الهواتف (React Native, Flutter)",
      "تطوير Full-Stack",
      "Typescript / Next.js",
      "SQL / NoSQL (PostgreSQL, MongoDB)",
      "تصميم RESTful API",
      "Git / GitHub / CI/CD",
      "دمج البرمجيات مع الأجهزة"
    ],
    ui: {
      sectionTitles: {
        experience: "الخبرة العملية",
        education: "التعليم",
        languages: "اللغات",
        skills: "المهارات التقنية",
        contact: "اتصل بي",
        about: "الملخص المهني"
      },
      labels: {
        roleLabel: "الاهتمامات الحالية"
      }
    }
  },
  ku: {
    name: "یونس یاسر کەمال",
    title: "گەشەپێدەری سۆفتوێر | Full-Stack",
    summary: "گەشەپێدەری سۆفتوێری پیشەگەر بە شارەزاییەکی بەهێز لە Python و JavaScript. تایبەتمەند لە گەشەپێدانی Full-Stack، دروستکردنی بەرنامەی وێب، دێسکتۆپ و مۆبایل. خولیا بۆ دروستکردنی چارەسەری فراوانخوازی و پڕکردنەوەی بۆشایی نێوان هاردوێر و سۆفتوێر لەڕێگەی ئەندازیاری نوێگەرانە.",
    contact: {
      email: "yonsy205@gmail.com",
      phone: "+90 552 732 4029",
      secondPhone: "+964 787 422 7668",
      location: "سامسون، تورکیا",
    },
    experience: [
      {
        role: "گەشەپێدەری Full-Stack",
        company: "کارکردنی سەربەخۆ / چارەسەری تەکنیکی",
        location: "دوور / تێکەڵ",
        description: [
          "گەشەپێدانی بەرنامەی وێب بە بەکارهێنانی React.js و Node.js بۆ کڕیارە جیاوازەکان.",
          "دروستکردنی بەرنامەی مۆبایل بۆ پلاتفۆرمە جیاوازەکان بە بەکارهێنانی فرەیمۆرکە نوێیەکان.",
          "دروستکردنی ئامرازی ئۆتۆماسیۆنی دێسکتۆپ و بەرنامەی UI بە بەکارهێنانی Python (PyQt/Tkinter).",
          "جێبەجێکردنی سیستەمی Back-End ی بەهێز و RESTful APIs بۆ پلاتفۆرمە داتاکان."
        ]
      },
      {
        role: "تەکنیکاری سۆفتوێر و هاردوێر",
        company: "خزمەتگوزارییە تەکنیکییەکان",
        location: "شوێنە جیاوازەکان",
        description: [
          "دەستنیشانکردن و چارەسەرکردنی کێشە ئاڵۆزەکانی تەلارسازی سۆفتوێر و تێکچوونی هاردوێر.",
          "باشترکردنی ئەدای سیستەم بۆ ژینگە ڕینگەکانی کۆمپیوتەری ئاستی دامەزراوەکان.",
          "گەشەپێدانی چارەسەری داتابەیسی ناوخۆیی بۆ بەڕێوەبردنی کۆگا و شوێنکەوتنی کڕیاران."
        ]
      },
      {
        role: "پسپۆڕی تەکنیکی (کارەبا/ئەلکترۆن)",
        company: "گرووپی ئەندازیاری پیشەسازی",
        location: "زاخۆ، عێراق",
        description: [
          "تێکەڵکردنی لۆژیکی کۆنترۆڵی سۆفتوێر لەگەڵ هاردوێری پیشەسازی و سیستەمی پەمپ.",
          "دیزاین و جێبەجێکردنی بۆردی کۆنترۆڵی ئۆتۆماتیکی بە بەکارهێنانی VFDs و PLC logic.",
          "بەستنەوەی پەیوەندی نێوان سیستەمە میکانیکییەکان و ڕووکارە دیجیتاڵییەکانی چاودێری."
        ]
      }
    ],
    education: [
      {
        degree: "بڕوانامەی دبلۆم لە بەرنامەسازی کۆمپیوتەر",
        institution: "قوتابخانەی پیشەیی لە سامسون، زانکۆی ئۆندۆکوز مایس",
        location: "سامسون، تورکیا",
        keyValues: [
          "بەشی تەکنەلۆژیای کۆمپیوتەر",
          "دەرچوونی بە پلەی نایاب - ١٣ی شوباتی ٢٠٢٦",
          "ئەلگۆریتمە پێشکەوتووەکان و دیزاینی سیستەم بە گرنگیدان بە حیساباتی کارا."
        ],
        certificateUrl: "/Mezuniyet belgesi .pdf",
        certificateLabel: "بینینی بڕوانامەی دەرچوون"
      },
      {
        degree: "ئەندازیاری کارەبا و ئەلکترۆن",
        institution: "خوێندنی ئەندازیاری",
        location: "سامسون، تورکیا",
        keyValues: [
          "ئێستا لە قۆناغی خوێندنی ئەندازیاری کارەبا و ئەلکترۆندایە.",
          "گرنگیدان بە تێکەڵکردنی هاردوێر-سۆفتوێر و سیستەمە چێنراوەکان (Embedded Systems)."
        ]
      }
    ],
    languages: [
      { name: "عەرەبی", level: "زمانی دایک", proficiencyPercent: 100 },
      { name: "کوردی", level: "زمانی دایک", proficiencyPercent: 100 },
      { name: "تورکی", level: "بڕوانامەی C1 (پاراو)", proficiencyPercent: 100 },
      { name: "ئینگلیزی", level: "پێشکەوتوو", proficiencyPercent: 90 }
    ],
    skills: [
      "Python (Django, Flask, PyQt)",
      "JavaScript (React.js, Node.js)",
      "پەرەپێدانی مۆبایل (React Native, Flutter)",
      "گەشەپێدانی Full-Stack",
      "Typescript / Next.js",
      "SQL / NoSQL (PostgreSQL, MongoDB)",
      "دیزاینی RESTful API",
      "Git / GitHub / CI/CD",
      "تێکەڵکردنی هاردوێر و سۆفتوێر"
    ],
    ui: {
      sectionTitles: {
        experience: "ئەزموونی کار",
        education: "خوێندن",
        languages: "زمانەکان",
        skills: "شارەزاییە تەکنیکییەکان",
        contact: "پەیوەندی",
        about: "کورتەی پڕۆفایل"
      },
      labels: {
        roleLabel: "هەوڵە جۆراوجۆرەکان"
      }
    }
  }
};