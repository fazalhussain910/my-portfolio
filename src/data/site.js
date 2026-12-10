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

const gh = (repo) => `https://github.com/fazalhussain910/${repo}`;
const shot = (slug, name, alt) => ({ src: `/projects/${slug}/${name}.webp`, width: 1440, height: 900, alt });
const mobile = (slug, alt) => ({ src: `/projects/${slug}/mobile.webp`, width: 585, height: 1266, alt, mobile: true });
const preview = (slug) => ({
  webm: `/projects/${slug}/preview.webm`,
  mp4: `/projects/${slug}/preview.mp4`,
  poster: `/projects/${slug}/poster.webp`,
});

/*
 * The 10 main projects, in Fazal's order. `id` is also the URL: /work/<id>.
 * `image` is the cover (list, grid, hover preview); `live` / `repo` are null when there is no public link,
 * and the page hides that button. The first 5 appear on the home page.
 */
export const projects = [
  {
    id: "agentic-gpt",
    type: "ai",
    title: "AgenticGPT",
    category: "Agentic AI · Computer Use",
    text: "My own ChatGPT-style AI assistant that doesn't just chat, it acts. It can control the computer, take Urdu/English voice commands, control a phone from the PC, and learn tasks by watching me do them. Built solo with LangChain + Claude.",
    about: [
      "AgenticGPT is a Windows app with four modes. Chat talks to any Claude model. Agent works with files, PowerShell and the web. Computer sees the screen and uses the mouse and keyboard. Phone does the same on an Android phone from the PC.",
      "It asks before it changes anything: every file write or command shows up as a plain-language approval card, and finished runs can be undone. Voice commands work in Urdu and English.",
    ],
    role: "Solo: design, frontend and agent backend.",
    stack: ["LangChain", "Claude API", "Python", "PowerShell", "ADB (Android)", "ElevenLabs voice"],
    live: null,
    repo: null, // private repo
    image: "/projects/agentic-gpt/cover.webp",
    width: 1440,
    height: 900,
    gallery: [
      { src: "/projects/agentic-gpt/approval.webp", width: 1600, height: 1000, alt: "AgenticGPT asking approval before it creates a file" },
      { src: "/projects/agentic-gpt/run-undo.webp", width: 1600, height: 1000, alt: "A finished agent run with its steps, command output and an Undo button" },
      { src: "/projects/agentic-gpt/computer.webp", width: 1600, height: 1000, alt: "Computer mode, where the agent sees the screen and uses mouse and keyboard" },
      { src: "/projects/agentic-gpt/chat.webp", width: 1600, height: 1000, alt: "A chat reply: a 3-day Hunza trip plan on a student budget" },
      { src: "/projects/agentic-gpt/models.webp", width: 1600, height: 1000, alt: "The model picker with Haiku, Sonnet, Opus and Fable" },
      { src: "/projects/agentic-gpt/welcome.webp", width: 1600, height: 1000, alt: "The AgenticGPT welcome screen in chat mode" },
    ],
    video: null, // screen recording to come
    color: "#1B2330",
  },
  {
    id: "neural-fetch",
    type: "ai",
    title: "NeuralFetch",
    category: "AMD AI League · RAG",
    text: "A web research agent that searches the live internet, reads dynamic pages and answers with verified sources.",
    about: [
      "NeuralFetch searches the web, scrapes JavaScript-heavy pages, indexes the content as semantic chunks in an embedded Qdrant store, and writes answers grounded in what it found, with citations and exact URLs.",
      "Built for the AMD AI League 2026, with inference on Groq and AMD ROCm.",
    ],
    role: "Solo.",
    stack: ["Python", "LangGraph", "FastAPI", "Qdrant", "Groq", "AMD ROCm", "Tailwind CSS"],
    live: null,
    repo: gh("NeuralFetch"),
    image: "/media/project-neuralfetch.webp",
    width: 1024,
    height: 469,
    gallery: [],
    video: null,
    color: "#23262B",
  },
  {
    id: "agentic-aim",
    type: "ai",
    title: "AgenticAim",
    category: "Hackathon · AI agent",
    text: "An AI aim coach for esports players: live telemetry, a voice coach and sensitivity tuning for Blood Strike.",
    about: [
      "AgenticAim reads hardware and mouse telemetry while you play, then a LangGraph team of agents suggests sensitivity changes and coaches you by voice, hands-free.",
      "It remembers each player's history in Qdrant and runs on the AMD Radeon Cloud Token Factory API. Built for the AMD Developer Hackathon: ACT III.",
    ],
    role: "Hackathon build with my team, The Agentic State.",
    stack: ["Python", "LangGraph", "FastAPI", "AMD Token Factory API", "Qdrant Cloud", "React", "Tailwind CSS"],
    live: "https://agenticaim.online",
    repo: gh("AgenticAim"),
    image: "/projects/agentic-aim/desktop.webp",
    width: 1440,
    height: 900,
    gallery: [
      shot("agentic-aim", "desktop", "AgenticAim website, desktop"),
      mobile("agentic-aim", "AgenticAim website on a phone"),
    ],
    video: preview("agentic-aim"),
    color: "#E7E2F3",
  },
  {
    id: "kisan-dost",
    type: "ai",
    title: "Kisan Dost",
    category: "AI assistant · Agriculture",
    text: "An AI-powered assistant for farmers: crop help, weather info and smart suggestions.",
    about: [],
    role: "Solo.",
    stack: [],
    live: null,
    repo: null,
    image: null,
    gallery: [],
    video: null,
    color: "#3A4A35",
  },
  {
    id: "invoix-fbr",
    type: "saas",
    title: "Invoix FBR",
    category: "SaaS · Tax compliance",
    text: "Invoicing SaaS with live FBR API integration, QR codes and sales analytics.",
    about: [],
    role: "Solo.",
    stack: ["Next.js", "TypeScript", "JavaScript"],
    live: null,
    repo: gh("FBR-tax-invoice"),
    image: "/media/project-invoix.webp",
    width: 1024,
    height: 483,
    gallery: [],
    video: null,
    color: "#D9D9D6",
  },
  {
    id: "game-pilot",
    type: "ai",
    title: "GAME_PILOT",
    category: "AI assistant · Gaming",
    text: "A game helper agent that checks your PC's RAM usage and recommends the best Blood Strike settings.",
    about: [
      "Still in progress: the next step is to run it in the background so it can change the game settings itself.",
    ],
    role: "Solo.",
    stack: ["Python", "Next.js"],
    live: null,
    repo: gh("GAME_PILOT-ai_assistant"),
    image: null,
    gallery: [],
    video: null,
    color: "#2A2337",
  },
  {
    id: "rag-agent",
    type: "ai",
    title: "RAG Agent",
    category: "LangGraph · Human-in-the-loop",
    text: "Secure Executive Assistant: a LangGraph agent with RAG search, tools and human-in-the-loop approval: it proposes an action and waits for a human to approve it before executing.",
    about: [],
    role: "Solo.",
    stack: ["LangGraph", "LangChain", "Gemini", "Groq", "Python"],
    live: null,
    repo: gh("rag-agent"),
    image: null,
    gallery: [],
    video: null,
    color: "#20302C",
  },
  {
    id: "gta-vi-fan-site",
    type: "web",
    title: "GTA VI Fan Site",
    category: "Team project · Website",
    text: "Vice City Countdown: an unofficial GTA VI fan site with live launch countdowns for every region, world clocks, characters and Leonida locations.",
    about: [
      "A multi-page fan site with a live countdown per region, world clocks, character profiles, locations, platforms and news. It is tested with Playwright on desktop and mobile.",
      "Unofficial fan project, not affiliated with Rockstar Games or Take-Two Interactive.",
    ],
    role: "Built with my team, The Agentic State.",
    stack: ["Next.js 16", "TypeScript", "Playwright"],
    live: "https://gtavi-agenticstate.vercel.app/",
    repo: gh("gta-6-fan-site-"),
    image: "/projects/gta-vi-fan-site/desktop.webp",
    width: 1440,
    height: 900,
    gallery: [
      shot("gta-vi-fan-site", "desktop", "GTA VI fan site home page"),
      shot("gta-vi-fan-site", "section", "World clocks, platforms and characters sections"),
      mobile("gta-vi-fan-site", "GTA VI fan site on a phone"),
    ],
    video: preview("gta-vi-fan-site"),
    color: "#2A1834",
  },
  {
    id: "international-times",
    type: "web",
    title: "International Times",
    category: "Client website",
    text: "A website built for a client, International Times.",
    about: [],
    role: "Solo.",
    stack: [],
    live: null, // TODO: add the live URL when Fazal shares it
    repo: null, // private (client work)
    image: null,
    gallery: [],
    video: null,
    color: "#2B2D31",
  },
  {
    id: "al-khalil-bakery",
    type: "web",
    title: "Al-Khalil Bakery",
    category: "Client website",
    text: "A responsive website for a local bakery in Peoples Colony 2, Faisalabad, live and in use.",
    about: [
      "Menu, story and contact for a neighbourhood bakery, with ordering straight to WhatsApp.",
    ],
    role: "Solo.",
    stack: ["Responsive website", "WhatsApp ordering"],
    live: "https://al-khalil-bakery.netlify.app/",
    repo: null, // no public repo
    image: "/projects/al-khalil-bakery/desktop.webp",
    width: 1440,
    height: 900,
    gallery: [
      shot("al-khalil-bakery", "desktop", "Al-Khalil Bakery home page"),
      shot("al-khalil-bakery", "section", "The bakery's about section"),
      mobile("al-khalil-bakery", "Al-Khalil Bakery website on a phone"),
    ],
    video: preview("al-khalil-bakery"),
    color: "#EFE6D8",
  },
];

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));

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
