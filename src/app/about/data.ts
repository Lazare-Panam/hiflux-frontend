// About page content. Everything about the manufacturer comes from HIFLUX's
// official English site (hiflux.net, About Hiflux and R&D Center pages,
// checked Dec 2026): Overview, History, Equipments, Global Network, Main
// Clients, Video. Photos are HIFLUX's own, copied to our blob.

export const B = "https://pblol2.blob.core.windows.net/hiflux/hiflux-net";
export const VIDEO = "https://pblol2.blob.core.windows.net/hiflux/Homepage";
export const SOURCE = "https://hiflux.net/theme/basic/html/company/01.php";

export const HERO_FACTS = [
  { value: "2010", label: "HIFLUX Founded In Daejeon" },
  { value: "150,000", label: "Psi Top Working Pressure" },
  { value: "13", label: "Patents Registered Since 2012" },
  { value: "12", label: "Countries With HIFLUX Partners" },
];

/** Overview table on hiflux.net. */
export const PROFILE = [
  { label: "Company", value: "HIFLUX Co., Ltd." },
  { label: "CEO", value: "Kim Hyeon Hyo" },
  { label: "Established", value: "26 May 2010" },
  { label: "Headquarters & Factory", value: "Daedeok Techno Valley, Yuseong-gu, Daejeon, Republic of Korea" },
  { label: "Business Area", value: "High pressure valves, hydraulic equipment, pumps" },
];

export const CEO_QUOTE = "We will enhance corporate value by enhancing quality competitiveness and strengthening internal stability.";

/** HIFLUX's three core values (Overview page). */
export const CORE_VALUES = [
  { key: "service", title: "Service", text: "Teamwork and a proactive attitude to every customer, with efficient and punctual delivery." },
  { key: "quality", title: "Quality", text: "Needle and check valves refined to world-class level, with thorough factory inspection." },
  { key: "performance", title: "Performance", text: "Steady research and investment in plant and equipment to lead in high pressure technology." },
];

/** Selected entries from HIFLUX's History page. */
export const TIMELINE: { year: string; title: string; items: string[] }[] = [
  { year: "2010", title: "HIFLUX Is Founded", items: ["Company established in Daejeon, May 2010", "First expos: KOREA CHEM, NANO KOREA, Tech-Petro Asia"] },
  { year: "2012", title: "First Patent", items: ["Handle structure for needle valves patented"] },
  { year: "2013", title: "ISO Certified", items: ["ISO 9001 and ISO 14001 certification", "HIFLUX trademark registered"] },
  { year: "2014", title: "Research Institute & OEM", items: ["Annexed research institute established", "OEM supply to global waterjet pump makers in Austria and China"] },
  { year: "2015", title: "Range Expands", items: ["Factory-set and field-adjustable relief valves", "20,000 psi 1\" needle valve, 9/16\" ball valve, manifold blocks"] },
  { year: "2016", title: "Oil & Gas Valves", items: ["Double block & bleed valve (20,000 psi)", "Bleed valve and wellhead gauge valve", "2-way and 3-way trunnion ball valves"] },
  { year: "2018", title: "New Headquarters", items: ["Head office and factory move to Daedeok Techno Valley", "CE certification and venture company certification"] },
  { year: "2019", title: "Into Hydrogen", items: ["Joins KHIA to localise hydrogen valve fittings", "R&D on 1,000 bar fittings for 700 bar refuelling stations"] },
  { year: "2020", title: "Specialist Recognition", items: ["Confirmed as a materials, parts and equipment specialist company", "Patents for high temperature taper seal valve and stem carrier"] },
  { year: "2021", title: "Double-Sealed Check Valve", items: ["Wide-pressure double sealing check valve patented", "Commendation award from Korea Gas Safety Corporation"] },
  { year: "2022", title: "Air Operated BPR", items: ["Air operated back pressure regulators, 10,000 and 20,000 psi", "ENTECH Vietnam expo"] },
  { year: "2023", title: "KS Certified For Hydrogen", items: ["KS certification for hydrogen station needle valves (KGS-23-0003)", "ISO 45001 certification", "Selected as a Small Hidden Champion"] },
  { year: "2024", title: "Hydrogen Company", items: ["Selected as a hydrogen company by the Ministry of Trade, Industry and Energy", "Pneumatic actuator ball valve developed"] },
  { year: "2025", title: "Global Leading Company", items: ["Global Leading Company 1000+ certificate", "KC certification for high pressure gas relief valves", "Small air diaphragm pump developed"] },
];

