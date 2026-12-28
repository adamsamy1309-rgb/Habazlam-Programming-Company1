/* ==========================================================================
   HABAZLAM — learn-data.js
   قسم تعلّم البرمجة: التخصصات والمسارات والمصادر بالعربي والإنجليزي.
   Learning hub data (specialization -> track -> resources), bilingual.
   كل مصدر: u = اللينك، lang = لغة المصدر، ar/en = الاسم والوصف.
   عناوين المصادر الحقيقية محفوظة زي ما هي (أسماء المواقع والأدوات).
   ========================================================================== */
window.HZ_LEARN = [
  {
    id: "web", icon: "code",
    ar: {
      title: "تصميم المواقع", sub: "Web Development",
      desc: "ابدأ من هنا لو عايز تعمل مواقع. HTML بتبني الهيكل، CSS بتظبط الشكل، وJavaScript بتخلي الصفحة تتفاعل مع المستخدم."
    },
    en: {
      title: "Web Development", sub: "",
      desc: "Start here if you want to build websites. HTML builds the structure, CSS shapes how it looks, and JavaScript makes the page respond to the user."
    },
    tracks: [
      {
        id: "html", badge: "<>",
        ar: {
          title: "HTML", sub: "HyperText Markup Language",
          desc: "أول لغة تتعلمها في الويب. هي اللي بتبني هيكل الصفحة: العناوين، الفقرات، الصور، اللينكات، والفورمز، ومن غيرها مفيش صفحة أصلًا.",
          learn: [
            "إزاي تبني صفحة كاملة من الصفر بعناصر HTML",
            "العناصر الدلالية (header, nav, main, section, footer)",
            "اللينكات والصور والقوائم والجداول",
            "الفورمز ومدخلات المستخدم (inputs)",
            "إمكانية الوصول (a11y) وقواعد أساسية للـ SEO"
          ]
        },
        en: {
          title: "HTML", sub: "HyperText Markup Language",
          desc: "The first language you learn for the web. It builds the structure of the page: headings, paragraphs, images, links and forms. Without it there is no page at all.",
          learn: [
            "How to build a complete page from scratch with HTML elements",
            "Semantic elements (header, nav, main, section, footer)",
            "Links, images, lists and tables",
            "Forms and user inputs",
            "Accessibility (a11y) and basic SEO rules"
          ]
        },
        res: [
          { u: "https://developer.mozilla.org/en-US/docs/Web/HTML", lang: "EN",
            ar: { n: "MDN · HTML", d: "المرجع الرسمي الكامل لكل عنصر HTML بشرح وأمثلة." },
            en: { n: "MDN · HTML", d: "The complete official reference for every HTML element, with explanations and examples." } },
          { u: "https://developer.mozilla.org/en-US/docs/Learn_web_development", lang: "EN",
            ar: { n: "MDN · تعلّم تطوير الويب", d: "مسار تعليمي منظم للمبتدئين من الصفر." },
            en: { n: "MDN · Learn web development", d: "A structured learning path for beginners starting from zero." } },
          { u: "https://web.dev/learn/html", lang: "EN",
            ar: { n: "web.dev · تعلّم HTML", d: "كورس مجاني من جوجل بأسلوب بسيط ومختصر." },
            en: { n: "web.dev · Learn HTML", d: "A free course from Google in a simple, compact style." } },
          { u: "https://www.w3schools.com/html/", lang: "EN",
            ar: { n: "W3Schools · HTML", d: "شرح وأمثلة وتجربة كود مباشرة في المتصفح." },
            en: { n: "W3Schools · HTML", d: "Explanations, examples and live code you can try in the browser." } },
          { u: "https://www.freecodecamp.org/learn/responsive-web-design-v9", lang: "EN",
            ar: { n: "freeCodeCamp · Responsive Web Design", d: "شهادة مجانية بمشاريع عملية تمشي بيها خطوة بخطوة." },
            en: { n: "freeCodeCamp · Responsive Web Design", d: "A free certification with hands-on projects you build step by step." } }
        ]
      },
      {
        id: "css", badge: "#",
        ar: {
          title: "CSS", sub: "Cascading Style Sheets",
          desc: "CSS هي اللي بتدي الموقع شكله: الألوان، الخطوط، المسافات، والتوزيع الصح على الموبايل والكمبيوتر.",
          learn: [
            "المحدّدات (selectors) والخصائص الأساسية",
            "نظام الصناديق (box model) والمسافات",
            "Flexbox وGrid لتوزيع العناصر",
            "التصميم المتجاوب والـ Media Queries",
            "الحركات والانتقالات (transitions & animations)"
          ]
        },
        en: {
          title: "CSS", sub: "Cascading Style Sheets",
          desc: "CSS gives the site its look: colours, type, spacing, and the right layout on phones and desktops.",
          learn: [
            "Selectors and core properties",
            "The box model and spacing",
            "Flexbox and Grid for laying out elements",
            "Responsive design and media queries",
            "Transitions and animations"
          ]
        },
        res: [
          { u: "https://developer.mozilla.org/en-US/docs/Web/CSS", lang: "EN",
            ar: { n: "MDN · CSS", d: "المرجع الرسمي لكل خصائص CSS." },
            en: { n: "MDN · CSS", d: "The official reference for every CSS property." } },
          { u: "https://web.dev/learn/css", lang: "EN",
            ar: { n: "web.dev · تعلّم CSS", d: "كورس من جوجل يبدأ من الأساسيات لحد التصميم المتجاوب." },
            en: { n: "web.dev · Learn CSS", d: "A Google course from the basics through to responsive design." } },
          { u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics", lang: "EN",
            ar: { n: "MDN · أساسيات التنسيق", d: "درس عملي عن الألوان والخطوط والصناديق." },
            en: { n: "MDN · Styling basics", d: "A hands-on lesson on colour, type and boxes." } },
          { u: "https://www.w3schools.com/css/", lang: "EN",
            ar: { n: "W3Schools · CSS", d: "أمثلة سريعة وتجربة مباشرة لكل خاصية." },
            en: { n: "W3Schools · CSS", d: "Quick examples and a live playground for every property." } },
          { u: "https://css-tricks.com/", lang: "EN",
            ar: { n: "CSS-Tricks", d: "مقالات وحلول عملية لأشهر مشاكل التنسيق." },
            en: { n: "CSS-Tricks", d: "Articles and practical fixes for the most common styling problems." } }
        ]
      },
      {
        id: "js", badge: "JS",
        ar: {
          title: "JavaScript", sub: "JavaScript",
          desc: "JavaScript هي اللي بتخلي الموقع حي: أزرار تشتغل، بيانات تتحرك، وتفاعل من غير ما الصفحة تعمل ريفريش.",
          learn: [
            "المتغيرات والدوال والشروط واللوبات",
            "التعامل مع الـ DOM وتغيير محتوى الصفحة",
            "الأحداث (events) والتفاعل مع المستخدم",
            "المصفوفات والكائنات والتعامل مع JSON",
            "الـ async وfetch وسحب بيانات من API"
          ]
        },
        en: {
          title: "JavaScript", sub: "",
          desc: "JavaScript is what makes a site feel alive: buttons that work, data that moves, and interaction without a page refresh.",
          learn: [
            "Variables, functions, conditions and loops",
            "Working with the DOM and changing page content",
            "Events and interaction with the user",
            "Arrays, objects and working with JSON",
            "async, fetch and pulling data from an API"
          ]
        },
        res: [
          { u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", lang: "EN",
            ar: { n: "MDN · دليل JavaScript", d: "المرجع الرسمي للغة بالتفصيل." },
            en: { n: "MDN · JavaScript guide", d: "The official, detailed reference for the language." } },
          { u: "https://javascript.info/", lang: "EN",
            ar: { n: "javascript.info", d: "أفضل شرح متدرّج للغة من الأساسيات للاحتراف." },
            en: { n: "javascript.info", d: "The best step-by-step explanation of the language, from basics to advanced." } },
          { u: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", lang: "EN",
            ar: { n: "freeCodeCamp · JavaScript", d: "تمارين ومشاريع عملية على اللغة." },
            en: { n: "freeCodeCamp · JavaScript", d: "Exercises and hands-on projects on the language." } },
          { u: "https://eloquentjavascript.net/", lang: "EN",
            ar: { n: "Eloquent JavaScript", d: "كتاب مجاني كامل لتعلم اللغة باحتراف." },
            en: { n: "Eloquent JavaScript", d: "A complete free book for learning the language properly." } },
          { u: "https://www.w3schools.com/js/", lang: "EN",
            ar: { n: "W3Schools · JavaScript", d: "شرح سريع وأمثلة قابلة للتجربة." },
            en: { n: "W3Schools · JavaScript", d: "Quick explanations and examples you can try." } }
        ]
      }
    ]
  },
  {
    id: "design", icon: "palette",
    ar: {
      title: "الجرافيك ديزاين", sub: "Graphic Design",
      desc: "لو بتحب الشكل واللون، ابدأ من أساسيات التصميم وبعدين اختار أداة واحدة تتقنها بدل ما تجرب كل حاجة."
    },
    en: {
      title: "Graphic Design", sub: "",
      desc: "If you love shape and colour, start with design fundamentals, then pick one tool and master it instead of trying everything."
    },
    tracks: [
      {
        id: "basics", badge: "Aa",
        ar: {
          title: "أساسيات التصميم", sub: "Design Basics",
          desc: "قبل أي برنامج: لازم تفهم التوازن والتباين والمسافات والألوان. دي الأساس اللي بيخلي شغلك يبان احترافي مش عشوائي.",
          learn: [
            "مبادئ التصميم: التوازن، التباين، التكرار، التسلسل",
            "نظرية الألوان واختيار بالِت (palette) مناسب",
            "الخطوط (typography) واختيار الخط المناسب لكل تصميم",
            "المسافات البيضاء (white space) والـ grid",
            "بناء هوية بصرية بسيطة: لوجو، ألوان، خط"
          ]
        },
        en: {
          title: "Design Basics", sub: "",
          desc: "Before any app: you need to understand balance, contrast, spacing and colour. That is the foundation that makes your work look professional instead of random.",
          learn: [
            "Design principles: balance, contrast, repetition, hierarchy",
            "Colour theory and choosing a fitting palette",
            "Typography and picking the right typeface for each design",
            "White space and the grid",
            "Building a simple visual identity: logo, colours, type"
          ]
        },
        res: [
          { u: "https://www.figma.com/resource-library/", lang: "EN",
            ar: { n: "Figma · مكتبة المصادر", d: "مقالات وأدلة عن أساسيات التصميم والواجهات." },
            en: { n: "Figma · Resource library", d: "Articles and guides on design and interface fundamentals." } },
          { u: "https://www.figma.com/best-practices/", lang: "EN",
            ar: { n: "Figma · أفضل الممارسات", d: "قواعد عملية لتصميم نضيف وسهل الاستخدام." },
            en: { n: "Figma · Best practices", d: "Practical rules for clean, easy-to-use design." } },
          { u: "https://www.canva.com/design-school/", lang: "EN",
            ar: { n: "Canva Design School", d: "دروس قصيرة عن التصميم والألوان والخطوط." },
            en: { n: "Canva Design School", d: "Short lessons on design, colour and type." } },
          { u: "https://m3.material.io/", lang: "EN",
            ar: { n: "Material Design 3", d: "مرجع جوجل للتصميم: ألوان، مسافات، مكوّنات." },
            en: { n: "Material Design 3", d: "Google's design reference: colour, spacing, components." } }
        ]
      },
      {
        id: "photoshop", badge: "Ps",
        ar: {
          title: "فوتوشوب", sub: "Adobe Photoshop",
          desc: "أقوى برنامج لتعديل الصور وتصميم البوسترات. بتبدأ بالأدوات الأساسية وبعدها الـ Layers والأقنعة.",
          learn: [
            "واجهة البرنامج والـ Layers",
            "قص ودمج الصور بشكل نضيف",
            "تصحيح الألوان والإضاءة",
            "الكتابة والنصوص فوق التصميم",
            "تصدير التصميم للنشر أو الطباعة"
          ]
        },
        en: {
          title: "Photoshop", sub: "Adobe Photoshop",
          desc: "The strongest tool for editing photos and designing posters. You start with the basic tools, then layers and masks.",
          learn: [
            "The app interface and layers",
            "Cutting and compositing images cleanly",
            "Colour and light correction",
            "Type and text over a design",
            "Exporting a design for web or print"
          ]
        },
        res: [
          { u: "https://www.adobe.com/learn/photoshop", lang: "EN",
            ar: { n: "Adobe Learn · Photoshop", d: "الدروس الرسمية من Adobe مرتبة بالمستوى." },
            en: { n: "Adobe Learn · Photoshop", d: "Official Adobe lessons, sorted by level." } },
          { u: "https://www.adobe.com/learn/photoshop/web/photoshop-for-beginners", lang: "EN",
            ar: { n: "Photoshop للمبتدئين", d: "أهم الأدوات اللي محتاجها في البداية." },
            en: { n: "Photoshop for beginners", d: "The essential tools you need at the start." } },
          { u: "https://www.adobe.com/learn/photoshop/web/ps-basics-fundamentals", lang: "EN",
            ar: { n: "أساسيات مساحة العمل", d: "شرح واجهة البرنامج من الأول." },
            en: { n: "Workspace basics", d: "A walkthrough of the app interface from the beginning." } },
          { u: "https://www.youtube.com/@Photoshop", lang: "EN",
            ar: { n: "قناة Adobe Photoshop", d: "دروس فيديو قصيرة وعملية." },
            en: { n: "Adobe Photoshop channel", d: "Short, practical video lessons." } }
        ]
      },
      {
        id: "canva", badge: "Cv",
        ar: {
          title: "كانفا", sub: "Canva",
          desc: "أسهل وأسرع طريقة تعمل بيها بوسترات وتصميم سوشيال ميديا من غير خبرة، ومناسبة جدًا كبداية.",
          learn: [
            "عمل بوست وتصميم سوشيال ميديا",
            "استخدام القوالب وتعديلها صح مش نسخ ولزق",
            "تطبيق الهوية البصرية (ألوان وخطوط) في كانفا",
            "تصميم بريزنتيشن وستوري",
            "تصدير بجودة مناسبة لكل منصة"
          ]
        },
        en: {
          title: "Canva", sub: "",
          desc: "The easiest, fastest way to make posters and social media designs with no experience, and a very good place to start.",
          learn: [
            "Making a social media post and design",
            "Using templates and editing them properly, not just copy and paste",
            "Applying a visual identity (colours and type) in Canva",
            "Designing a presentation and a story",
            "Exporting at the right quality for each platform"
          ]
        },
        res: [
          { u: "https://www.canva.com/design-school/", lang: "EN",
            ar: { n: "Canva Design School", d: "مدرسة كانفا: دروس مرتبة للمبتدئين." },
            en: { n: "Canva Design School", d: "Canva's school: lessons arranged for beginners." } },
          { u: "https://www.canva.com/design-school/courses/", lang: "EN",
            ar: { n: "كورسات كانفا", d: "كورسات مجانية كاملة خطوة بخطوة." },
            en: { n: "Canva courses", d: "Complete free courses, step by step." } },
          { u: "https://www.canva.com/design-school/courses/canva-essentials", lang: "EN",
            ar: { n: "Canva Essentials", d: "كورس البداية الرسمي لأساسيات كانفا." },
            en: { n: "Canva Essentials", d: "The official starter course on Canva basics." } },
          { u: "https://www.youtube.com/@Canva", lang: "EN",
            ar: { n: "قناة Canva", d: "أفكار وتصاميم جاهزة تتعلم منها بسرعة." },
            en: { n: "Canva channel", d: "Ideas and ready-made designs you can learn from quickly." } }
        ]
      }
    ]
  },
  {
    id: "apps", icon: "phone",
    ar: {
      title: "تطوير التطبيقات", sub: "App Development",
      desc: "لو نفسك تعمل تطبيق موبايل، عندك أكتر من طريق. اختار واحد وكمّل فيه لآخره بدل ما تبدأ في كل حاجة."
    },
    en: {
      title: "App Development", sub: "",
      desc: "If you want to build a mobile app, you have more than one route. Pick one and take it to the end instead of starting everything at once."
    },
    tracks: [
      {
        id: "flutter", badge: "Fl",
        ar: {
          title: "فلاتر", sub: "Flutter · Dart",
          desc: "فلاتر من جوجل: بتكتب كود واحد يشتغل على أندرويد وiOS بنفس الشكل والأداء، ومناسبة جدًا كأول تجربة تطبيقات.",
          learn: [
            "لغة Dart وأساسياتها",
            "الـ Widgets وبناء الواجهات",
            "التنقل بين الشاشات (navigation)",
            "إدارة الحالة (state) والبيانات",
            "تشغيل التطبيق على جهاز أو محاكي"
          ]
        },
        en: {
          title: "Flutter", sub: "Flutter · Dart",
          desc: "Google's Flutter: you write one codebase that runs on Android and iOS with the same look and performance. A very good first try at apps.",
          learn: [
            "The Dart language and its basics",
            "Widgets and building interfaces",
            "Navigation between screens",
            "State management and data",
            "Running the app on a device or emulator"
          ]
        },
        res: [
          { u: "https://docs.flutter.dev/", lang: "EN",
            ar: { n: "Flutter · التوثيق الرسمي", d: "ابدأ من هنا: تثبيت وشرح وأمثلة." },
            en: { n: "Flutter · Official docs", d: "Start here: install, explanations and examples." } },
          { u: "https://docs.flutter.dev/learn/pathway", lang: "EN",
            ar: { n: "Flutter · مسار التعلّم", d: "خطة رسمية مرتبة من الصفر للاحتراف." },
            en: { n: "Flutter · Learning pathway", d: "An official plan from zero to advanced." } },
          { u: "https://docs.flutter.dev/ui", lang: "EN",
            ar: { n: "Flutter · بناء الواجهات", d: "شرح الواجهات والـ Widgets بالتفصيل." },
            en: { n: "Flutter · Building UIs", d: "A detailed explanation of interfaces and widgets." } },
          { u: "https://dart.dev/language", lang: "EN",
            ar: { n: "جولة لغة Dart", d: "كل أساسيات اللغة في صفحة واحدة." },
            en: { n: "Dart language tour", d: "Every language basic on a single page." } }
        ]
      },
      {
        id: "rn", badge: "RN",
        ar: {
          title: "رياكت نيتف", sub: "React Native",
          desc: "لو عارف JavaScript أو React، ده أسرع طريق تعمل تطبيق موبايل بنفس اللي انت متعلمه.",
          learn: [
            "أساسيات React والـ Components",
            "الـ Props والـ State",
            "مكونات الموبايل: View وText وFlatList",
            "الـ Hooks: useState وuseEffect",
            "تجهيز بيئة التطوير وتشغيل التطبيق"
          ]
        },
        en: {
          title: "React Native", sub: "",
          desc: "If you already know JavaScript or React, this is the fastest way to build a mobile app with what you already know.",
          learn: [
            "React basics and components",
            "Props and state",
            "Mobile components: View, Text, FlatList",
            "Hooks: useState and useEffect",
            "Setting up the dev environment and running the app"
          ]
        },
        res: [
          { u: "https://reactnative.dev/docs/getting-started", lang: "EN",
            ar: { n: "React Native · البدء", d: "التوثيق الرسمي: إيه هو وإزاي تبدأ." },
            en: { n: "React Native · Getting started", d: "Official docs: what it is and how to start." } },
          { u: "https://reactnative.dev/docs/environment-setup", lang: "EN",
            ar: { n: "تجهيز بيئة العمل", d: "خطوات تثبيت كل الأدوات اللازمة." },
            en: { n: "Environment setup", d: "Steps to install every tool you need." } },
          { u: "https://react.dev/learn", lang: "EN",
            ar: { n: "React · تعلّم", d: "أساسيات React اللي هتحتاجها قبل التطبيقات." },
            en: { n: "React · Learn", d: "The React basics you need before building apps." } }
        ]
      },
      {
        id: "android", badge: "Kt",
        ar: {
          title: "أندرويد (Kotlin)", sub: "Android · Kotlin",
          desc: "الطريق الرسمي من جوجل لو عايز تطبيقات أندرويد أصلية بأداء عالي وتحكم كامل.",
          learn: [
            "أساسيات لغة Kotlin",
            "واجهات بـ Jetpack Compose",
            "التنقل بين الشاشات",
            "تخزين البيانات المحلية",
            "بناء مشروع كامل من الأول للآخر"
          ]
        },
        en: {
          title: "Android (Kotlin)", sub: "",
          desc: "Google's official route if you want native Android apps with high performance and full control.",
          learn: [
            "Kotlin language basics",
            "Interfaces with Jetpack Compose",
            "Navigation between screens",
            "Storing data locally",
            "Building a complete project end to end"
          ]
        },
        res: [
          { u: "https://developer.android.com/courses/android-basics-compose/course", lang: "EN",
            ar: { n: "Android Basics with Compose", d: "كورس جوجل الرسمي للمبتدئين بمشاريع." },
            en: { n: "Android Basics with Compose", d: "Google's official beginner course, with projects." } },
          { u: "https://developer.android.com/courses", lang: "EN",
            ar: { n: "كورسات أندرويد", d: "كل مسارات التعلّم الرسمية في مكان واحد." },
            en: { n: "Android courses", d: "Every official learning path in one place." } },
          { u: "https://kotlinlang.org/docs/getting-started.html", lang: "EN",
            ar: { n: "ابدأ مع Kotlin", d: "تثبيت اللغة وأول برنامج بيها." },
            en: { n: "Get started with Kotlin", d: "Installing the language and writing your first program." } }
        ]
      }
    ]
  },
  {
    id: "python", icon: "brain",
    ar: {
      title: "بايثون والذكاء الاصطناعي", sub: "Python · AI & Data",
      desc: "بايثون هي اللغة الأشهر في تحليل البيانات والذكاء الاصطناعي، وسهلة جدًا كأول لغة برمجة."
    },
    en: {
      title: "Python · AI & Data", sub: "",
      desc: "Python is the most popular language for data analysis and AI, and a very easy first programming language."
    },
    tracks: [
      {
        id: "py", badge: "Py",
        ar: {
          title: "بايثون", sub: "Python",
          desc: "لغة سهلة وقوية، وبتفتح لك باب تحليل البيانات والذكاء الاصطناعي والأتمتة، وبتتكتب في سطور قليلة.",
          learn: [
            "المتغيرات وأنواع البيانات",
            "الشروط واللوبات والدوال",
            "القوائم والقواميس (lists & dicts)",
            "الملفات والأخطاء (files & exceptions)",
            "المكتبات وتثبيتها بـ pip"
          ]
        },
        en: {
          title: "Python", sub: "",
          desc: "An easy, powerful language that opens the door to data analysis, AI and automation, and it's written in just a few lines.",
          learn: [
            "Variables and data types",
            "Conditions, loops and functions",
            "Lists and dictionaries",
            "Files and exceptions",
            "Libraries and installing them with pip"
          ]
        },
        res: [
          { u: "https://docs.python.org/3/tutorial/", lang: "EN",
            ar: { n: "Python · الدليل الرسمي", d: "الشرح الرسمي للغة من الأول." },
            en: { n: "Python · Official tutorial", d: "The official explanation of the language from the start." } },
          { u: "https://www.python.org/about/gettingstarted/", lang: "EN",
            ar: { n: "Python للمبتدئين", d: "صفحة البداية الرسمية وروابط التعلّم." },
            en: { n: "Python for beginners", d: "The official starting page and learning links." } },
          { u: "https://www.freecodecamp.org/learn/scientific-computing-with-python", lang: "EN",
            ar: { n: "freeCodeCamp · Python", d: "كورس كامل بمشاريع عملية." },
            en: { n: "freeCodeCamp · Python", d: "A complete course with hands-on projects." } },
          { u: "https://www.w3schools.com/python/", lang: "EN",
            ar: { n: "W3Schools · Python", d: "أمثلة قصيرة وتجربة كود مباشرة." },
            en: { n: "W3Schools · Python", d: "Short examples and a live code playground." } }
        ]
      },
      {
        id: "data", badge: "Data",
        ar: {
          title: "تحليل البيانات", sub: "Data Analysis",
          desc: "هتتعلم تنضّف البيانات وتقراها وتطلع منها رسم بياني واستنتاج يفهمه أي حد.",
          learn: [
            "pandas للتعامل مع الجداول",
            "NumPy للحسابات على الأرقام",
            "تنظيف البيانات والقيم الناقصة",
            "الرسم البياني بـ Matplotlib",
            "استخراج استنتاج واضح من البيانات"
          ]
        },
        en: {
          title: "Data Analysis", sub: "",
          desc: "You'll learn to clean data, read it, and turn it into charts and conclusions anyone can understand.",
          learn: [
            "pandas for working with tables",
            "NumPy for calculations on numbers",
            "Cleaning data and handling missing values",
            "Plotting with Matplotlib",
            "Drawing a clear conclusion from the data"
          ]
        },
        res: [
          { u: "https://pandas.pydata.org/docs/user_guide/10min.html", lang: "EN",
            ar: { n: "pandas · في 10 دقايق", d: "أسرع مقدمة عملية للتعامل مع الجداول." },
            en: { n: "pandas · 10 minutes", d: "The fastest practical introduction to working with tables." } },
          { u: "https://numpy.org/doc/stable/user/absolute_beginners.html", lang: "EN",
            ar: { n: "NumPy للمبتدئين", d: "أساسيات الحسابات والمصفوفات." },
            en: { n: "NumPy for beginners", d: "The basics of arrays and calculations." } },
          { u: "https://matplotlib.org/stable/tutorials/index.html", lang: "EN",
            ar: { n: "دروس Matplotlib", d: "كل أنواع الرسوم البيانية بأمثلة." },
            en: { n: "Matplotlib tutorials", d: "Every kind of chart, with examples." } },
          { u: "https://www.kaggle.com/learn", lang: "EN",
            ar: { n: "Kaggle Learn", d: "كورسات قصيرة ومجانية في البيانات." },
            en: { n: "Kaggle Learn", d: "Short, free courses on data." } }
        ]
      },
      {
        id: "ai", badge: "AI",
        ar: {
          title: "الذكاء الاصطناعي", sub: "Machine Learning",
          desc: "ابدأ بمقدمة عملية في تعلم الآلة: الفكرة، الأنواع، وأول موديل تجربه بنفسك.",
          learn: [
            "الفرق بين AI وML وDeep Learning",
            "التعلّم المُوجّه (supervised) وأمثلته",
            "تجهيز البيانات وتقسيمها train/test",
            "تقييم الموديل وفهم أخطائه",
            "بناء أول موديل عملي بسيط"
          ]
        },
        en: {
          title: "Machine Learning", sub: "",
          desc: "Start with a practical introduction to machine learning: the idea, the types, and the first model you try yourself.",
          learn: [
            "The difference between AI, ML and deep learning",
            "Supervised learning and its examples",
            "Preparing data and splitting it into train/test",
            "Evaluating a model and understanding its errors",
            "Building your first simple, practical model"
          ]
        },
        res: [
          { u: "https://developers.google.com/machine-learning/crash-course", lang: "EN",
            ar: { n: "Google · دورة تعلم الآلة", d: "كورس جوجل الشهير، عملي ومجاني." },
            en: { n: "Google · Machine Learning Crash Course", d: "Google's well-known course: practical and free." } },
          { u: "https://www.kaggle.com/learn/intro-to-machine-learning", lang: "EN",
            ar: { n: "Kaggle · مقدمة تعلم الآلة", d: "أول موديل عملي خطوة بخطوة." },
            en: { n: "Kaggle · Intro to Machine Learning", d: "Your first practical model, step by step." } },
          { u: "https://scikit-learn.org/stable/getting_started.html", lang: "EN",
            ar: { n: "scikit-learn · ابدأ", d: "أشهر مكتبة تعلم آلة في بايثون." },
            en: { n: "scikit-learn · Getting started", d: "The most popular machine learning library in Python." } }
        ]
      }
    ]
  }
];
