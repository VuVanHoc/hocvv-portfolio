/*
 * ============================================================
 *  NỘI DUNG DUY NHẤT CỦA SITE — sửa file này là đủ.
 *  Cả Portfolio (index.html) và CV (cv.html) đều đọc từ đây.
 *
 *  Thêm dự án mới: copy 1 khối trong `projects`, sửa nội dung,
 *  ảnh đặt vào thư mục img/.
 *  `type`            -> "company" (dự án công ty/khách hàng) hoặc "personal" (dự án cá nhân).
 *  Portfolio luôn hiện TẤT CẢ dự án.
 *  `cv: true`        -> được tick sẵn trong CV; khi export anh vẫn chọn lại được trên trang CV.
 *  `metrics`         -> con số nổi bật (để [] nếu chưa có).
 *  Trang chi tiết dự án (bấm vào card) dùng thêm các trường tuỳ chọn:
 *    description (mô tả dài), highlights (gạch đầu dòng việc đã làm),
 *    client, period, team, gallery (danh sách ảnh trong img/).
 *
 *  Các mục có ghi "TODO" là nội dung mẫu, cần thay bằng thật.
 *  Khi đã thay hết, đổi `sample` thành false để tắt dòng báo mẫu.
 * ============================================================
 */
window.SITE = {
  sample: true,

  profile: {
    name: "Hoc Vu",
    fullName: "Vu Van Hoc",
    title: "Senior Web Developer",
    tagline: "I build fast, beautiful web products that people love to use.",
    location: "Hanoi, Vietnam",
    avatar: "img/avatar.webp",
    portrait: "img/portrait.webp",
    email: "hocvanvu1999@gmail.com",
    phone: "(+84) 961 868 528",
    website: "",
    github: "https://github.com/VuVanHoc",
    linkedin: "https://www.linkedin.com/in/hoc-vu-van-656102185/",
    telegram: "https://t.me/hocvv1199",
    summary:
      "Web developer with 7+ years of experience in web and mobile software development, specialising in JavaScript/TypeScript, React and Next.js. I build beautiful, user-friendly systems that work seamlessly across laptops, tablets and phones, from e-commerce and CRM to Web3 and healthcare products.",
    // 4 con số nổi bật nhất, hiện to ở đầu portfolio
    highlights: [
      { value: "7+", label: "years building web and mobile products" },
      { value: "20+", label: "projects delivered to production" },
      { value: "20+", label: "happy clients in Asia and Europe" },
      { value: "5", label: "industries: retail, CRM, Web3, fintech, health" }
    ]
  },

  // Logo tech stack chạy carousel trên portfolio.
  // icon: logo đơn sắc SVG (img/icons/, lấy từ simpleicons.org), logo: ảnh màu dự phòng (img/stack/)
  stackLogos: [
    { name: "TypeScript", icon: "img/icons/typescript.svg", logo: "img/stack/tsicon.webp" },
    { name: "React", icon: "img/icons/react.svg", logo: "img/stack/react.webp" },
    { name: "Next.js", icon: "img/icons/nextdotjs.svg", logo: "img/stack/nextjs.webp" },
    { name: "JavaScript", icon: "img/icons/javascript.svg", logo: "img/stack/jsicon.webp" },
    { name: "Tailwind CSS", icon: "img/icons/tailwindcss.svg", logo: "img/stack/tailwind.webp" },
    { name: "Node.js", icon: "img/icons/nodedotjs.svg", logo: "img/stack/nodejs.webp" },
    { name: "NestJS", icon: "img/icons/nestjs.svg", logo: "img/stack/nestjs.webp" },
    { name: "Express", icon: "img/icons/express.svg", logo: "img/stack/express.webp" },
    { name: "HTML5", icon: "img/icons/html5.svg", logo: "img/stack/html5.webp" },
    { name: "CSS3", icon: "img/icons/css.svg", logo: "img/stack/css.webp" },
    { name: "Sass", icon: "img/icons/sass.svg", logo: "img/stack/sass.webp" },
    { name: "PostgreSQL", icon: "img/icons/postgresql.svg", logo: "img/stack/postgresql.webp" },
    { name: "MySQL", icon: "img/icons/mysql.svg", logo: "img/stack/mysql.webp" },
    { name: "MongoDB", icon: "img/icons/mongodb.svg", logo: "img/stack/mongodb.webp" },
    { name: "CouchDB", icon: "img/icons/apachecouchdb.svg", logo: "img/stack/couchdb.webp" },
    { name: "AWS", icon: "img/icons/aws.svg", logo: "img/stack/aws.webp" },
    { name: "Git", icon: "img/icons/git.svg", logo: "img/stack/git.webp" },
    { name: "GitHub", icon: "img/icons/github.svg", logo: "img/stack/github.webp" },
    { name: "GitLab", icon: "img/icons/gitlab.svg", logo: "img/stack/gitlab.webp" },
    { name: "Bitbucket", icon: "img/icons/bitbucket.svg", logo: "img/stack/bitbucket.webp" },
    { name: "Figma", icon: "img/icons/figma.svg", logo: "img/stack/figma.webp" },
    { name: "Jira", icon: "img/icons/jira.svg", logo: "img/stack/jira.webp" },
    { name: "Trello", icon: "img/icons/trello.svg", logo: "img/stack/trello.webp" }
  ],

  // Nhóm kỹ năng (hiện dạng chữ dưới carousel và trong CV)
  skills: [
    { group: "Frontend", items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "Sass", "HTML5 / CSS3"] },
    { group: "Backend", items: ["Node.js", "NestJS", "Express"] },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "CouchDB"] },
    { group: "Cloud & Tools", items: ["AWS", "Git", "GitHub", "GitLab", "Bitbucket"] },
    { group: "Product & Design", items: ["Figma", "Jira", "Trello", "UI/UX"] }
  ],

  // TODO: thay bằng kinh nghiệm thật (công ty, thời gian, thành tích có số liệu)
  experience: [
    {
      company: "Company A (TODO)",
      role: "Senior Frontend Developer",
      location: "Hanoi",
      start: "2023",
      end: "Present",
      achievements: [
        "TODO: Led the rebuild of the customer web app; Lighthouse score from 52 to 96.",
        "TODO: Cut page load time by 60% with code splitting and image optimisation.",
        "TODO: Shipped features used by 100K+ monthly active users."
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS"]
    },
    {
      company: "Company B (TODO)",
      role: "Web Developer",
      location: "Hanoi",
      start: "2019",
      end: "2023",
      achievements: [
        "TODO: Delivered 15+ client projects for customers in Korea and Europe.",
        "TODO: Built a reusable UI library that cut new-page delivery time by 40%."
      ],
      stack: ["React", "Node.js", "MongoDB"]
    }
  ],

  // TODO: thêm `metrics` (số users, traffic, % tối ưu...) và `year` cho từng dự án
  projects: [
    {
      name: "World Burger",
      category: "E-commerce website",
      year: "",
      role: "Frontend developer",
      image: "img/worldburger.webp",
      summary: "Brand and ordering website for a hamburger chain in Korea, built for rich motion and eye-catching effects.",
      description: "TODO: Mô tả dài về dự án: bối cảnh, bài toán, giải pháp và kết quả.",
      highlights: ["TODO: Việc anh đã làm, kèm con số (vd: giảm 40% thời gian tải trang)."],
      client: "World Burger (Korea)",
      period: "",
      team: "",
      metrics: [],
      stack: ["React", "Animation"],
      link: "https://www.worldburger.co.kr/",
      repo: "",
      type: "company",
      cv: true
    },
    {
      name: "Salesbox CRM",
      category: "CRM web app",
      year: "",
      role: "Web developer",
      image: "img/salesbox.webp",
      summary: "CRM for managing customers, products and orders, for System AB, a software company from Stockholm, Sweden.",
      metrics: [],
      stack: ["React", "TypeScript"],
      link: "",
      repo: "",
      type: "company",
      cv: true
    },
    {
      name: "Purr Fund",
      category: "Web3 app",
      year: "",
      role: "Frontend developer",
      image: "img/purrfund.webp",
      summary: "The first decentralised launchpad and launchpool for NFTs.",
      metrics: [],
      stack: ["React", "Web3"],
      link: "",
      repo: "",
      type: "company",
      cv: true
    },
    {
      name: "SeaGate Fund",
      category: "Web3 app",
      year: "",
      role: "Frontend developer",
      image: "img/seagate.webp",
      summary: "A fair, trusted ICO and IDO launchpad that kick-starts Web3 projects on emerging networks.",
      metrics: [],
      stack: ["React", "Web3"],
      link: "",
      repo: "",
      type: "company",
      cv: false
    },
    {
      name: "Financial Risk Management",
      category: "Enterprise software",
      year: "",
      role: "Web developer",
      image: "img/financialrisk.webp",
      summary: "Risk management platform built with capital-markets experts and mathematicians.",
      metrics: [],
      stack: ["React", "TypeScript"],
      link: "",
      repo: "",
      type: "company",
      cv: true
    },
    {
      name: "H-Scan",
      category: "Healthcare",
      year: "",
      role: "Web developer",
      image: "img/hscan.webp",
      summary: "Lifetime personal storage for medical images: view scans anytime, anywhere, without CDs.",
      metrics: [],
      stack: ["React", "Node.js"],
      link: "",
      repo: "",
      type: "company",
      cv: false
    }
  ],

  // TODO: thay bằng học vấn thật
  education: [
    {
      school: "University Name (TODO)",
      degree: "B.Sc. in Information Technology",
      location: "Hanoi",
      start: "2017",
      end: "2021",
      note: ""
    }
  ],

  certifications: [],

  languages: ["Vietnamese (native)", "English (professional working proficiency)"]
};
