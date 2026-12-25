/* =====================================================================
   VIGOHOME 营销站 · 中央配置
   所有品牌 / 联系 / 社媒 / 直播 / 24品类(含实拍图) / 工程案例 / 客户案例
   集中在此文件，上线前只需改这里，全站自动同步。
   ===================================================================== */
window.VIGO = {
  brand: {
    name: "VIGOHOME",
    cn: "未来住家",
    tagline: "One-Stop Building Material Solutions",
    since: 2004,
    city: "Foshan, China",
    claim: "Design, source and furnish an entire project from one accountable supplier."
  },

  contact: {
    email: "chenhuifang@vigohomegroup.com",
    phones: ["+86 757 86163988", "+86 757 86180899"],
    whatsappNumber: "8618098163459",
    whatsappDisplay: "+86 180 9816 3459",
    hours: "Mon–Sun 9:00–18:00 (China Time, GMT+8)",
    hq: "Jihua 4th Road, Shiwan, Chancheng District, Foshan, Guangdong, China.",
    showroom: "No. 108, Block C, Building 11, Yimeijia Sanitary Ware World, Foshan, China.",
    nav: "VIGOHOME Future Living Hall 3 (Engineering Center)"
  },

  stats: [
    { n: "2004",   l: "Founded in Foshan, China" },
    { n: "30,000 m²", l: "Building-materials showroom mall" },
    { n: "100,000 m²", l: "Warehouse with processing & logistics" },
    { n: "24",     l: "Product categories under one roof" }
  ],

  /* 社媒渠道。verified=false 为「待核实」占位，上线前替换为真实主页。 */
  social: [
    { name: "WhatsApp",  handle: "+86 180 9816 3459", url: "https://wa.me/8618098163459",                 icon: "whatsapp",  verified: true,  note: "Fastest response · support online" },
    { name: "Instagram", handle: "@vigohomegroup",     url: "https://www.instagram.com/vigohomegroup",     icon: "instagram", verified: true,  note: "Project & product photography" },
    { name: "Facebook",  handle: "VIGOHOME",           url: "https://www.facebook.com/share/19xJPKcM5B/",  icon: "facebook",  verified: true,  note: "Company news & live streams" },
    { name: "YouTube",   handle: "@vigohome",          url: "https://www.youtube.com/@vigohome",           icon: "youtube",   verified: false, note: "21 engineering documentaries" },
    { name: "TikTok",    handle: "@vigohomegroup",     url: "https://www.tiktok.com/@vigohomegroup",       icon: "tiktok",    verified: false, note: "Short-form project reels" },
    { name: "LinkedIn",  handle: "VIGOHOME",           url: "https://www.linkedin.com/company/vigohome",   icon: "linkedin",  verified: false, note: "B2B sourcing & partnerships" },
    { name: "X / Twitter", handle: "@vigohomegroup",   url: "https://x.com/vigohomegroup",                 icon: "twitter",   verified: false, note: "Industry updates" },
    { name: "Pinterest", handle: "@vigohomegroup",     url: "https://www.pinterest.com/vigohomegroup",     icon: "pinterest", verified: false, note: "Inspiration & showroom galleries" }
  ],

  /* 网络直播入口 */
  live: [
    { name: "YouTube Live",  icon: "youtube",   url: "https://www.youtube.com/@vigohome/streams",         desc: "Showroom tours · Canton Fair · factory process",  tag: "Global buyers" },
    { name: "Facebook Live", icon: "facebook",  url: "https://www.facebook.com/share/19xJPKcM5B/",         desc: "Factory behind-the-scenes · shipping & visits",     tag: "Real-time" },
    { name: "Instagram Live", icon: "instagram", url: "https://www.instagram.com/vigohomegroup",           desc: "Product spotlights · designer Q&A · reveals",       tag: "Frequent" },
    { name: "TikTok Live",   icon: "tiktok",    url: "https://www.tiktok.com/@vigohomegroup",              desc: "Project reveals · live short-form Q&A",             tag: "Short-form" }
  ],

  /* ============ 24 大品类（真实分类 + 官网实拍图） ============ */
  categories: [
    { cate: "Structure & Exterior", items: [
      { name: "Basic Building Materials", img: "assets/img/products/p-basic-building-materials.webp", desc: "Cement, steel, timber & structural supplies." },
      { name: "Windows & Doors",         img: "assets/img/products/p-doors-windows.webp",         desc: "Aluminium & uPVC windows, doors & glazing." },
      { name: "Curtain Wall",            img: "assets/img/products/p-curtain-wall.webp",          desc: "Glass curtain wall facades for commercial projects." },
      { name: "Metal & Glass",           img: "assets/img/products/p-metal-glass.webp",           desc: "Stainless steel & decorative glass products." },
      { name: "Stairs & Elevators",      img: "assets/img/products/p-stairs-elevators.webp",      desc: "Staircase & elevator finishes." }
    ]},
    { cate: "Stone & Tile", items: [
      { name: "Marble & Granite",  img: "assets/img/products/p-marble-granite.webp",  desc: "Marble & granite slabs, cut-to-size." },
      { name: "Ceramic Tiles",     img: "assets/img/products/p-ceramic-tiles.webp",   desc: "Porcelain, wall & mosaic tiles." },
      { name: "Flooring",          img: "assets/img/products/p-flooring.webp",        desc: "Wood, SPC & laminate flooring." },
      { name: "Wall Coverings",    img: "assets/img/products/p-wall-coverings.webp",  desc: "Wall panels & decorative coverings." },
      { name: "Ceiling",           img: "assets/img/products/p-ceiling.webp",         desc: "Suspended ceiling systems." }
    ]},
    { cate: "Interior & Kitchen", items: [
      { name: "Bathroom / Sanitary Ware", img: "assets/img/products/p-bathroom.webp",        desc: "Toilets, basins, bathtubs & showers." },
      { name: "Kitchen & Wardrobe",       img: "assets/img/products/p-cupboard-kitchen.webp", desc: "Kitchen cabinets & wardrobes." },
      { name: "Furniture",                img: "assets/img/products/p-furniture.webp",       desc: "Furniture collections for every room." },
      { name: "Furnishing",               img: "assets/img/products/p-furnishing.webp",      desc: "Curtains, carpets & soft fabrics." },
      { name: "Lighting",                 img: "assets/img/products/p-lighting.webp",        desc: "Decorative & technical lighting." }
    ]},
    { cate: "Systems & Smart", items: [
      { name: "Appliance",          img: "assets/img/products/p-appliance.webp",          desc: "Kitchen & household appliances." },
      { name: "HVAC & Ventilation", img: "assets/img/products/p-hvac.webp",               desc: "Heating, cooling & ventilation systems." },
      { name: "Solar & Electrical", img: "assets/img/products/p-solar-electrical.webp",   desc: "Solar & electrical equipment." },
      { name: "Smart Home",         img: "assets/img/products/p-smart-home.webp",         desc: "Home automation & control systems." },
      { name: "Audio & Video",      img: "assets/img/products/p-audio-video.webp",        desc: "Audio & video equipment." }
    ]},
    { cate: "Specialized", items: [
      { name: "Hotel Supplies",        img: "assets/img/products/p-hotel-supplies.webp", desc: "Hotel interiors & supplies." },
      { name: "Mobile Home / Prefab",  img: "assets/img/products/p-mobile-home.webp",   desc: "Prefab & modular mobile homes." },
      { name: "Signage & Exhibition",  img: "assets/img/products/p-signage.webp",       desc: "Signage & exhibition displays." },
      { name: "Infrastructure Tools",  img: "assets/img/products/p-tools.webp",         desc: "Site tools & installation equipment." }
    ]}
  ],

  /* ============ 工程案例（官网项目实拍图） ============ */
  projects: [
    { name: "Private Villa, Tanzania",  place: "Tanzania",  type: "Residential", img: "assets/img/projects/project-tanzania-villa.webp",       desc: "Room-by-room villa material package — delivered and installed end-to-end." },
    { name: "Prince Mountain Club",     place: "Silver Bay Resort", type: "Resort", img: "assets/img/projects/project-prince-mountain-club.webp", desc: "Club & resort interior finishes for Silver Bay Resort." },
    { name: "Gate of Silver Bay Resort", place: "Resort",    type: "Resort",      img: "assets/img/projects/project-silver-bay-gate.webp",      desc: "Signature entrance gate fabrication & material supply." },
    { name: "Hotel Project",            place: "—",          type: "Hospitality", img: "assets/img/projects/project-hotel.webp",                desc: "Full hotel building-material supply and fit-out." },
    { name: "Club & Resort Interior",   place: "—",          type: "Resort",      img: "assets/img/projects/project-club.webp",                desc: "Interior materials for clubs and resort spaces." },
    { name: "Commercial Building",      place: "—",          type: "Commercial",  img: "assets/img/projects/project-commercial.webp",          desc: "Facades, glazing & bulk material supply." },
    { name: "Medical Building",         place: "—",          type: "Institutional", img: "assets/img/projects/project-medical.webp",             desc: "Materials for healthcare facilities." },
    { name: "Educational Building",     place: "—",          type: "Institutional", img: "assets/img/projects/project-education.webp",           desc: "Materials for schools and campuses." },
    { name: "Modern Residential Villa", place: "—",          type: "Residential", img: "assets/img/projects/project-villa.webp",                desc: "Rendered modern villa — full-house material package." }
  ],

  /* ============ 客户案例（客户见证视频 + 实拍） ============ */
  clients: [
    { name: "Senegal Client Trust Story", place: "Senegal",       img: "assets/img/clients/client-senegal.webp", quote: "Prefab building testimonial — real trust, delivered across continents." },
    { name: "Dammam Möbius Strip Landmark", place: "Saudi Arabia", img: "assets/img/clients/client-dammam.jpg",  quote: "22m Möbius strip landmark sculpture — engineering & fabrication." },
    { name: "Kuwait Project Interview",   place: "Kuwait",        img: "assets/img/clients/client-kuwait.jpg",  quote: "Real feedback from a long-term one-stop building solutions client." },
    { name: "Russia Client Interview",    place: "Russia",        img: "assets/img/clients/client-russia.jpg",  quote: "10+ years of trusted partnership — client voices." }
  ],

  /* 国际买家到访展厅实拍（客户图墙） */
  buyers: [
    "assets/img/clients/buyer-1.webp",  "assets/img/clients/buyer-2.webp",  "assets/img/clients/buyer-3.webp",
    "assets/img/clients/buyer-4.webp",  "assets/img/clients/buyer-5.webp",  "assets/img/clients/buyer-6.webp",
    "assets/img/clients/buyer-7.webp",  "assets/img/clients/buyer-8.webp",  "assets/img/clients/buyer-9.webp",
    "assets/img/clients/buyer-10.webp", "assets/img/clients/buyer-11.webp", "assets/img/clients/buyer-12.webp",
    "assets/img/clients/buyer-13.webp", "assets/img/clients/buyer-14.webp", "assets/img/clients/buyer-15.webp",
    "assets/img/clients/buyer-16.webp", "assets/img/clients/buyer-17.webp", "assets/img/clients/buyer-18.webp"
  ],

  /* 项目类型 */
  projectTypes: ["Villas", "Hotels", "Resorts & Clubs", "Commercial", "Prefab / Modular", "Other"],

  /* 文字见证（首页短引语） */
  testimonials: [
    { text: "VIGOHOME handled our entire villa package — tiles, doors, cabinetry and stone — in three consolidated containers. One supplier, zero coordination headaches.", who: "Villa Developer", where: "USA" },
    { text: "Ten years of trust. They pre-select samples from our drawings before we even land in Foshan. That saves us a full week every trip.", who: "Import Partner", where: "Russia" },
    { text: "From the Dammam landmark sculpture to full fit-outs, their engineering team delivers on time and on spec.", who: "Project Owner", where: "Saudi Arabia" },
    { text: "The Canton Fair live walks and WhatsApp support made it easy to shortlist suppliers remotely before our visit.", who: "Procurement Lead", where: "Senegal" }
  ]
};
