/**
 * Bilingual portfolio data grounded in Nguyen Thi Ngoc Anh's CV.
 */
window.PORTFOLIO_DATA = {
  cvFile: "Nguyen Thi Ngc ANh_CV.pdf",
  cvDownloadName: "Nguyen_Thi_Ngoc_Anh_CV.pdf",
  contact: {
    name: "Nguyễn Thị Ngọc Anh",
    shortName: "Ngọc Anh",
    email: "anh.nguyen27@student.passerellesnumeriques.org",
    phone: "0799169436",
    linkedin: "https://www.linkedin.com/in/nguyen-thi-ngoc-anh-220840388/",
    github: "https://github.com/NguyenThiNgocAnh03",
    locationVi: "Sơn Trà, Đà Nẵng",
    locationEn: "Son Tra, Da Nang"
  },

  ui: {
    vi: {
      nav: { dossier: "Hồ sơ", work: "Dự án", journey: "Hành trình", contact: "Liên hệ", status: "ĐÀ NẴNG · Sẵn sàng", downloadCv: "Tải CV" },
      hero: {
        eyebrow: "◀ FILE 001 / DANH TÍNH — FULL-STACK DEVELOPER INTERN",
        hello: "HELLO,\nI'M",
        role: "FULL-STACK DEVELOPER INTERN<br /><em>&amp;</em> SOFTWARE ENGINEER.",
        bio: "Sinh viên năm 3 ngành Kỹ thuật Phần mềm tại Passerelles Numériques Vietnam (DNC) với kinh nghiệm thực chiến qua các dự án web và kỳ thực tập 3 tháng tại Hodfords. Thành thạo PHP, Laravel, React, JavaScript, Node.js và MySQL.",
        ctaWork: "Mở hồ sơ dự án →",
        ctaCv: "Tải CV (PDF) ↓",
        ctaAbout: "Về mình",
        pullHint: "kéo thẻ thử xem!",
        flipHint: "↺ chạm thẻ để lật mặt sau",
        stats: [
          { num: "3+", label: "Tháng thực tập tại Hodfords" },
          { num: "7", label: "Dự án thực tế & học thuật" },
          { num: "3", label: "Chứng chỉ Google" }
        ],
        scrollLeft: "CUỘN",
        scrollRight: "MỞ HỒ SƠ",
        cardTitle: "DEVELOPER\nID CARD",
        cardSub: "PNV · ĐÀ NẴNG · VIỆT NAM",
        cardFields: { name: "HỌ TÊN", role: "VỊ TRÍ", based: "ĐỊA ĐIỂM", edu: "ĐÀO TẠO" },
        cardValues: { name: "Nguyễn Thị Ngọc Anh", role: "Full-Stack Dev Intern", based: "Sơn Trà, Đà Nẵng", edu: "PNV · DNC (2024–2027)" },
        cardCert: "SINH VIÊN KỸ THUẬT PHẦN MỀM TẠI PASSERELLES NUMÉRIQUES VIETNAM.",
        backBadge: "HỒ SƠ KỸ THUẬT",
        backBioTitle: "MỤC TIÊU",
        backBio: "Phát triển tính năng web Full-Stack, thiết kế cơ sở dữ liệu tối ưu và đóng góp vào các dự án phần mềm thực tế.",
        backStackTitle: "CÔNG NGHỆ CHÍNH",
        backContactTitle: "LIÊN HỆ NHANH",
        backFlip: "CHẠM ĐỂ LẬT LẠI ↺"
      },
      dossier: {
        eyebrow: "FILE 002 / GIỚI THIỆU — PERSONAL DOSSIER",
        title: "CON NGƯỜI <em>đằng sau</em> TỪNG DÒNG CODE.",
        desc: "Mở bìa hồ sơ để xem tiểu sử, kỹ năng lập trình, học vấn & kinh nghiệm thực tập — hoặc bấm các tab bên phải.",
        caption: "PNV · Đà Nẵng, 2026",
        handnote: "← đây là mình\nsinh viên năm 3 PNV",
        tabs: { bio: "TIỂU SỬ", skills: "KỸ NĂNG", exp: "KINH NGHIỆM" },
        bioTitle: "Nguyễn Thị Ngọc Anh",
        bioLead: "Full-Stack Developer Intern · Sinh viên năm 3 ngành Software Engineering tại Passerelles Numériques Vietnam – Cao đẳng Đà Nẵng (DNC).",
        bioBody: "Mình có nền tảng vững về PHP, Laravel, React, JavaScript, Node.js, Prisma ORM và MySQL. Từng tham gia kỳ thực tập 3 tháng tại Hodfords (6–8/2026), trực tiếp xây dựng website production trong 4 tuần, xử lý race-condition khi đặt chỗ và làm việc nhóm bài bản qua GitHub & Jira.",
        certsTitle: "CHỨNG CHỈ & NGÔN NGỮ",
        certs: ["Google AI Essentials", "Using Python to Interact with the OS", "Google Advanced Data Analytics Capstone", "Ngôn ngữ: Tiếng Anh & Tiếng Việt"],
        skillsTitle: "Kỹ năng chuyên môn",
        expTitle: "Kinh nghiệm & Học vấn",
        closeBtn: "Đóng hồ sơ",
        openBtn: "Mở hồ sơ",
        closedHint: "nhấn để mở hồ sơ →"
      },
      work: {
        eyebrow: "FILE 003 / DỰ ÁN & KINH NGHIỆM",
        title: "THE PROJECT <em>archive.</em>",
        badge: "07 HỒ SƠ THỰC TẾ · 2025 — 2026",
        hint: "chọn một tấm ảnh để xem ↓",
        openCase: "Mở chi tiết dự án →",
        labels: { client: "ĐƠN VỊ", role: "CÔNG NGHỆ", year: "THỜI GIAN", challenge: "BÀI TOÁN", outcome: "KẾT QUẢ & ĐÓNG GÓP", link: "LIÊN KẾT DỰ ÁN" }
      },
      process: {
        eyebrow: "FILE 004 / QUY TRÌNH PHÁT TRIỂN",
        title: "DOCUMENTED <em>workflow.</em>",
        desc: "Cách mình tiếp cận từ lúc đọc yêu cầu đến khi đưa sản phẩm lên production. Kéo thả các tờ ghi chú trên bàn theo ý bạn.",
        reset: "Xếp lại bàn ↺"
      },
      journey: {
        eyebrow: "FILE 005 / HÀNH TRÌNH HỌC TẬP & LÀM VIỆC",
        title: "EVERY MILESTONE HAS A <em>story.</em>",
        desc: "Cuốn lịch ghi lại các cột mốc từ khi bước vào Passerelles Numériques Vietnam đến kỳ thực tập tại Hodfords.",
        highlights: "ĐIỂM NHẤN"
      },
      services: {
        eyebrow: "FILE 006 / NĂNG LỰC CHUYÊN MÔN",
        title: "TECHNICAL<br /><em>departments.</em>",
        desc: "Mỗi tab là một mảng kỹ năng trong CV. Chọn từng tab để xem công nghệ, công cụ và dự án mình đã áp dụng.",
        cta: "Liên hệ trao đổi →",
        specA: "CÔNG CỤ",
        specB: "ÁP DỤNG TẠI"
      },
      certs: {
        eyebrow: "FILE 007 / CHỨNG CHỈ XÁC THỰC",
        title: "VERIFIED <em>certificates.</em>",
        desc: "Bộ chứng chỉ chính thức từ Google & Coursera có liên kết xác thực trực tiếp. Tự động xoay vòng hoặc bấm để xem chi tiết.",
        verify: "Xác thực Coursera ↗",
        zoom: "Phóng to",
        pause: "Tạm dừng xoay",
        play: "Tiếp tục xoay"
      },
      notes: {
        meta: ["Đà Nẵng · Việt Nam", "PNV · DNC", "Full-Stack Intern"],
        eyebrow: "FILE 007 / GHI CHÚ CÁ NHÂN",
        title: "CLEAN CODE TELLS A <em>story.</em>",
        quote: "“Mình luôn muốn viết những dòng code sạch, rõ ràng và giải quyết đúng bài toán thực tế — từ cấu trúc database an toàn đến trải nghiệm mượt mà trên trình duyệt.”"
      },
      contact: {
        eyebrow: "FILE 008 / LIÊN HỆ",
        title: "LET’S BUILD<br />SOMETHING<br />GREAT. <em>Get in touch.</em>",
        stamp: "Đang tìm cơ hội\nFull-Stack Intern / Fresher!",
        mailboxHint: "nhấn vào hộp thư nhé!",
        dear: "GỬI NHÀ TUYỂN DỤNG / BẠN,",
        intro: "Cảm ơn bạn đã xem hồ sơ của Ngọc Anh! Bạn có thể tải CV hoặc để lại lời nhắn bên dưới.",
        nameLabel: "TÊN CỦA BẠN",
        namePh: "Anh / Chị / Công ty...",
        emailLabel: "EMAIL",
        msgLabel: "LỜI NHẮN",
        msgPh: "Nội dung trao đổi hoặc lịch phỏng vấn...",
        sendBtn: "Gửi lời nhắn →",
        sentMsg: "ĐÃ ĐÓNG DẤU & GỬI ✓",
        sign: "trân trọng,"
      },
      footer: {
        tagline: "Full-Stack Developer Intern<br />Sơn Trà, Đà Nẵng — Việt Nam",
        col1: "LIÊN HỆ",
        col2: "LIÊN KẾT",
        col3: "ĐIỀU HƯỚNG"
      }
    },
    en: {
      nav: { dossier: "Dossier", work: "Projects", journey: "Journey", contact: "Contact", status: "DA NANG · Open to Work", downloadCv: "Download CV" },
      hero: {
        eyebrow: "◀ FILE 001 / IDENTITY — FULL-STACK DEVELOPER INTERN",
        hello: "HELLO,\nI'M",
        role: "FULL-STACK DEVELOPER INTERN<br /><em>&amp;</em> SOFTWARE ENGINEER.",
        bio: "Third-year Software Engineering student at Passerelles Numériques Vietnam (DNC) with hands-on full-stack experience through academic projects and a 3-month internship at Hodfords. Skilled in PHP, Laravel, React, JavaScript, Node.js, and MySQL.",
        ctaWork: "Open project files →",
        ctaCv: "Download CV (PDF) ↓",
        ctaAbout: "About me",
        pullHint: "go on, pull the card!",
        flipHint: "↺ tap card to flip",
        stats: [
          { num: "3+", label: "Months intern at Hodfords" },
          { num: "7", label: "Real & Academic projects" },
          { num: "3", label: "Google Certificates" }
        ],
        scrollLeft: "SCROLL",
        scrollRight: "OPEN FILES",
        cardTitle: "DEVELOPER\nID CARD",
        cardSub: "PNV · DA NANG · VIETNAM",
        cardFields: { name: "NAME", role: "ROLE", based: "BASED", edu: "EDUCATION" },
        cardValues: { name: "Nguyen Thi Ngoc Anh", role: "Full-Stack Dev Intern", based: "Son Tra, Da Nang", edu: "PNV · DNC (2024–2027)" },
        cardCert: "SOFTWARE ENGINEERING STUDENT AT PASSERELLES NUMÉRIQUES VIETNAM.",
        backBadge: "TECH PROFILE",
        backBioTitle: "OBJECTIVE",
        backBio: "Build reliable full-stack web features, design clean database schemas, and contribute to real-world software teams.",
        backStackTitle: "CORE STACK",
        backContactTitle: "DIRECT LINE",
        backFlip: "TAP TO FLIP BACK ↺"
      },
      dossier: {
        eyebrow: "FILE 002 / ABOUT — PERSONAL DOSSIER",
        title: "THE PERSON <em>behind</em> THE CODE.",
        desc: "Explore my biography, technical stack, education, and internship experience — or flip the folder tabs on the right.",
        caption: "PNV · Da Nang, 2026",
        handnote: "← that's me,\n3rd-year PNV student",
        tabs: { bio: "BIO", skills: "SKILLS", exp: "EXPERIENCE" },
        bioTitle: "Nguyen Thi Ngoc Anh",
        bioLead: "Full-Stack Developer Intern · Third-year Software Engineering student at Passerelles Numériques Vietnam – Da Nang College (DNC).",
        bioBody: "Familiar with PHP, Laravel, React, JavaScript, Node.js, Prisma ORM, and MySQL. Completed a 3-month internship at Hodfords (Jun–Aug 2026), shipping a production WordPress theme in ~4 weeks, preventing double-booking race conditions with database transactions, and collaborating via GitHub & Jira.",
        certsTitle: "CERTIFICATES & LANGUAGES",
        certs: ["Google AI Essentials", "Using Python to Interact with the OS", "Google Advanced Data Analytics Capstone", "Languages: English & Vietnamese"],
        skillsTitle: "Technical & Soft Skills",
        expTitle: "Experience & Education",
        closeBtn: "Close dossier",
        openBtn: "Open dossier",
        closedHint: "click to open dossier →"
      },
      work: {
        eyebrow: "FILE 003 / SELECTED PROJECTS",
        title: "THE PROJECT <em>archive.</em>",
        badge: "07 REAL FILES · 2025 — 2026",
        hint: "pick a pinned card ↓",
        openCase: "Open case study →",
        labels: { client: "ORG", role: "STACK", year: "PERIOD", challenge: "SCOPE", outcome: "KEY DELIVERABLES", link: "PROJECT LINK" }
      },
      process: {
        eyebrow: "FILE 004 / ENGINEERING WORKFLOW",
        title: "DOCUMENTED <em>workflow.</em>",
        desc: "How I take a feature from requirements spec to production. Drag the papers on the desk to rearrange them.",
        reset: "Reset desk ↺"
      },
      journey: {
        eyebrow: "FILE 005 / LEARNING & INTERNSHIP JOURNEY",
        title: "EVERY MILESTONE HAS A <em>story.</em>",
        desc: "My milestone calendar from joining Passerelles Numériques Vietnam to shipping production work at Hodfords.",
        highlights: "HIGHLIGHTS"
      },
      services: {
        eyebrow: "FILE 006 / CAPABILITIES",
        title: "TECHNICAL<br /><em>departments.</em>",
        desc: "Each tab represents a core engineering capability from my CV. Pull one out to inspect tools and real-world applications.",
        cta: "Get in touch →",
        specA: "TOOLS",
        specB: "APPLIED IN"
      },
      certs: {
        eyebrow: "FILE 007 / VERIFIED CERTIFICATES",
        title: "VERIFIED <em>certificates.</em>",
        desc: "Official Google & Coursera certificates with live verification links. Auto-rotates or click any card to inspect.",
        verify: "Verify on Coursera ↗",
        zoom: "Zoom",
        pause: "Pause rotation",
        play: "Resume rotation"
      },
      notes: {
        meta: ["Da Nang · Vietnam", "PNV · DNC", "Full-Stack Intern"],
        eyebrow: "FILE 007 / PERSONAL NOTES",
        title: "CLEAN CODE TELLS A <em>story.</em>",
        quote: "“I aim to write clean, maintainable code that solves real user problems — from transaction-safe database design to responsive browser interfaces.”"
      },
      contact: {
        eyebrow: "FILE 008 / CONTACT",
        title: "LET’S BUILD<br />SOMETHING<br />GREAT. <em>Get in touch.</em>",
        stamp: "Open for Full-Stack\nIntern / Junior roles!",
        mailboxHint: "tap the mailbox!",
        dear: "DEAR RECRUITER / FRIEND,",
        intro: "Thanks for reviewing my portfolio! You can download my CV or leave a quick note below.",
        nameLabel: "YOUR NAME",
        namePh: "Name or company...",
        emailLabel: "EMAIL",
        msgLabel: "MESSAGE",
        msgPh: "Role details, interview schedule, or project note...",
        sendBtn: "Send letter →",
        sentMsg: "STAMPED & SENT ✓",
        sign: "best regards,"
      },
      footer: {
        tagline: "Full-Stack Developer Intern<br />Son Tra, Da Nang — Vietnam",
        col1: "CONTACT",
        col2: "LINKS",
        col3: "NAVIGATE"
      }
    }
  },

  skills: {
    vi: [
      { title: "Frontend Development", items: ["HTML5, CSS3, JavaScript (ES6+)", "ReactJS & Responsive UI"] },
      { title: "Backend & Database", items: ["PHP, Laravel, Node.js, Java", "MySQL, Prisma ORM, REST API, JWT Auth"] },
      { title: "Công cụ & Kỹ năng mềm", items: ["Git, GitHub, Jira, WordPress", "Teamwork, Leadership, Critical Thinking, Problem-solving"] }
    ],
    en: [
      { title: "Frontend Development", items: ["HTML5, CSS3, JavaScript (ES6+)", "ReactJS & Responsive UI"] },
      { title: "Backend & Database", items: ["PHP, Laravel, Node.js, Java", "MySQL, Prisma ORM, REST API, JWT Auth"] },
      { title: "Tools & Soft Skills", items: ["Git, GitHub, Jira, WordPress", "Teamwork, Leadership, Critical Thinking, Problem-solving"] }
    ]
  },

  experience: {
    vi: [
      {
        year: "06 – 08/2026",
        role: "Full-Stack Developer Intern",
        place: "Hodfords",
        desc: "Xây dựng lại website khách sạn Colson House (UK) bằng custom WordPress theme trong ~4 tuần; phát triển backend đặt chỗ ReserveSmith (Node.js, Prisma, MySQL, React) và xử lý race-condition bằng database transaction."
      },
      {
        year: "2024 – 2027",
        role: "Cao đẳng Kỹ thuật Phần mềm",
        place: "Passerelles Numériques Vietnam · ĐH/CĐ Đà Nẵng (DNC)",
        desc: "Sinh viên năm 3 chuyên ngành Software Engineering; đạt chứng chỉ Google AI Essentials, Python OS và Google Advanced Data Analytics Capstone."
      }
    ],
    en: [
      {
        year: "Jun – Aug 2026",
        role: "Full-Stack Developer Intern",
        place: "Hodfords",
        desc: "Rebuilt Colson House (UK) hotel website as a custom WordPress theme in ~4 weeks; built ReserveSmith booking backend (Node.js, Prisma, MySQL, React) and fixed double-booking race conditions with database transactions."
      },
      {
        year: "2024 – 2027",
        role: "Diploma in Software Engineering",
        place: "Passerelles Numériques Vietnam · Da Nang College (DNC)",
        desc: "Third-year Software Engineering student; completed Google AI Essentials, Python OS, and Google Advanced Data Analytics Capstone certificates."
      }
    ]
  },

  projects: [
    {
      id: "colson-house",
      num: "01",
      code: "HODFORDS · 2026",
      name: "COLSON HOUSE",
      year: "2026",
      image: "assets/Product/colsonhouse.png",
      url: "https://www.colsonhouse.co.uk/",
      gradient: "linear-gradient(135deg, #142747 0%, #2454c6 100%)",
      vi: {
        category: "WordPress · PHP · Laravel",
        title: "Tái thiết kế website khách sạn lên production trong 4 tuần",
        summary: "Xây dựng lại toàn bộ giao diện website khách sạn Colson House (UK) thành custom WordPress theme, chuẩn hóa cấu trúc module và tách CSS/JS.",
        client: "Hodfords · Colson House",
        deliverables: "WordPress, PHP, CSS/JS",
        fig: "FIG. 01 — COLSON HOUSE",
        challenge: "Website cũ lỗi thời, mã nguồn khó bảo trì và cần hoàn thiện gấp để đưa lên production.",
        outcome: "Hoàn thành custom WordPress theme trong ~4 tuần, refactor code theo module và tách riêng file CSS/JS giúp bảo trì nhanh gọn."
      },
      en: {
        category: "WordPress · PHP · Laravel",
        title: "Custom WordPress hotel website shipped to production in ~4 weeks",
        summary: "Rebuilt an outdated hotel website as a modular custom WordPress theme with externalized CSS/JS for long-term maintainability.",
        client: "Hodfords · Colson House",
        deliverables: "WordPress, PHP, CSS/JS",
        fig: "FIG. 01 — COLSON HOUSE",
        challenge: "Legacy hotel site was hard to maintain and needed a clean, fast production rebuild.",
        outcome: "Delivered custom WordPress theme in ~4 weeks and refactored codebase into clean modules with external CSS/JS."
      }
    },
    {
      id: "reservesmith",
      num: "02",
      code: "HODFORDS · 2026",
      name: "RESERVESMITH",
      year: "2026",
      image: "assets/Product/reservesmith.jpg",
      url: "",
      gradient: "linear-gradient(135deg, #b3262d 0%, #8c1b21 100%)",
      vi: {
        category: "Node.js · Prisma · MySQL · React",
        title: "Nền tảng đặt chỗ xử lý xung đột lịch & transaction an toàn",
        summary: "Soạn tài liệu đặc tả, ma trận phân quyền, thiết kế database schema và xây dựng backend đặt chỗ có kiểm tra trùng lịch.",
        client: "Hodfords · Booking Platform",
        deliverables: "Node.js, Prisma, MySQL, React",
        fig: "FIG. 02 — RESERVESMITH",
        challenge: "Xảy ra lỗi race-condition khiến hai người dùng có thể đặt trùng cùng một khung giờ.",
        outcome: "Áp dụng database transaction xử lý triệt để lỗi double-booking, hoàn thiện kiểm tra xung đột, điều chỉnh giá và thông báo lên production."
      },
      en: {
        category: "Node.js · Prisma · MySQL · React",
        title: "Booking platform with conflict detection & transaction-safe locking",
        summary: "Authored requirements spec, role matrix, and database schema; built the booking backend with conflict detection and notifications.",
        client: "Hodfords · Booking Platform",
        deliverables: "Node.js, Prisma, MySQL, React",
        fig: "FIG. 02 — RESERVESMITH",
        challenge: "Concurrent requests could trigger a double-booking race condition.",
        outcome: "Resolved double-booking using database transactions and shipped conflict detection, price overrides, and notifications to production."
      }
    },
    {
      id: "danaevent",
      num: "03",
      code: "GITHUB · 2025",
      name: "DANAEVENT SPARK",
      year: "2025",
      image: "assets/Product/danaevent.jpg",
      url: "https://github.com/DANAEventpark",
      gradient: "linear-gradient(135deg, #1b3b36 0%, #2f6f62 100%)",
      vi: {
        category: "Laravel · React · MySQL · JWT",
        title: "Hệ thống quản lý sự kiện tự động hóa danh sách chờ",
        summary: "Viết user stories, xây dựng trang chi tiết sự kiện cho Organizer, tìm kiếm/lọc người tham dự và cơ chế AutoLockEvent + Waitlist.",
        client: "Dự án học thuật · PNV",
        deliverables: "Laravel, React, MySQL, JWT",
        fig: "FIG. 03 — DANAEVENT SPARK",
        challenge: "Quản lý đăng ký thủ công dễ quá tải khi sự kiện hết chỗ hoặc cần khóa tự động.",
        outcome: "Thiết kế AutoLockEvent và Waitlist tự động đẩy người dùng lên danh sách chính; refactor theo OOP & clean code qua GitHub và Jira."
      },
      en: {
        category: "Laravel · React · MySQL · JWT",
        title: "Full-Stack event platform with AutoLock & automated Waitlist",
        summary: "Wrote user stories, built Organizer event detail pages, Attendee search/filter, and automated registration handling.",
        client: "Academic Project · PNV",
        deliverables: "Laravel, React, MySQL, JWT",
        fig: "FIG. 03 — DANAEVENT SPARK",
        challenge: "Manual registration tracking broke down when events reached capacity.",
        outcome: "Designed AutoLockEvent and auto-promoting Waitlist; refactored with OOP & clean-code principles via GitHub and Jira."
      }
    },
    {
      id: "dancing-dad",
      num: "04",
      code: "HODFORDS · 2026",
      name: "DANCING DAD",
      year: "2026",
      image: "assets/Product/dancing-dad.jpg",
      url: "",
      gradient: "linear-gradient(135deg, #1b2238 0%, #3a4f7a 100%)",
      vi: {
        category: "Python · Unity/UMA · DECA · Blender",
        title: "Pipeline tạo avatar 3D chuyển động từ ảnh chân dung",
        summary: "Nghiên cứu và xây dựng nhánh pipeline AI/3D tạo nhân vật nhảy múa cá nhân hóa từ ảnh khuôn mặt, kết hợp MakeHuman, MediaPipe, Unity/UMA và FastAPI.",
        client: "Hodfords · AI/3D Pipeline",
        deliverables: "Python, FastAPI, Unity/UMA, DECA",
        fig: "FIG. 04 — DANCING DAD",
        challenge: "Thay thế công cụ bên thứ 3 chi phí cao; xử lý lỗi export OBJ (IndexError, topology) và hạn chế gắn lưới khuôn mặt phẳng lên mô hình 3D.",
        outcome: "Hoàn thành base body MakeHuman, nhánh Unity/UMA (đổi trang phục, animation nhảy, hair physics, gắn mặt) qua FastAPI server và debug pipeline DECA."
      },
      en: {
        category: "Python · Unity/UMA · DECA · Blender",
        title: "AI/3D pipeline generating personalized dancing avatars from photos",
        summary: "Researched and built a parallel AI/3D pipeline branch to generate personalized 3D dancing avatars using MakeHuman, MediaPipe, Unity/UMA, and FastAPI.",
        client: "Hodfords · AI/3D Pipeline",
        deliverables: "Python, FastAPI, Unity/UMA, DECA",
        fig: "FIG. 04 — DANCING DAD",
        challenge: "Replacing costly third-party tools while debugging DECA OBJ export errors (IndexError, degenerate topology) and flat face-mesh attachment limits.",
        outcome: "Delivered MakeHuman base body, end-to-end Unity/UMA branch (outfit-swap, dance animation, hair physics, face-attachment) on FastAPI, and DECA debugging."
      }
    },
    {
      id: "library-management",
      num: "05",
      code: "GITHUB · 2026",
      name: "LIBRARY MANAGEMENT",
      year: "2025 – 2026",
      image: "assets/Product/library-management.jpg",
      url: "https://github.com/NguyenThiNgocAnh03/library_management_project",
      gradient: "linear-gradient(135deg, #0f2d38 0%, #1d5d73 100%)",
      vi: {
        category: "PHP · MySQL · HTML · CSS · JS",
        title: "Hệ thống quản lý thư viện phân quyền & lọc sách trực quan",
        summary: "Xây dựng hệ thống quản lý thư viện Full-Stack với xác thực người dùng, phân quyền (RBAC), trang quản trị và bộ lọc tìm kiếm sách.",
        client: "Dự án nhóm · PNV",
        deliverables: "PHP, MySQL, HTML, CSS, JS",
        fig: "FIG. 05 — LIBRARY MANAGEMENT",
        challenge: "Kiểm soát quyền truy cập theo vai trò (admin/người đọc) và giúp tra cứu đầu sách nhanh chóng khi dữ liệu tăng lên.",
        outcome: "Hoàn thiện xác thực, phân quyền RBAC, admin dashboard và tính năng lọc sách; phối hợp nhóm hiệu quả qua GitHub và Jira."
      },
      en: {
        category: "PHP · MySQL · HTML · CSS · JS",
        title: "Full-Stack library management with RBAC & book filtering",
        summary: "Built a full-stack library system featuring user authentication, role-based access control, an admin dashboard, and book filtering.",
        client: "Team Project · PNV",
        deliverables: "PHP, MySQL, HTML, CSS, JS",
        fig: "FIG. 05 — LIBRARY MANAGEMENT",
        challenge: "Enforcing clean role-based permissions between admins and readers while keeping book catalog discovery fast.",
        outcome: "Implemented auth & RBAC, admin dashboard, and book filtering; collaborated across the team using GitHub and Jira."
      }
    },
    {
      id: "online-courses",
      num: "06",
      code: "GITHUB · 2025",
      name: "ONLINE COURSES",
      year: "2025",
      image: "assets/Product/online-courses.jpg",
      url: "https://github.com/NguyenThiNgocAnh03/onlinecourses",
      gradient: "linear-gradient(135deg, #3c2247 0%, #6d3b82 100%)",
      vi: {
        category: "PHP · MySQL · HTML · CSS",
        title: "Nền tảng bán khóa học trực tuyến với quản lý đơn & email xác nhận",
        summary: "Phát triển website khóa học trực tuyến tích hợp phân quyền admin, thao tác CRUD, tìm kiếm lọc theo giá/từ khóa và quản lý đơn hàng.",
        client: "Dự án Full-Stack · PNV",
        deliverables: "PHP, MySQL, HTML, CSS",
        fig: "FIG. 06 — ONLINE COURSES",
        challenge: "Xây dựng luồng tìm kiếm khóa học linh hoạt và xử lý đơn đăng ký kèm xác nhận tự động qua email.",
        outcome: "Hoàn thành CRUD cho admin, bộ lọc theo giá & từ khóa, quản lý đơn hàng, lịch sử mua và gửi email xác nhận."
      },
      en: {
        category: "PHP · MySQL · HTML · CSS",
        title: "Online course platform with filtering, orders & email confirmation",
        summary: "Built a full-stack course website with admin roles, CRUD operations, price/keyword search & filtering, and order management.",
        client: "Full-Stack Project · PNV",
        deliverables: "PHP, MySQL, HTML, CSS",
        fig: "FIG. 06 — ONLINE COURSES",
        challenge: "Combining flexible price/keyword course discovery with reliable order tracking and automated email confirmations.",
        outcome: "Delivered admin CRUD, price & keyword filtering, order management, email confirmation, and order history."
      }
    },
    {
      id: "dav-travel",
      num: "07",
      code: "GITHUB · 2025",
      name: "DAV-TRAVEL",
      year: "2025",
      image: "assets/Product/dav-travel.jpg",
      url: "https://github.com/NguyenThiNgocAnh03/Dav-Travel",
      gradient: "linear-gradient(135deg, #1b4353 0%, #2b7a78 100%)",
      vi: {
        category: "HTML · CSS · JavaScript · Database",
        title: "Website đặt tour du lịch trực tuyến & điều phối nhóm",
        summary: "Thiết kế cơ sở dữ liệu cho website tour, xây dựng trang chủ, tìm kiếm, đặt tour, trang lịch sử và điều phối phân công thành viên.",
        client: "Dự án nhóm · PNV",
        deliverables: "HTML, CSS, JS, Database",
        fig: "FIG. 07 — DAV-TRAVEL",
        challenge: "Đồng bộ luồng tìm kiếm – đặt tour – xem lịch sử cho người dùng đồng thời điều phối tiến độ giữa các thành viên nhóm.",
        outcome: "Xây dựng database tour, hoàn thiện homepage, tìm kiếm, đặt tour, trang lịch sử và phân công nhiệm vụ điều phối nhóm."
      },
      en: {
        category: "HTML · CSS · JavaScript · Database",
        title: "Tour booking website with search, booking flow & team coordination",
        summary: "Built the tour database and implemented homepage, search, booking, and history pages while coordinating team tasks.",
        client: "Team Project · PNV",
        deliverables: "HTML, CSS, JS, Database",
        fig: "FIG. 07 — DAV-TRAVEL",
        challenge: "Delivering a cohesive search-to-booking-to-history user flow while coordinating task ownership across teammates.",
        outcome: "Designed the tour database, shipped search, booking, homepage, and history pages, and coordinated team deliverables."
      }
    }
  ],

  processSteps: {
    vi: [
      { num: "01", title: "Đặc tả", sub: "hiểu bài toán", desc: "Viết requirements spec, user stories và ma trận phân quyền rõ ràng ngay từ đầu.", tags: "spec · user stories · role matrix", x: 24, y: 28, rot: -3 },
      { num: "02", title: "Database", sub: "thiết kế dữ liệu", desc: "Thiết kế schema MySQL / Prisma chuẩn hóa, đảm bảo toàn vẹn dữ liệu và transaction.", tags: "MySQL · Prisma · schema", x: 255, y: 44, rot: 2.5 },
      { num: "03", title: "Backend", sub: "xây API an toàn", desc: "Phát triển REST API bằng Laravel / Node.js, xác thực JWT và xử lý race-condition.", tags: "Laravel · Node.js · JWT", x: 490, y: 26, rot: -2 },
      { num: "04", title: "Frontend", sub: "giao diện mượt", desc: "Xây dựng UI bằng React, HTML/CSS3, JavaScript với tìm kiếm, lọc và phản hồi tức thì.", tags: "React · JS · CSS3", x: 135, y: 215, rot: 2 },
      { num: "05", title: "Clean & Ship", sub: "refactor & deploy", desc: "Refactor theo OOP, tách module dễ bảo trì và cộng tác qua GitHub & Jira lên production.", tags: "OOP · GitHub · Jira", x: 410, y: 210, rot: -2.5 }
    ],
    en: [
      { num: "01", title: "Spec", sub: "define scope", desc: "Author clear requirements specs, user stories, and role matrices before coding.", tags: "spec · user stories · roles", x: 24, y: 28, rot: -3 },
      { num: "02", title: "Database", sub: "model schema", desc: "Design normalized MySQL & Prisma schemas with transaction safety in mind.", tags: "MySQL · Prisma · schema", x: 255, y: 44, rot: 2.5 },
      { num: "03", title: "Backend", sub: "build APIs", desc: "Implement REST APIs in Laravel or Node.js with JWT auth and conflict detection.", tags: "Laravel · Node.js · JWT", x: 490, y: 26, rot: -2 },
      { num: "04", title: "Frontend", sub: "craft UI", desc: "Build responsive React, HTML, CSS3, and JavaScript interfaces with search & filter.", tags: "React · JS · CSS3", x: 135, y: 215, rot: 2 },
      { num: "05", title: "Clean & Ship", sub: "refactor & merge", desc: "Apply OOP & clean-code refactoring, collaborating via GitHub and Jira to production.", tags: "OOP · GitHub · Jira", x: 410, y: 210, rot: -2.5 }
    ]
  },

  journeyMilestones: [
    {
      id: "2024-10",
      chip: "10 / 2024",
      year: 2024,
      monthIndex: 9,
      markedDay: 14,
      dateBadge: "14.10",
      vi: { monthLabel: "Tháng 10", title: "Nhập học Kỹ thuật Phần mềm tại PNV · DNC", note: "bắt đầu hành trình tại Passerelles Numériques Vietnam", caption: "tân sinh viên PNV!" },
      en: { monthLabel: "October", title: "Started Software Engineering at PNV · DNC", note: "began my journey at Passerelles Numériques Vietnam", caption: "PNV freshman!" },
      bg: "#142747",
      photo: "assets/My%20photo/Anh2.jpg",
      rot: -4
    },
    {
      id: "2025-08",
      chip: "08 / 2025",
      year: 2025,
      monthIndex: 7,
      markedDay: 20,
      dateBadge: "20.08",
      vi: { monthLabel: "Tháng 8", title: "Xây dựng DANAEvent Spark (Laravel & React)", note: "thiết kế AutoLockEvent & Waitlist tự động", caption: "DANAEvent Spark!" },
      en: { monthLabel: "August", title: "Built DANAEvent Spark (Laravel & React)", note: "designed AutoLockEvent & auto-promoting Waitlist", caption: "DANAEvent Spark!" },
      bg: "#1b3b36",
      photo: "assets/My%20photo/avatar.jpg",
      rot: 3
    },
    {
      id: "2026-06",
      chip: "06 / 2026",
      year: 2026,
      monthIndex: 5,
      markedDay: 1,
      dateBadge: "01.06",
      vi: { monthLabel: "Tháng 6", title: "Thực tập Full-Stack Developer tại Hodfords", note: "lên production Colson House trong 4 tuần", caption: "Hodfords · Colson!" },
      en: { monthLabel: "June", title: "Full-Stack Developer Intern at Hodfords", note: "shipped Colson House theme to production in ~4 weeks", caption: "Hodfords · Colson!" },
      bg: "#b3262d",
      photo: "assets/My%20photo/Anh2.jpg",
      rot: -3
    },
    {
      id: "2026-08",
      chip: "08 / 2026",
      year: 2026,
      monthIndex: 7,
      markedDay: 28,
      dateBadge: "28.08",
      vi: { monthLabel: "Tháng 8", title: "Hoàn thành ReserveSmith Booking Platform", note: "xử lý race-condition bằng database transaction", caption: "ReserveSmith ✓" },
      en: { monthLabel: "August", title: "Shipped ReserveSmith Booking Platform", note: "fixed double-booking race condition with transactions", caption: "ReserveSmith ✓" },
      bg: "#2454c6",
      photo: "assets/My%20photo/avatar.jpg",
      rot: 4
    }
  ],

  services: [
    {
      num: "01",
      vi: { name: "Frontend Dev", desc: "Xây dựng giao diện web chuẩn responsive, tối ưu trải nghiệm người dùng và tương tác mượt mà.", bullets: ["HTML5 & CSS3 chuẩn cấu trúc", "JavaScript (ES6+) & DOM", "ReactJS component & state", "Tìm kiếm, lọc & form tương tác"] },
      en: { name: "Frontend Dev", desc: "Building responsive, accessible web interfaces with smooth user interactions.", bullets: ["Semantic HTML5 & CSS3", "JavaScript (ES6+) & DOM", "ReactJS components & state", "Search, filtering & forms"] },
      timeline: "HTML · CSS3 · JS · React",
      budget: "DANAEvent · ReserveSmith",
      clients: ["REACT", "JAVASCRIPT"]
    },
    {
      num: "02",
      vi: { name: "Backend & API", desc: "Phát triển REST API bảo mật, phân quyền rõ ràng và xử lý nghiệp vụ chặt chẽ phía server.", bullets: ["PHP & Laravel (OOP)", "Node.js & Express/REST API", "Java & logic nghiệp vụ", "Xác thực JWT & Role Matrix"] },
      en: { name: "Backend & API", desc: "Developing secure REST APIs, role-based access control, and reliable server-side logic.", bullets: ["PHP & Laravel (OOP)", "Node.js & REST APIs", "Java backend fundamentals", "JWT Auth & Role Matrix"] },
      timeline: "PHP · Laravel · Node.js",
      budget: "ReserveSmith · DANAEvent",
      clients: ["LARAVEL", "NODE.JS"]
    },
    {
      num: "03",
      vi: { name: "Database Design", desc: "Thiết kế lược đồ cơ sở dữ liệu tối ưu, truy vấn an toàn và xử lý đồng thời (concurrency).", bullets: ["Thiết kế Schema MySQL", "Prisma ORM & Migrations", "Database Transactions", "Phát hiện xung đột đặt chỗ"] },
      en: { name: "Database Design", desc: "Designing normalized schemas, safe queries, and concurrency-proof transactions.", bullets: ["MySQL Schema Design", "Prisma ORM & Migrations", "Database Transactions", "Conflict & Race-Condition Fix"] },
      timeline: "MySQL · Prisma ORM",
      budget: "ReserveSmith · DANAEvent",
      clients: ["MYSQL", "PRISMA"]
    },
    {
      num: "04",
      vi: { name: "WordPress & CMS", desc: "Xây dựng và tái cấu trúc website doanh nghiệp thành custom WordPress theme gọn nhẹ, dễ bảo trì.", bullets: ["Custom WordPress Theme", "Tổ chức code theo Module", "Tách CSS/JS tối ưu tải trang", "Triển khai Production nhanh"] },
      en: { name: "WordPress & CMS", desc: "Rebuilding business websites into modular, maintainable custom WordPress themes.", bullets: ["Custom WordPress Theme", "Modular PHP Refactoring", "External CSS/JS Structure", "Fast Production Delivery"] },
      timeline: "WordPress · PHP",
      budget: "Colson House (UK)",
      clients: ["WORDPRESS", "COLSON HOUSE"]
    },
    {
      num: "05",
      vi: { name: "Team & Workflow", desc: "Làm việc nhóm hiệu quả theo quy trình phần mềm thực tế với kiểm soát phiên bản và quản lý task.", bullets: ["Git & GitHub Flow", "Quản lý sprint trên Jira", "Viết Spec & User Stories", "Clean Code & OOP"] },
      en: { name: "Team & Workflow", desc: "Collaborating effectively in agile software teams with version control and issue tracking.", bullets: ["Git & GitHub Collaboration", "Jira Sprint Tracking", "Specs & User Stories", "OOP & Clean Code"] },
      timeline: "Git · GitHub · Jira",
      budget: "Hodfords · PNV",
      clients: ["GITHUB", "JIRA"]
    }
  ],

  certificates: [
    {
      id: "HO60PCK6BX0K",
      title: "Google AI Essentials",
      issuer: "Google · Coursera",
      dateVi: "19/04/2025",
      dateEn: "Apr 19, 2025",
      image: "assets/certificates/HO60PCK6BX0K.jpg",
      verifyUrl: "https://www.coursera.org/account/accomplishments/verify/HO60PCK6BX0K"
    },
    {
      id: "2VZYO0SDCIOL",
      title: "Using Python to Interact with the Operating System",
      issuer: "Google · Coursera",
      dateVi: "28/12/2025",
      dateEn: "Dec 28, 2025",
      image: "assets/certificates/2VZYO0SDCIOL.jpg",
      verifyUrl: "https://www.coursera.org/account/accomplishments/verify/2VZYO0SDCIOL"
    },
    {
      id: "LEQ9DGH0AS6L",
      title: "Google Advanced Data Analytics Capstone",
      issuer: "Google · Coursera",
      dateVi: "08/07/2026",
      dateEn: "Jul 8, 2026",
      image: "assets/certificates/LEQ9DGH0AS6L.jpg",
      verifyUrl: "https://www.coursera.org/account/accomplishments/verify/LEQ9DGH0AS6L"
    }
  ]
};
