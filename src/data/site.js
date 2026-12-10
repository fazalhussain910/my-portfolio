// Content for the redesigned site. Keep copy short, specific and honest.

const WHATSAPP_NUMBER = "923216615451";
export const WHATSAPP_MESSAGE =
  "Assalam o Alaikum Fazal, mujhe apne business ke liye AI / website ke baare mein baat karni hai.";

export const whatsappLink = (text = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const site = {
  name: "Fazal Hussain",
  title: "Agentic AI Developer + Web Developer",
  location: "Faisalabad, Pakistan",
  intro:
    "I build AI agents, WhatsApp and website chatbots, n8n automations and websites for small businesses in Pakistan and abroad.",
  portrait: {
    src: "/media/fazal-portrait.webp",
    mobile: "/media/fazal-portrait-480.webp",
    headshot: "/media/fazal-headshot.webp", // 220×220
    width: 819,
    height: 1024,
  },
  whatsappUrl: whatsappLink(),
  email: "hu8843555@gmail.com",
  phone: "+92 321 6615451",
  cvUrl: "/documents/Fazal-Hussain-CV.pdf",
};

export const pages = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const socials = [
  // LinkedIn intentionally not shown anywhere on the site.
  { name: "GitHub", url: "https://github.com/fazalhussain910" },
  { name: "Instagram", url: "https://instagram.com/fazal_hussain_910" },
  { name: "TikTok", url: "https://www.tiktok.com/@fazal_hussain_910" },
  { name: "YouTube", url: "https://youtube.com/@fazalhussain" },
];

export const services = [
  {
    title: "AI agents",
    text: "Agents that read, decide and act: answer leads, book appointments, pull numbers from your sheets and send you the summary.",
    tools: "LangChain · LangGraph · Claude SDK · OpenAI SDK",
  },
  {
    title: "WhatsApp & website chatbots",
    text: "A bot that replies to customers day and night, answers the same ten questions for you and hands over the real leads.",
    tools: "WhatsApp · Website widget · FAQ automation",
  },
  {
    title: "n8n automations",
    text: "Invoices, follow-ups, reports, data entry. The repetitive work your team does every day, turned into a workflow.",
    tools: "n8n · APIs · Google Sheets · Email",
  },
  {
    title: "Websites",
    text: "Fast, clean websites for clinics, restaurants, bakeries and shops, built so people can find you and contact you.",
    tools: "React · Responsive · SEO basics",
  },
];

export const projectTypes = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI agents" },
  { id: "saas", label: "SaaS" },
  { id: "web", label: "Websites" },
];

// Order set by Fazal: AgenticGPT, AgenticAim, Kisan Dost, NeuralFetch, Invoix FBR, Al-Khalil Bakery.
// `url: null` = no public link (private repo): the row is shown but not clickable.
export const projects = [
  {
    id: "agentic-gpt",
    type: "ai",
    title: "AgenticGPT",
    category: "Agentic AI · Computer Use",
    text: "My own ChatGPT-style AI assistant that doesn't just chat, it acts. It can control the computer, take Urdu/English voice commands, control a phone from the PC, and learn tasks by watching me do them. Built solo with LangChain + Claude.",
    // Repo is private: no code link. No live demo yet; screen recording to come.
    url: null,
    // Cover: crop of C:/AgenticGPT/screenshots/06 (agent asks approval before creating a file).
    image: "/media/project-agenticgpt.webp",
    width: 1440,
    height: 900,
    color: "#1B2330",
  },
  {
    id: "agentic-aim",
    type: "ai",
    title: "AgenticAim",
    category: "Hackathon · AI agent",
    text: "An AI aim coach for gamers, built with LangGraph and AMD APIs.",
    url: "https://agenticaim.online",
    image: "/media/project-agenticaim.webp",
    width: 1024,
    height: 539,
    color: "#2B2D31",
  },
  {
    id: "kisan-dost",
    type: "ai",
    title: "Kisan Dost",
    category: "AI assistant · Agriculture",
    text: "An AI-powered assistant for farmers: crop help, weather info and smart suggestions.",
    // TODO: no dedicated repo/demo link and no full-size screenshot yet.
    url: "https://github.com/fazalhussain910",
    image: null,
    color: "#3A4A35",
  },
  {
    id: "neural-fetch",
    type: "ai",
    title: "NeuralFetch",
    category: "AMD AI League · RAG",
    text: "A web retrieval agent with live citations, dynamic scraping and vector search.",
    url: "https://github.com/fazalhussain910/NeuralFetch",
    image: "/media/project-neuralfetch.webp",
    width: 1024,
    height: 469,
    color: "#23262B",
  },
  {
    id: "invoix-fbr",
    type: "saas",
    title: "Invoix FBR",
    category: "SaaS · Tax compliance",
    text: "Invoicing SaaS with live FBR API integration, QR codes and sales analytics.",
    url: "https://github.com/fazalhussain910/FBR-tax-invoice",
    image: "/media/project-invoix.webp",
    width: 1024,
    height: 483,
    color: "#D9D9D6",
  },
  {
    id: "al-khalil-bakery",
    type: "web",
    title: "Al-Khalil Bakery",
    category: "Client website",
    text: "A responsive website for a local bakery, live and in use.",
    url: "https://al-khalil-bakery.netlify.app/",
    image: "/media/project-bakery.webp",
    width: 1024,
    height: 471,
    color: "#E9E4DA",
  },
];

export const about = {
  statement:
    "I'm Fazal, a developer from Faisalabad. I build AI that does real work for small businesses: agents that answer, bots that book, workflows that save hours. And websites that bring the customers in.",
  agenticState:
    "I co-founded The Agentic State with a small team. We build AI agents and automations together and take them to hackathons like lablab.ai and the AMD AI League.",
  tools:
    "Python, JavaScript, React, Node.js, LangChain, LangGraph, Claude SDK, OpenAI SDK, n8n, MongoDB, Git",
  learning:
    "Agentic AI Engineer Program at SMIT Faisalabad · FSc Computer Science at Superior College",
  languages: "Urdu, English, learning Arabic",
  story: [
    "I'm Fazal Hussain, an Agentic AI Developer and Web Developer from Faisalabad, Pakistan.",
    "Most small businesses lose hours every week to the same messages, the same data entry and the same follow-ups. I build agents, chatbots and n8n workflows that take that work off their hands, and websites that make them easy to find.",
    "I learn by shipping: hackathon builds like AgenticAim and NeuralFetch for the AMD AI League, a tax-compliance SaaS, and client sites like Al-Khalil Bakery.",
  ],
};
