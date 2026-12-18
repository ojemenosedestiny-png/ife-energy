/**
 * Site-wide content. Anything in [SQUARE BRACKETS] is a placeholder
 * waiting for real information from the Ifé Energy team.
 */

export const site = {
  name: "Ifé Energy",
  tagline: "Energy Always & Everywhere.",
  url: "https://ifeenergy.com",
  description:
    "Solar power stations and systems for homes, schools, businesses and the communities the grid left behind. Woman-led, youth-led Nigerian solar engineering.",
  phone: "+234 903 477 4146",
  email: "support@ifeenergy.com",
  hours: "Monday–Friday, 8:30–17:00",
  /** International format, digits only, e.g. 2348012345678 */
  whatsapp: "2349034774146",
  socials: {
    instagram: "[INSTAGRAM URL]",
    linkedin: "[LINKEDIN URL]",
    x: "[X URL]",
    facebook: "[FACEBOOK URL]",
    youtube: "[YOUTUBE URL]",
  },
};

export function whatsappLink(message = "Hello Ifé Energy, I'd like to know more about your solar products.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Solutions", href: "/solutions" },
  { label: "Our Impact", href: "/impact" },
  { label: "Solar Café", href: "/solar-cafe" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export type CategoryIcon = "station" | "panel" | "inverter" | "battery" | "light" | "kit";

export const categories: { slug: string; name: string; icon: CategoryIcon; image?: string; photo?: boolean }[] = [
  { slug: "power-stations", name: "Power Stations", icon: "station", image: "/images/station-orange.webp" },
  { slug: "solar-panels", name: "Solar Panels", icon: "panel" },
  { slug: "inverters", name: "Inverters", icon: "inverter", image: "/images/inverter-wall.webp", photo: true },
  { slug: "batteries", name: "Batteries", icon: "battery" },
  { slug: "lights-power-banks", name: "Solar Lights & Power Banks", icon: "light" },
  { slug: "solar-kits", name: "Complete Solar Kits", icon: "kit" },
];

export type Product = {
  id: string;
  slug: string;
  name: string;
  capacity: string;
  price: string; // display placeholder until real prices are supplied
  /** Real price in naira. Set this to enable totals and Paystack checkout. */
  priceNGN?: number;
  description: string;
  gallery: { src: string; alt: string }[];
  /** Shows the "see inside" exploded animation on the product page. */
  exploded?: boolean;
  category: string;
  image: string;
  alt: string;
  badge?: string;
  highlights: string[];
};

export const products: Product[] = [
  {
    id: "ps-orange",
    slug: "orange-power-station",
    name: "[NAME]",
    capacity: "[CAPACITY]",
    price: "[PRICE]",
    category: "Power Stations",
    image: "/images/station-orange.webp",
    alt: "Ifé portable power station in orange with digital battery display and carry strap",
    badge: "Portable",
    highlights: ["Digital battery display", "Shoulder strap", "[KEY FEATURE]"],
    description: "[PRODUCT DESCRIPTION — what it powers, how long it runs and how it charges.]",
    gallery: [
      { src: "/images/station-orange.webp", alt: "Ifé orange portable power station, front view" },
      { src: "/images/woman-orange.webp", alt: "Woman holding the orange Ifé power station" },
      { src: "/images/students.webp", alt: "Students using Ifé power stations at school" },
    ],
    exploded: true,
  },
  {
    id: "ps-red",
    slug: "red-white-power-station",
    name: "[NAME]",
    capacity: "[CAPACITY]",
    price: "[PRICE]",
    category: "Power Stations",
    image: "/images/station-red.webp",
    alt: "Ifé red and white power station with AC socket, two USB ports and LCD display",
    badge: "AC + USB",
    highlights: ["AC socket", "2 × USB ports", "LCD display"],
    description: "[PRODUCT DESCRIPTION — what it powers, how long it runs and how it charges.]",
    gallery: [
      { src: "/images/station-red.webp", alt: "Ifé red and white power station with AC socket and USB ports" },
      { src: "/images/students.webp", alt: "Students using Ifé power stations at school" },
    ],
  },
];

export const impact = [
  { value: 10, suffix: "+", label: "Homes powered" },
  { value: 20, suffix: "+", label: "Children studying after dark" },
  { value: 200, suffix: "+", label: "Beneficiaries" },
  { value: 300, suffix: "+", label: "Women & girls trained" },
  { value: 780, suffix: " kg", label: "CO₂ avoided in our first month" },
];

export const recognition = [
  "Youth4Climate & UNDP 2026",
  "Anzisha Prize 2025",
  "All On TIEC 3.0 Top 10",
  "Forbes Africa 25 Under 25",
  "WIMBIZ & All On Impact Award",
];

export const partners = ["PIND Foundation", "PetFeb", "Mastercard Foundation", "UNDP"];

export const articles = [
  {
    slug: "light-up-lives-ilaje",
    tag: "Impact",
    date: "[DATE]",
    title: "Light Up Lives: one year of solar power in Odunbeeku and Ogungbeje",
    excerpt: "[EXCERPT — what changed for the two fishing communities since the mini-grid went live.]",
    image: "/images/students.webp",
    cover: true,
    alt: "Students at a school table exploring Ifé power stations",
  },
  {
    slug: "choosing-a-power-station",
    tag: "Guides",
    date: "[DATE]",
    title: "How to choose the right power station for your home",
    excerpt: "[EXCERPT — capacity, outputs and what you actually need to run.]",
    image: "/images/station-red.webp",
    alt: "Red and white Ifé power station",
  },
  {
    slug: "solar-cafe-aust",
    tag: "Campus",
    date: "[DATE]",
    title: "Solar Café: building and testing Campus Slate at AUST Abuja",
    excerpt: "[EXCERPT — notes from the campus pilot with 3 Campus Slate units.]",
    image: "/images/woman-orange.webp",
    alt: "Smiling woman holding an orange Ifé power station",
  },
];

/** Founder story — wording taken from ifeenergy.com/about */
export const founder = {
  name: "Christianah Madu",
  role: "CEO & Founder",
  photo: "/images/founder-christianah-madu.webp",
  headline: "At 16, Christianah Madu found solar. At 19, she founded PrimeVolts.",
  story:
    "Christianah grew up where the power went out more than it stayed on. Her mother lost her business to constant outages, and Christianah couldn't study at night. At 16, a summer bootcamp run by the Bemore foundation showed her solar, and she found her purpose.",
  bio: "Her work through PrimeVolts includes solar projects for homes and healthcare facilities, with initiatives such as Energy for Health bringing reliable electricity to medical centres. Alongside this work, she mentors and trains girls and women in solar technology and climate awareness, helping them build skills and find their place in STEM and the energy sector.",
  journey: [
    { when: "Age 16", what: "Discovers solar at the Bemore Summer Bootcamp." },
    { when: "2022 · age 19", what: "Founds PrimeVolts Solar." },
    { when: "Age 20", what: "Becomes a COREN-certified engineer." },
    { when: "2023–2025", what: "Trains 300+ women and girls in solar skills, with partner organisations." },
    { when: "2025", what: "Builds the 20 kWp Light Up Lives mini-grid in Ilaje, Ondo State. Top 10 in the All On TIEC challenge with the Solar Café." },
    { when: "2026", what: "Builds 3 Campus Slate units. Awarded in the Youth4Climate Call for Solutions. PrimeVolts becomes part of Ifé Energy." },
  ],
  mission: "Dependable, clean power for the people the grid left behind: coastal communities, students and small businesses.",
  vision: "To be the MTN for energy access in Africa.",
};

export function formatPrice(p: Pick<Product, "price" | "priceNGN">) {
  return p.priceNGN != null ? `₦${p.priceNGN.toLocaleString("en-NG")}` : `₦${p.price}`;
}

/** Spec rows for the product page. Fill in from the datasheet; never guess. */
export const specRows = [
  ["Battery capacity", "[CAPACITY]"],
  ["Battery chemistry", "[BATTERY TYPE]"],
  ["Rated AC output", "[AC OUTPUT]"],
  ["Outputs", "[AC / USB / DC PORTS]"],
  ["Solar input", "[SOLAR INPUT]"],
  ["Charge time", "[CHARGE TIME]"],
  ["Weight", "[WEIGHT]"],
  ["Warranty", "[WARRANTY PERIOD]"],
];

export const solutions = [
  {
    id: "homes",
    kicker: "For families",
    title: "Homes",
    text: "Keep the lights, fans, fridge and phones running through every outage, without generator noise or fuel runs.",
    points: ["Portable power stations for rooms and essentials", "Rooftop solar and battery systems for the whole home", "Installed, monitored and maintained by our engineers"],
    image: "/images/house-solar.webp",
    alt: "A home at dusk with solar panels on the roof",
  },
  {
    id: "businesses",
    kicker: "For shops & SMEs",
    title: "Shops & Businesses",
    text: "Stay open when the grid goes off. Power POS terminals, cold rooms, salons, workshops and offices on clean, quiet energy.",
    points: ["Systems sized to your equipment and opening hours", "Cut what you spend on diesel and petrol", "Maintenance plans so downtime stays low"],
    image: "/images/inverter-wall.webp",
    alt: "Wall-mounted solar inverter with neat cabling beside a distribution board",
  },
  {
    id: "institutions",
    kicker: "For schools & campuses",
    title: "Schools & Campuses",
    text: "Reliable power for classrooms, labs, hostels and study spaces, so learning doesn't stop when the grid does.",
    points: ["Classroom, lab and hostel systems", "Solar Café study and charging hubs", "Hands-on solar training for students"],
    image: "/images/students.webp",
    alt: "Students at a school table exploring Ifé power stations",
  },
  {
    id: "health",
    kicker: "Energy for Health",
    title: "Health Facilities",
    text: "Dependable electricity for clinics and medical centres: lights for night deliveries, cold storage for vaccines, power for equipment.",
    points: ["Backup for critical loads", "Remote monitoring", "Built on our Energy for Health work"],
    image: "/images/roof-install.webp",
    alt: "Ifé engineers in safety vests installing solar panels on a red roof",
  },
  {
    id: "communities",
    kicker: "Mini-grids",
    title: "Communities",
    text: "Mini-grids for communities the national grid has left behind, like our 20 kWp Light Up Lives grid in Ilaje, Ondo State.",
    points: ["Community-scale solar mini-grids", "Pay-as-you-go access [CONFIRM]", "Local technicians trained to run them"],
    image: "/images/light-up-lives.webp",
    alt: "A woman in a Light Up Lives shirt celebrating beside the community mini-grid's solar panels",
  },
];

export const process = [
  { title: "Talk to an engineer", text: "Tell us what you want to power, by call, WhatsApp or the form." },
  { title: "Site assessment", text: "We check your loads, roof and space, in person or from photos." },
  { title: "Design & quote", text: "A system sized to your needs, with a clear quote. No upselling." },
  { title: "Installation", text: "Our own team installs it, tests it and shows you how it works." },
  { title: "Monitoring & care", text: "We keep an eye on your system and come back to service it." },
];

export const nigerianStates = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu",
  "FCT (Abuja)", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo",
  "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];