/** HIFLUX's five departments (Overview > Organization), shown as the path an order takes. */
export const PROCESS = [
  { key: "design", title: "Design", text: "User-friendly designs that keep material cost down and productivity up." },
  { key: "material", title: "Material", text: "Good quality components and stock, sourced at the right cost." },
  { key: "machining", title: "Machining", text: "CNC and machining centres for precision parts, with lathes and mills for urgent work." },
  { key: "assembly", title: "Assembly & Inspection", text: "Minimal defects, thorough factory inspection and quick delivery." },
  { key: "sales", title: "Sales & Support", text: "Customer relationships, new markets and partners worldwide." },
];

/** Equipments page. */
export const EQUIPMENT = [
  "CNC Lathes",
  "Machining Centres (MCT)",
  "Universal Lathe",
  "Universal Milling",
  "Machine Saw",
  "Sanding Machine",
  "Laser Marking (2 Machines)",
  "Rockwell Hardness Tester",
  "Vacuum Packaging",
  "Product & Tube Storage",
];

export const FACTORY_PHOTOS = ["factory-01", "factory-03", "factory-04", "factory-06", "factory-07", "factory-08"].map((f) => `${B}/factory/${f}.jpg`);
export const LAB_PHOTOS = ["lab-test-04", "lab-test-05", "lab-test-07", "lab-test-12"].map((f) => `${B}/lab/${f}.jpg`);

/** Selected patents from the History page. */
export const PATENTS = [
  { no: "10-2290368", title: "Double sealing check valve for wide pressure", year: "2021" },
  { no: "10-2640402", title: "Check valve type high pressure needle valve", year: "2024" },
  { no: "10-2544435", title: "High pressure needle valve with reduced outlet resistance", year: "2023" },
  { no: "10-2136732", title: "High temperature high pressure valve with taper seal", year: "2020" },
  { no: "10-2225407", title: "High pressure valve with flow control and on/off function", year: "2021" },
  { no: "10-2899778", title: "Actuator with indicator", year: "2025" },
];

/** Main Clients page, by group. */
export const CLIENTS = [
  { group: "Industry", names: ["Samsung Electro-Mechanics", "Samsung Heavy Industries", "LG Chem", "Hanwha Chemical", "Doosan Heavy Industries", "Hyundai Heavy Industries", "IMI plc", "DS Waterjet"] },
  { group: "Research Institutes", names: ["KAIST", "KIST", "KAERI", "KIER", "KIMM", "KRICT", "ETRI", "KEPRI"] },
  { group: "Universities", names: ["Seoul National University", "Korea University", "Pusan National University", "Sungkyunkwan University", "Kyung Hee University", "Chungnam National University"] },
];

/** Global Network page, plus Hiflux UK. */
export const NETWORK = [
  { country: "United Kingdom", flag: "🇬🇧", us: true },
  { country: "Germany", flag: "🇩🇪" },
  { country: "France", flag: "🇫🇷" },
  { country: "Spain", flag: "🇪🇸" },
  { country: "Belgium", flag: "🇧🇪" },
  { country: "Luxembourg", flag: "🇱🇺" },
  { country: "Switzerland", flag: "🇨🇭" },
  { country: "Russia", flag: "🇷🇺" },
  { country: "India", flag: "🇮🇳" },
  { country: "China", flag: "🇨🇳" },
  { country: "Singapore", flag: "🇸🇬" },
  { country: "Brazil", flag: "🇧🇷" },
];

export const EXPO_PHOTOS = [
  { src: `${B}/feature/expo-booth-wide.jpg`, alt: "HIFLUX stand with valves and fittings on display" },
  { src: `${B}/exhibitions/expo-02.jpg`, alt: "HIFLUX stand in the Korea pavilion" },
  { src: `${B}/exhibitions/expo-03.jpg`, alt: "Visitors at the HIFLUX stand" },
  { src: `${B}/feature/world-hydrogen-expo-booth-wide.jpg`, alt: "HIFLUX team talking to visitors at World Hydrogen Expo" },
];

export const EXPOS = ["H2 MEET", "NANO KOREA", "COPHEX", "Valve World Americas", "Valve World Asia", "OFFSHORE KOREA", "K-BATTERY SHOW", "ENTECH Vietnam", "China International Hydrogen Energy Expo", "Environment & Energy Tech"];
