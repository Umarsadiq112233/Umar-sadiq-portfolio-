// All values are carried over from lib/constants/app_data.dart (the original Flutter portfolio),
// plus the facts you supplied in your brief (title, Bull Fitness, extra skills).

export const profile = {
  name: "Umar Sadiq",
  title: "Flutter and Mobile App Developer",
  subtitle: "Android and iOS",
  bio1: "I am a passionate Software Engineer with over 2 years of experience in building mobile and web applications. My specialty lies in Flutter development, creating seamless and high-performing user experiences.",
  bio2: "I love solving complex problems and turning ideas into reality through elegant code. When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge with the developer community.",
  email: "umarsadiq27041501@gmail.com",
  phone: "+923348934034",
  location: "Islamabad, Pakistan",
  github: "https://github.com/Umarsadiq112233",
  linkedin: "https://www.linkedin.com/in/umar-sadiq-flutter-developer",
  whatsapp: "https://wa.me/923348934034",
  whatsappDisplay: "+92 334 8934034",
  photo: "/umar-sadiq.webp",
  publishedApp: "Bull Fitness",
};

export const emailJs = {
  serviceId: "service_9xzwfme",
  templateId: "template_9i7o4sr",
  publicKey: "au94azvypYDxS3_cb",
};

export const experience = [
  { title: "Senior Flutter Developer", company: "Quant Aeonix", period: "2026 - Present" },
  { title: "Mobile App Developer", company: "Hera", period: "2025 - 2025" },
  { title: "Flutter Developer", company: "DeveloperHub (Remote)", period: "2025 - 2025" },
];

export const skills = [
  "Flutter",
  "Dart",
  "Firebase",
  "Supabase",
  "Node.js",
  "Next.js",
  "Express",
  "React",
  "TypeScript",
  "SQL",
  "MongoDB",
  "Git",
  "REST APIs",
  "UI/UX",
  "JavaScript",
  "HTML",
  "CSS",
];

export interface Project {
  title: string;
  description: string;
  image: string;
  link?: string;
  tags: string[];
}

const gh = "https://github.com/Umarsadiq112233/";

// First 9 are shown by default; the rest sit behind "View More".
// Images: real screenshots where the project had one, generated app-screen mockups otherwise.
export const projects: Project[] = [
  {
    title: "Bull Fitness",
    description: "Iron Bull Fitness: a fitness tracking app for workouts, video training, nutrition, goals and daily activity. Published on the App Store.",
    image: "/projects/bull-fitness.webp",
    tags: ["Flutter", "Firebase", "Fitness", "App Store"],
  },
  {
    title: "FitNova",
    description: "A wellness app with workouts, guided meditation and breathing, recipes, challenges with a leaderboard, chat and premium upgrade.",
    image: "/projects/fitnova.webp",
    tags: ["Flutter", "Firebase", "Wellness"],
  },
  {
    title: "Azana Sculpt",
    description: "A coaching app where coaches manage clients, programs, workouts, meals, schedules, chat and client transformations.",
    image: "/projects/azana-sculpt.webp",
    tags: ["Flutter", "Firebase", "Coaching"],
  },
  {
    title: "JC (FitJessie)",
    description: "A fitness app with workout videos, nutrition content, sleep and meditation, achievements and profile, managed from an admin panel.",
    image: "/projects/jc.webp",
    tags: ["Flutter", "Firebase", "Fitness"],
  },
  {
    title: "United Union Bank",
    description: "A modern banking app (GreenBank) with send, request, donate, exchange and invest actions, plus impact tracking for the real-world effect of transactions.",
    image: "/projects/united-union-bank.webp",
    tags: ["Flutter", "Firebase", "Banking"],
  },
  {
    title: "Bestio App",
    description: "A fitness app that collects weight, height, goal and age, then offers Lose Weight, Gain Strength or Combo programs with workouts, nutrition and progress.",
    image: "/projects/bestio.webp",
    tags: ["Flutter", "Firebase", "Fitness"],
  },
  {
    title: "Spoken Odyssey",
    description: "A mobile app with a discover feed, search, a record studio, a family circle and insights, with sign-in and onboarding.",
    image: "/projects/spoken-odyssey.webp",
    tags: ["Flutter", "Firebase", "Audio"],
  },
  {
    title: "Setflow",
    description: "SYD FLOW: a wellness app with guided workouts and a workout player, cycle tracking, progress trends and subscriptions.",
    image: "/projects/setflow.webp",
    tags: ["Flutter", "Firebase", "Wellness"],
  },
  {
    title: "Fly Ready",
    description: "A traveller app that monitors flights and active disruptions, tracks claim status, prepares complaints and expenses, and includes an AI assistant.",
    image: "/projects/fly-ready.webp",
    tags: ["Flutter", "Firebase", "Travel"],
  },
  {
    title: "eHealth",
    description: "A health app with a health dashboard, doctor notes, food scanner, mental wellness, goals and connected devices.",
    image: "/projects/ehealth.webp",
    tags: ["Flutter", "Health", "Devices"],
  },
  {
    title: "Saloon Babar",
    description: "Kapper: a salon booking app for customers and vendors, with duration-aware booking conflicts and a Supabase backend.",
    image: "/projects/saloon-babar.webp",
    tags: ["Flutter", "Supabase", "Booking"],
  },
  {
    title: "Voice Map App",
    description: "VoiceNav AI: say where you want to go in English, Urdu or Roman Urdu; the app finds the place, draws the route and guides you turn by turn.",
    image: "/projects/voice-map.webp",
    tags: ["Flutter", "Gemini", "OpenStreetMap", "OSRM"],
  },
  {
    title: "UUPX",
    description: "GVA / UUB Network: a member app with groups, requests, business pages and a UUBX token wallet, backed by Supabase.",
    image: "/projects/uupx.webp",
    tags: ["Flutter", "Supabase", "Wallet"],
  },
  {
    title: "Legal Ace",
    description:
      "A cross-platform study app for legal case reading, featuring real-time audio rooms, collaborative study groups, and premium subscriptions.",
    image: "/projects/legal-ace.webp",
    tags: ["Flutter", "Real-time Audio", "Subscriptions", "Legal"],
  },
  {
    title: "Campus Event Live",
    description:
      "An interactive student engagement platform for live campus events, featuring video creation, real-time voting, and a reward coin system.",
    image: "/projects/campus-event-live.webp",
    tags: ["Flutter", "Real-time", "Community", "Engagement"],
  },
  {
    title: "Hero-Me App",
    description:
      "A gamified productivity app where users connect, assign tasks collaboratively, and track progress through missions and leagues to stay motivated.",
    image: "/projects/hero-me.webp",
    tags: ["Flutter", "Firebase", "Gamification", "Productivity"],
  },
  {
    title: "Jumpeezzz",
    description:
      "Smart Jump Rope Tracker that connects to IoT devices via BLE (Bluetooth Low Energy) for real-time exercise tracking.",
    image: "/projects/jumpeezz.webp",
    link: gh + "jumpeezz",
    tags: ["Flutter", "BLE", "IoT", "Fitness"],
  },
  {
    title: "Study Connect",
    description:
      "A student connectivity platform utilizing Firebase for real-time data, authentication, and social features.",
    image: "/projects/study-connect.webp",
    link: gh + "studty_connect",
    tags: ["Flutter", "Firebase", "Social Networking"],
  },
  {
    title: "Career Coaching App",
    description:
      "A professional mobile application designed for career development, coaching, and skill building.",
    image: "/projects/career-coaching.webp",
    link: gh + "career_coaching_app",
    tags: ["Flutter", "Dart", "UI/UX", "Professional"],
  },
  {
    title: "Todo List App",
    description:
      "A clean and functional task management application with local storage for high productivity.",
    image: "/projects/todo-list.webp",
    link: gh + "Todo_list_app",
    tags: ["Flutter", "Local Storage", "Task Management"],
  },
  {
    title: "BLT - Bus Location Tracker",
    description:
      "A school and college bus tracking system for Admin, Driver, Parent and Student users, with GPS locations sent to Firebase in real time.",
    image: "/projects/blt.webp",
    link: gh + "Bus_location_tracker",
    tags: ["Flutter", "Firebase", "GPS", "Real-time"],
  },
  {
    title: "Paigham SMS Panel",
    description:
      "A responsive Flutter frontend for an SMS panel. The same code runs in the browser and on mobile.",
    image: "/projects/paigham.webp",
    link: gh + "Messages-sender",
    tags: ["Flutter", "Web", "Dashboard"],
  },
  {
    title: "Smart Glasses Companion",
    description:
      "A Flutter companion app for smart glasses: connect over Bluetooth and Wi-Fi P2P to control camera capture, record video and audio, and manage the gallery.",
    image: "/projects/smart-glasses.webp",
    link: gh + "Glasses_Camera_app",
    tags: ["Flutter", "BLE", "Camera"],
  },
];

export const INITIAL_PROJECTS = 9;

// Services are derived only from the skills above (no claims beyond them).
export const services = [
  {
    title: "Flutter Mobile Apps",
    text: "Cross-platform Android and iOS apps built with Flutter and Dart.",
    icon: "smartphone",
  },
  {
    title: "Backend and APIs",
    text: "Firebase, Supabase, Node.js and Express backends with REST APIs.",
    icon: "server",
  },
  {
    title: "Web Development",
    text: "Web apps with React, Next.js and TypeScript.",
    icon: "globe",
  },
  {
    title: "UI/UX Implementation",
    text: "Clean, smooth interfaces turned into polished app experiences.",
    icon: "palette",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

// Stats use only real numbers: "over 2 years" (bio), the project count above, and one published app.
export const stats = [
  { value: 2, suffix: "+", label: "Years of experience" },
  { value: projects.length, suffix: "", label: "Projects" },
  { value: 1, suffix: "", label: "Published app on the App Store" },
];

// Working principles, taken from the bio text (no testimonials).
export const principles = [
  "I love solving complex problems",
  "Turning ideas into reality through elegant code",
  "Seamless, high-performing user experiences",
  "Always exploring new technologies",
  "Contributing to open-source projects",
  "Sharing knowledge with the developer community",
];

export const stackLogos = ["Flutter", "Dart", "Firebase", "Supabase", "Node.js", "Next.js", "React", "TypeScript"];
export const stackBalls = ["Flutter", "Dart", "Firebase", "Supabase", "Node.js", "Next.js", "Express", "React", "TypeScript", "SQL", "MongoDB", "Git"];
