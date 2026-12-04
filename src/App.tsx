import React, { useState, useEffect, useRef } from "react";
import { 
  Video, 
  Play, 
  Pause, 
  RefreshCw, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Plus, 
  Trash2, 
  Camera, 
  Music, 
  Subtitles, 
  Settings, 
  Layers, 
  Download, 
  Check, 
  AlertCircle, 
  Maximize2, 
  SkipForward, 
  SkipBack, 
  Edit3, 
  Globe, 
  Clock, 
  Sliders, 
  FileVideo, 
  X,
  Volume,
  ExternalLink,
  History,
  Copy,
  Smartphone,
  Radio,
  Wand2,
  Palette,
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
  FileImage,
  ShieldCheck,
  Bot,
  MessageSquare,
  Send,
  Film
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Project, Scene } from "./types";
import { SAMPLE_PROJECTS, AUDIO_TRACKS } from "./templates";
import FlutterMobileStudio from "./components/FlutterMobileStudio";
import GeminiInterfaceMock from "./components/GeminiInterfaceMock";
import VoiceCloningStudio from "./components/VoiceCloningStudio";
import AdminControlStudio from "./components/AdminControlStudio";
import StudioHubShell from "./components/StudioHubShell";

export const VISUAL_EFFECTS = [
  { id: "none", name: "None / Original (Standard)", filter: "none", badge: "RAW", icon: "✨", description: "Standard unmodified visuals" },
  { id: "sepia", name: "Vintage Sepia", filter: "sepia(0.85) contrast(1.1) brightness(0.95)", badge: "SEPIA", icon: "📜", description: "Warm antique sepia tone" },
  { id: "grayscale", name: "Monochrome Noir", filter: "grayscale(1) contrast(1.25) brightness(0.95)", badge: "NOIR", icon: "🎬", description: "Classic black and white film" },
  { id: "saturate", name: "Vibrant Saturation", filter: "saturate(1.85) contrast(1.08)", badge: "VIVID", icon: "🌈", description: "Rich, vivid high-color intensity" },
  { id: "cyberpunk", name: "Cyberpunk Neon Glow", filter: "hue-rotate(180deg) saturate(1.7) contrast(1.2)", badge: "NEON", icon: "⚡", description: "Futuristic inverted neon glow" },
  { id: "warm", name: "Golden Sunset", filter: "sepia(0.35) saturate(1.4) hue-rotate(-12deg) brightness(1.05)", badge: "WARM", icon: "🌅", description: "Golden hour warm ambiance" },
  { id: "cool", name: "Cool Sci-Fi", filter: "hue-rotate(190deg) saturate(1.25) contrast(1.1) brightness(0.95)", badge: "COOL", icon: "❄️", description: "Cold icy futuristic tint" },
  { id: "dramatic", name: "High Contrast Dramatic", filter: "contrast(1.45) saturate(1.3) brightness(0.92)", badge: "DRAMA", icon: "🔥", description: "Intense shadows & deep mood" },
  { id: "vintage", name: "Retro Faded Film", filter: "sepia(0.3) saturate(0.85) contrast(0.95) brightness(1.08)", badge: "RETRO", icon: "📼", description: "Soft retro analog film texture" },
];

export interface NewsVoiceOption {
  id: string;
  name: string;
  bnName: string;
  gender: "male" | "female";
  type: "anchor" | "broadcaster" | "reporter";
  badge: string;
  geminiVoice: string;
  ageGroup: "child" | "youth" | "adult" | "mature" | "elderly";
  ageLabel: string;
  description: string;
  bnDescription: string;
}

export const NEWS_ANCHOR_VOICES: NewsVoiceOption[] = [
  // --- KIDS & CHILDREN (শিশু - বয়স ৫-১২ বছর) ---
  {
    id: "Toya",
    name: "Toya — Cute Child Girl (8 Years)",
    bnName: "তোয়া — শিশু মেয়ে কণ্ঠ (৮ বছর)",
    gender: "female",
    type: "broadcaster",
    badge: "🧒 CHILD GIRL",
    geminiVoice: "Leda",
    ageGroup: "child",
    ageLabel: "🧒 শিশু (৮ বছর)",
    description: "Sweet, innocent, high-pitched 8-year-old child girl voice for kids stories & animation.",
    bnDescription: "মিষ্টি ও কোমল শিশু মেয়ে কণ্ঠ — কার্টুন, রূপকথা ও শিশুদের গল্পের জন্য।"
  },
  {
    id: "Sami",
    name: "Sami — Playful Child Boy (10 Years)",
    bnName: "সামি — শিশু ছেলে কণ্ঠ (১০ বছর)",
    gender: "male",
    type: "broadcaster",
    badge: "🧒 CHILD BOY",
    geminiVoice: "Puck",
    ageGroup: "child",
    ageLabel: "🧒 শিশু (১০ বছর)",
    description: "Cheerful, lively, curious 10-year-old child boy voice for children content.",
    bnDescription: "চঞ্চল ও আনন্দদায়ক শিশু ছেলে কণ্ঠ — কার্টুন চরিত্র ও শিক্ষণীয় কন্টেন্ট।"
  },

  // --- TEENAGERS & YOUTH (কিশোর-কিশোরী - বয়স ১৩-১৯ বছর) ---
  {
    id: "Farhan",
    name: "Farhan — Energetic Youth Boy (16 Years)",
    bnName: "ফারহান — কিশোর যুবক (১৬ বছর)",
    gender: "male",
    type: "reporter",
    badge: "👦 TEEN BOY",
    geminiVoice: "Sadachbia",
    ageGroup: "youth",
    ageLabel: "👦 কিশোর (১৬ বছর)",
    description: "Crisp, energetic 16-year-old teen boy voice for youth news, sports & gaming.",
    bnDescription: "প্রাণবন্ত কিশোর কণ্ঠ — তরুণদের নিউজ, স্পোর্টস ও ইউটিউব ভিডিও।"
  },
  {
    id: "Tanisha",
    name: "Tanisha — Vibrant Teen Girl (17 Years)",
    bnName: "তানিয়া — কিশোরী মেয়ে (১৭ বছর)",
    gender: "female",
    type: "reporter",
    badge: "👧 TEEN GIRL",
    geminiVoice: "Zephyr",
    ageGroup: "youth",
    ageLabel: "👧 কিশোরী (১৭ বছর)",
    description: "Upbeat, cheerful 17-year-old teen girl voice for lifestyle & youth podcasts.",
    bnDescription: "উচ্ছ্বসিত ও আধুনিক কিশোরী কণ্ঠ — ব্লগ, রিলস ও ফ্যাশন রিভিউ।"
  },

  // --- FEMALE ADULTS (তরুণী ও প্রৌঢ়া নারী - বয়স ২০-৫৫ বছর) ---
  {
    id: "Kore",
    name: "Kore — Main Female News Anchor (28 Years)",
    bnName: "কোর — প্রধান সংবাদ পাঠিকা (২৮ বছর)",
    gender: "female",
    type: "anchor",
    badge: "FEMALE ANCHOR",
    geminiVoice: "Kore",
    ageGroup: "adult",
    ageLabel: "👩 তরুণী (২৮ বছর)",
    description: "Clear, professional, studio-grade female news anchor voice.",
    bnDescription: "প্রধান স্টুডিও সংবাদ পাঠিকা — প্রফেশনাল ও গম্ভীর সংবাদ উপস্থাপনা।"
  },
  {
    id: "Aoede",
    name: "Aoede — Prime-Time Female Broadcaster (32 Years)",
    bnName: "ওয়েডি — প্রাইম টাইম ব্রডকাস্টার (৩২ বছর)",
    gender: "female",
    type: "broadcaster",
    badge: "FEMALE NEWS",
    geminiVoice: "Aoede",
    ageGroup: "adult",
    ageLabel: "👩 প্রাপ্তবয়স্ক (৩২ বছর)",
    description: "Calm, smooth, elegant female news presenter.",
    bnDescription: "প্রাইম টাইম নারী ব্রডকাস্টার — সাবলীল, মার্জিত উপস্থাপন কণ্ঠ।"
  },
  {
    id: "Elena",
    name: "Elena — Melodic Storyteller & Drama (24 Years)",
    bnName: "এলেনা — মিষ্টি গল্পকার (২৪ বছর)",
    gender: "female",
    type: "broadcaster",
    badge: "FEMALE DRAMA",
    geminiVoice: "Pulcherrima",
    ageGroup: "adult",
    ageLabel: "👩 তরুণী (২৪ বছর)",
    description: "Sweet, emotional, expressive female voice for dramas and stories.",
    bnDescription: "মিষ্টি ও আবেগঘন নারী কণ্ঠ — নাটক, কবিতা ও রোমান্টিক গল্পের জন্য সেরা।"
  },
  {
    id: "Sophia",
    name: "Sophia — Global News & Flight Presenter (30 Years)",
    bnName: "সোফিয়া — গ্লোবাল নিউজরুম (৩০ বছর)",
    gender: "female",
    type: "anchor",
    badge: "FEMALE GLOBAL",
    geminiVoice: "Despina",
    ageGroup: "adult",
    ageLabel: "👩 প্রাপ্তবয়স্ক (৩০ বছর)",
    description: "Polite, elegant, melodious female voice for international bulletins.",
    bnDescription: "মার্জিত ও আন্তর্জাতিক ঘরানার নারী নিউজরুম উপস্থাপন কণ্ঠ।"
  },
  {
    id: "Maya",
    name: "Maya — Vibrant Vlogger & Commercial (22 Years)",
    bnName: "মায়া — প্রমো ও ভ্লগার (২২ বছর)",
    gender: "female",
    type: "reporter",
    badge: "FEMALE PROMO",
    geminiVoice: "Laomedeia",
    ageGroup: "youth",
    ageLabel: "👩 তরুণী (২২ বছর)",
    description: "Upbeat, energetic, youthful female voice for reels and promos.",
    bnDescription: "তরতাজা ও আধুনিক নারী কণ্ঠ — কমার্শিয়াল বিজ্ঞাপন ও সোশ্যাল মিডিয়ার জন্য।"
  },
  {
    id: "Aria",
    name: "Aria — Crime Thriller & Mystery Reader (35 Years)",
    bnName: "অরিয়া — থ্রিলার ও রহস্য পাঠিকা (৩৫ বছর)",
    gender: "female",
    type: "broadcaster",
    badge: "FEMALE MYSTERY",
    geminiVoice: "Gacrux",
    ageGroup: "adult",
    ageLabel: "👩 প্রৌঢ়া (৩৫ বছর)",
    description: "Suspenseful, captivating female reader for thrillers and crime stories.",
    bnDescription: "রহস্যময় ও থ্রিলারধর্মী নারী কণ্ঠ — সাসপেন্স উপন্যাস ও ক্রাইম রিপোর্টিং।"
  },
  {
    id: "Nora",
    name: "Nora — Kindergarten & Fairy Tale Teacher (26 Years)",
    bnName: "নোরা — শিশু শিক্ষক ও রূপকথা পাঠিকা (২৬ বছর)",
    gender: "female",
    type: "broadcaster",
    badge: "FEMALE KIDS",
    geminiVoice: "Callirrhoe",
    ageGroup: "adult",
    ageLabel: "👩 শিশু শিক্ষিকা (২৬ বছর)",
    description: "Playful, warm, cheerful female educator voice for kids.",
    bnDescription: "কোমল ও আনন্দদায়ক নারী কণ্ঠ — শিশুদের গল্প ও শিক্ষণীয় কন্টেন্ট।"
  },
  {
    id: "KoreMother",
    name: "Kore Mother — Warm Heartfelt Mother (48 Years)",
    bnName: "কোর মা — মমতাময়ী মা কণ্ঠ (৪৮ বছর)",
    gender: "female",
    type: "broadcaster",
    badge: "MATURE MOTHER",
    geminiVoice: "Sulafat",
    ageGroup: "mature",
    ageLabel: "👩‍💼 প্রৌঢ়া (৪৮ বছর)",
    description: "Warm, affectionate, deeply emotional 48-year-old mother voice for family storytelling.",
    bnDescription: "মমতাময়ী ও গম্ভীর মা কণ্ঠ — পারিবারিক নাটক, উপন্যাস ও ভাবগম্ভীর গল্প।"
  },

  // --- MALE ADULTS (তরুণ ও প্রৌঢ় পুরুষ - বয়স ২৫-৫৫ বছর) ---
  {
    id: "Charon",
    name: "Charon — Main Male News Anchor (38 Years)",
    bnName: "ক্যারন — প্রধান সংবাদ পাঠাক (৩৮ বছর)",
    gender: "male",
    type: "anchor",
    badge: "MALE ANCHOR",
    geminiVoice: "Charon",
    ageGroup: "mature",
    ageLabel: "👨‍💼 প্রৌঢ় (৩৮ বছর)",
    description: "Deep, authoritative, serious prime-time male studio anchor voice.",
    bnDescription: "প্রধান স্টুডিও পুরুষ সংবাদ পাঠাক — গভীর, গম্ভীর ও প্রামাণ্য পুরুষ কণ্ঠ।"
  },
  {
    id: "Fenrir",
    name: "Fenrir — Prime-Time Male Broadcaster (30 Years)",
    bnName: "ফেনরির — প্রাইম টাইম ব্রডকাস্টার (৩০ বছর)",
    gender: "male",
    type: "broadcaster",
    badge: "MALE NEWS",
    geminiVoice: "Fenrir",
    ageGroup: "adult",
    ageLabel: "👨 তরুণ (৩০ বছর)",
    description: "Confident, energetic, firm male news broadcaster.",
    bnDescription: "প্রাইম টাইম পুরুষ ব্রডকাস্টার — জোরালো ও গতিশীল বুলেটিন কণ্ঠ।"
  },
  {
    id: "Puck",
    name: "Puck — Field News Reporter (25 Years)",
    bnName: "পাক — ফিল্ড নিউজ রিপোর্টার (২৫ বছর)",
    gender: "male",
    type: "reporter",
    badge: "MALE REPORTER",
    geminiVoice: "Orus",
    ageGroup: "adult",
    ageLabel: "👨 তরুণ (২৫ বছর)",
    description: "Dynamic, fast-paced young male news reporter.",
    bnDescription: "ফিল্ড নিউজ রিপোর্টার (পুরুষ) — তরতাজা গ্রাউন্ড রিপোর্টিং কণ্ঠ।"
  },
  {
    id: "Marcus",
    name: "Marcus — Tech & Gaming Presenter (27 Years)",
    bnName: "মারকাস — টেক ও গেইমিং প্রেজেন্টার (২৭ বছর)",
    gender: "male",
    type: "reporter",
    badge: "MALE TECH",
    geminiVoice: "Rasalgethi",
    ageGroup: "adult",
    ageLabel: "👨 তরুণ (২৭ বছর)",
    description: "Smart, engaging, upbeat male presenter for gaming & tech.",
    bnDescription: "আধুনিক ও স্মার্ট পুরুষ কণ্ঠ — গেমিং, প্রযুক্তি ও টিউটোরিয়ালের জন্য।"
  },
  {
    id: "David",
    name: "David — Executive Corporate Director (45 Years)",
    bnName: "ডেভিড — প্রফেশনাল কর্পোরেট (৪৫ বছর)",
    gender: "male",
    type: "anchor",
    badge: "MALE EXECUTIVE",
    geminiVoice: "Algenib",
    ageGroup: "mature",
    ageLabel: "👨‍💼 প্রৌঢ় (৪৫ বছর)",
    description: "Formal, confident, executive male business voice.",
    bnDescription: "কর্পোরেট ও ব্যবসা সংক্রান্ত ভিডিওর জন্য গম্ভীর আত্মবিশ্বাসী পুরুষ কণ্ঠ।"
  },
  {
    id: "Adam",
    name: "Adam — Late Night Radio Jockey (33 Years)",
    bnName: "আদম — আরজে ও নৈশকালীন ভয়েস (৩৩ বছর)",
    gender: "male",
    type: "broadcaster",
    badge: "MALE RJ",
    geminiVoice: "Alnilam",
    ageGroup: "adult",
    ageLabel: "👨 প্রাপ্তবয়স্ক (৩৩ বছর)",
    description: "Smooth, magnetic, deep late-night FM RJ voice.",
    bnDescription: "গভীর ও আকর্ষণীয় পুরুষ কণ্ঠ — এফএম রেডিও, কবিতা ও সান্ধ্যকালীন অনুষ্ঠানের জন্য।"
  },

  // --- SENIORS & ELDERLY (বয়স্ক ও প্রবীণ - বয়স ৫৬-৭৫+ বছর) ---
  {
    id: "Zephyr",
    name: "Zephyr — Wise Grandfather Narrator (72 Years)",
    bnName: "জেফির — প্রজ্ঞাবান দাদু (৭২ বছর)",
    gender: "male",
    type: "broadcaster",
    badge: "👴 SENIOR MALE",
    geminiVoice: "Sadaltager",
    ageGroup: "elderly",
    ageLabel: "👴 বয়স্ক (৭২ বছর)",
    description: "Deep, slow, raspy, wise 72-year-old grandfather voice for folklore & history.",
    bnDescription: "গভীর, গম্ভীর ও রিয়েল প্রবীণ দাদু কণ্ঠ — প্রামাণ্যচিত্র, উপদেশ ও লোকগাথা।"
  },
  {
    id: "NadiaGrandmother",
    name: "Nadia — Gentle Old Grandmother (68 Years)",
    bnName: "নাদিয়া — দাদী/নানী বয়স্ক নারী (৬৮ বছর)",
    gender: "female",
    type: "broadcaster",
    badge: "👵 SENIOR FEMALE",
    geminiVoice: "Vindemiatrix",
    ageGroup: "elderly",
    ageLabel: "👵 বয়স্ক (৬৮ বছর)",
    description: "Soft, raspy, loving 68-year-old elder grandmother voice for traditional stories.",
    bnDescription: "স্নেহময়ী বয়স্ক দাদী/নানী কণ্ঠ — ইতিহাস, ধর্মীয় গল্প ও দাদীর কিচ্ছা।"
  },
  {
    id: "CharonSage",
    name: "Charon Sage — Wise Spiritual Elder (65 Years)",
    bnName: "ক্যারন গুরু — বয়স্ক সাধক পুরুষ (৬৫ বছর)",
    gender: "male",
    type: "anchor",
    badge: "👴 SPIRITUAL ELDER",
    geminiVoice: "Umbriel",
    ageGroup: "elderly",
    ageLabel: "👴 প্রবীণ (৬৫ বছর)",
    description: "Resonant, slow, echoing 65-year-old elder male voice for philosophy.",
    bnDescription: "শান্ত, উপদেশমূলক ও গম্ভীর প্রবীণ পুরুষ সাধক কণ্ঠ।"
  },

  // --- DUAL CO-ANCHOR (যৌথ বিকল্প) ---
  {
    id: "alternate",
    name: "Alternate Male & Female Co-Anchors",
    bnName: "যৌথ সংবাদ (ছেলে ও মেয়ে এঙ্কর বিকল্প)",
    gender: "female",
    type: "anchor",
    badge: "DUAL M+F",
    geminiVoice: "Kore",
    ageGroup: "adult",
    ageLabel: "👥 যৌথ কণ্ঠ",
    description: "Alternates Male & Female anchors across consecutive scenes.",
    bnDescription: "প্রতিটি দৃশ্যে ছেলে ও মেয়ে সংবাদ পাঠাক পর্যায়ক্রমে আসবে।"
  }
];

export const VOICE_EMOTIONS = [
  { id: "natural", label: "Natural / Neutral", bnLabel: "স্বাভাবিক (Natural)", icon: "🎙️" },
  { id: "energetic", label: "Energetic & Upbeat", bnLabel: "উৎসাহী (Energetic)", icon: "⚡" },
  { id: "calm", label: "Calm & Gentle", bnLabel: "শান্ত (Calm)", icon: "🍃" },
  { id: "dramatic", label: "Dramatic & Intense", bnLabel: "নাটকীয় (Dramatic)", icon: "🔥" },
  { id: "happy", label: "Happy & Cheerful", bnLabel: "আনন্দদায়ক (Happy)", icon: "😊" },
  { id: "sad", label: "Sad & Melancholy", bnLabel: "বিষাদময় (Sad)", icon: "🌧️" },
  { id: "suspenseful", label: "Suspenseful & Thrilling", bnLabel: "রহস্যময় (Suspenseful)", icon: "🕵️" },
  { id: "authoritative", label: "Authoritative & Formal", bnLabel: "প্রামাণিক (Authoritative)", icon: "👑" },
  { id: "whisper", label: "Soft Whisper / ASMR", bnLabel: "ফিসফিস (Whisper)", icon: "🌙" },
  { id: "emotional", label: "Deeply Emotional", bnLabel: "আবেগঘন (Emotional)", icon: "💖" }
];

export default function App() {
  // --- STATE ---
  const [appMode, setAppMode] = useState<"hub" | "voice" | "gemini" | "flutter" | "admin" | "web">("hub");
  const [projectsList, setProjectsList] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("grok_video_projects");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0 && Array.isArray(parsed[0]?.scenes)) {
          return parsed;
        }
      }
    } catch {
      // fall back to sample projects
    }
    return SAMPLE_PROJECTS;
  });

  const [currentProject, setCurrentProject] = useState<Project>(() => {
    return projectsList[0] || SAMPLE_PROJECTS[0];
  });

  const [prompt, setPrompt] = useState("");
  const [durationOption, setDurationOption] = useState<"15s" | "short" | "extended" | "cinematic">("extended");
  const [stylePreset, setStylePreset] = useState("Cinematic Epic");
  const [languageOption, setLanguageOption] = useState("Bengali (বাংলা)");
  const [selectedVoice, setSelectedVoice] = useState<string>("Kore"); // Puck, Charon, Kore, Fenrir, Zephyr
  const [aspectRatio, setAspectRatio] = useState<"16:9" | "9:16">("16:9");
  const [visualEffectOption, setVisualEffectOption] = useState<string>(() => {
    return currentProject?.visualEffect || "none";
  });

  // Sync active project's visual effect state
  useEffect(() => {
    if (currentProject?.visualEffect) {
      setVisualEffectOption(currentProject.visualEffect);
    }
  }, [currentProject.id, currentProject.visualEffect]);

  // Compute CSS Filter string for scene preview frames
  const getActiveFilterStyle = (effectId?: string) => {
    const targetId = effectId || currentProject.visualEffect || visualEffectOption || "none";
    const found = VISUAL_EFFECTS.find(v => v.id === targetId);
    return found ? found.filter : "none";
  };
  
  // Custom workspace options
  const [activeTab, setActiveTab] = useState<"chatbot" | "generator" | "history" | "templates">("chatbot");
  
  // AI Director Chatbot states
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string;
    sender: "user" | "bot";
    text: string;
    timestamp: string;
    isGeneratingMovie?: boolean;
    movieTitle?: string;
  }>>([
    {
      id: "bot-init",
      sender: "bot",
      text: "স্বাগতম! আমি আপনার Grok 3 AI মুভি ও নিউজ রিলস ডিরেক্টর চ্যাটবট। 🎬\n\nআপনি কী ধরনের মুভি বা রিলস ভিডিও বানাতে চান? আমাকে যেকোনো প্রম্পট লিখে পাঠান — আমি সাথে সাথে হুবহু দৃশ্য, স্ক্রিপ্ট, এআই ভয়েসওভার ও মিউজিক সহ পুরো ভিডিও তৈরি করে দেবো।",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeTab === "chatbot") {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, activeTab]);
  
  // Player & timeline states
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sceneProgress, setSceneProgress] = useState(0); // Progress percentage inside current scene
  const [elapsedTime, setElapsedTime] = useState(0); // in seconds
  const [bgMusicVolume, setBgMusicVolume] = useState(0.12);
  const [voiceVolume, setVoiceVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  
  // Generation feedback
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [generationLog, setGenerationLog] = useState<string[]>([]);
  const [sceneBeingGenerated, setSceneBeingGenerated] = useState<number | null>(null);

  // Screen settings
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [exportResolution, setExportResolution] = useState("1080p");
  const [exportedVideoUrl, setExportedVideoUrl] = useState<string | null>(null);
  const [exportedFileName, setExportedFileName] = useState<string>("grok_movie.webm");
  const [isBatchGeneratingAll, setIsBatchGeneratingAll] = useState(false);
  
  // AI Image Creation Studio modal states
  const [showImageModal, setShowImageModal] = useState(false);
  const [imageModalPrompt, setImageModalPrompt] = useState("");
  const [imageModalTargetScene, setImageModalTargetScene] = useState<number | "all">(1);
  const [imageModalStyle, setImageModalStyle] = useState("Cinematic Epic");
  const [customImageUrlInput, setCustomImageUrlInput] = useState("");
  const [isGeneratingModalImage, setIsGeneratingModalImage] = useState(false);
  const [modalImagePreview, setModalImagePreview] = useState<string | null>(null);
  
  // TTS & BG sound elements ref
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const [activeSpeechSource, setActiveSpeechSource] = useState<any>(null);
  const [speechSynthesisActive, setSpeechSynthesisActive] = useState(false);

  // Store lists to localStorage upon any update
  useEffect(() => {
    localStorage.setItem("grok_video_projects", JSON.stringify(projectsList));
  }, [projectsList]);

  // Sync active project state with changes inside it
  const updateProjectState = (updatedProj: Project) => {
    setCurrentProject(updatedProj);
    setProjectsList(prev => prev.map(p => p.id === updatedProj.id ? updatedProj : p));
  };

  // --- AUDIO LOGIC ---
  // Manage atmospheric background music loops
  useEffect(() => {
    if (bgMusicRef.current) {
      bgMusicRef.current.pause();
      bgMusicRef.current = null;
    }

    const matchedTrack = AUDIO_TRACKS.find(t => t.id === currentProject.bgMusicTheme);
    if (matchedTrack && isPlaying && !isMuted) {
      const audio = new Audio(matchedTrack.url);
      audio.loop = true;
      audio.volume = bgMusicVolume;
      audio.play().catch(e => console.log("Bg audio autoplay blocked:", e));
      bgMusicRef.current = audio;
    }

    return () => {
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
      }
    };
  }, [currentProject.bgMusicTheme, isPlaying, isMuted, currentProject.id]);

  useEffect(() => {
    if (bgMusicRef.current) {
      bgMusicRef.current.volume = isMuted ? 0 : bgMusicVolume;
    }
  }, [bgMusicVolume, isMuted]);

  // Stop sound triggers on pause
  useEffect(() => {
    if (!isPlaying) {
      stopVoiceover();
      if (bgMusicRef.current) bgMusicRef.current.pause();
    } else {
      if (bgMusicRef.current && bgMusicRef.current.paused && !isMuted) {
        bgMusicRef.current.play().catch(e => console.log(e));
      }
      playCurrentSceneVoice();
    }
  }, [isPlaying, currentSceneIndex]);

  // Helper: Test Voice Sample Audio using real Gemini 3.8 multi-voice TTS
  const testVoiceSample = async (voiceId: string) => {
    stopVoiceover();
    const vObj = NEWS_ANCHOR_VOICES.find(v => v.id === voiceId);
    const isMale = vObj?.gender === "male" || voiceId.toLowerCase().includes("male") || voiceId.includes("Charon") || voiceId.includes("Fenrir") || voiceId.includes("Puck");
    const isBn = languageOption.includes("Bengali");
    const sampleText = isBn
      ? `নমস্কার! আমি ${vObj?.bnName?.split("—")[0]?.trim() || voiceId}। এটি আমার নিজস্ব এবং আলাদা কণ্ঠস্বরের স্যাম্পল।`
      : `Hello! I am ${vObj?.name?.split("—")[0]?.trim() || voiceId}. This is my distinct voice preview.`;

    try {
      const response = await fetch("/api/generate-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voiceId: vObj?.id || voiceId,
          geminiVoice: vObj?.geminiVoice,
          voiceName: vObj?.name || voiceId,
          gender: isMale ? "male" : "female",
          description: vObj?.description || "",
          promptStyle: vObj?.description || "",
          text: sampleText,
          language: isBn ? "bn" : "en"
        })
      });
      if (response.ok) {
        const result = await response.json();
        const rawAudio = result.audioUrl || (result.base64Audio ? `data:${result.mimeType || "audio/wav"};base64,${result.base64Audio}` : null);
        if (rawAudio) {
          const playResult = playPcmBase64(rawAudio, 24000);
          setActiveSpeechSource(playResult);
          return;
        }
      }
    } catch (err) {
      console.warn("Server voice sample preview unavailable, falling back to browser speech:", err);
    }

    triggerWebSpeech(sampleText, voiceId);
  };

  // Trigger proper voiceover narrative according to scene setup
  const playCurrentSceneVoice = () => {
    stopVoiceover();
    const scene = currentProject.scenes[currentSceneIndex];
    if (!scene) return;

    if (isMuted) return;

    const targetVoice = scene.voiceName || currentProject.voiceName || selectedVoice || "Kore";

    // 1. Check if we have standard Gemini base64 PCM audio
    if (scene.voiceAudioUrl) {
      try {
        const playResult = playPcmBase64(scene.voiceAudioUrl, 24000);
        setActiveSpeechSource(playResult);
      } catch (err) {
        console.error("Failed to play PCM base64 payload, falling back to WebSpeech:", err);
        triggerWebSpeech(scene.voiceoverText, targetVoice);
      }
    } else {
      // 2. Otherwise fall back gracefully to the browser's own SpeechSynthesis
      triggerWebSpeech(scene.voiceoverText, targetVoice);
    }
  };

  // Helper code to decode & play 16-bit little-endian PCM, WAV, or MP3 audio returned by TTS
  const playPcmBase64 = (base64Data: string, sampleRate = 24000) => {
    try {
      // Handle standard data URIs (MP3/MPEG/WAV/Blob URLs) directly via HTML5 Audio
      if (
        base64Data.startsWith("blob:") ||
        base64Data.startsWith("data:audio/mp3") ||
        base64Data.startsWith("data:audio/mpeg") ||
        base64Data.startsWith("data:audio/wav") ||
        base64Data.startsWith("data:audio/ogg")
      ) {
        const audio = new Audio(base64Data);
        audio.volume = voiceVolume;
        audio.play().catch(() => triggerWebSpeech(currentProject.scenes[currentSceneIndex]?.voiceoverText || ""));
        return { source: audio, type: "audio" };
      }

      const cleanBase64 = base64Data.includes(",") ? base64Data.split(",")[1] : base64Data;
      const binaryString = atob(cleanBase64);

      // If it's a RIFF WAV or MP3 (ID3 / frame sync), play via HTML5 Audio element
      if (binaryString.substring(0, 4) === "RIFF") {
        const audioUrl = `data:audio/wav;base64,${cleanBase64}`;
        const audio = new Audio(audioUrl);
        audio.volume = voiceVolume;
        audio.play().catch(() => triggerWebSpeech(currentProject.scenes[currentSceneIndex]?.voiceoverText || ""));
        return { source: audio, type: "audio" };
      }
      if (
        binaryString.substring(0, 3) === "ID3" ||
        (binaryString.charCodeAt(0) === 0xff && (binaryString.charCodeAt(1) & 0xe0) === 0xe0)
      ) {
        const audioUrl = `data:audio/mp3;base64,${cleanBase64}`;
        const audio = new Audio(audioUrl);
        audio.volume = voiceVolume;
        audio.play().catch(() => triggerWebSpeech(currentProject.scenes[currentSceneIndex]?.voiceoverText || ""));
        return { source: audio, type: "audio" };
      }

      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      const buffer = bytes.buffer;
      const int16Array = new Int16Array(buffer);
      const float32Array = new Float32Array(int16Array.length);
      for (let i = 0; i < int16Array.length; i++) {
        float32Array[i] = int16Array[i] / 32768.0;
      }
      
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) throw new Error("No client AudioContext available.");

      const audioCtx = new AudioCtxClass({ sampleRate });
      const audioBuffer = audioCtx.createBuffer(1, float32Array.length, sampleRate);
      audioBuffer.getChannelData(0).set(float32Array);
      
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      
      // Control volume
      const gainNode = audioCtx.createGain();
      gainNode.gain.value = voiceVolume;
      
      source.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      source.start();

      return { source, audioCtx, type: "pcm" };
    } catch (e) {
      throw e;
    }
  };

  const triggerWebSpeech = (text: string, requestedVoiceName?: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    
    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {}

    const cleanText = (text || "").trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    const targetVoice = requestedVoiceName || currentProject.scenes[currentSceneIndex]?.voiceName || currentProject.voiceName || selectedVoice || "Kore";
    const voiceObj = NEWS_ANCHOR_VOICES.find(v => v.id === targetVoice || v.geminiVoice === targetVoice);
    const targetGender = voiceObj ? voiceObj.gender : (targetVoice.toLowerCase().includes("male") || targetVoice === "Charon" || targetVoice === "Fenrir" || targetVoice === "Puck" ? "male" : "female");

    const voices = window.speechSynthesis.getVoices() || [];
    
    // Choose appropriate voice language & gender
    if (currentProject.language.includes("Bengali") || cleanText.match(/[\u0980-\u09FF]/)) {
      utterance.lang = "bn-BD";
      let bnVoices = voices.filter(v => v.lang.startsWith("bn"));
      if (bnVoices.length > 0) {
        if (targetGender === "female") {
          const femaleBn = bnVoices.find(v => {
            const n = v.name.toLowerCase();
            return !n.includes("male") && !n.includes("hemant") && !n.includes("pradeep") && !n.includes("rahul") && !n.includes("man");
          });
          utterance.voice = femaleBn || bnVoices[0];
        } else {
          const maleBn = bnVoices.find(v => {
            const n = v.name.toLowerCase();
            return n.includes("male") || n.includes("hemant") || n.includes("pradeep") || n.includes("rahul") || n.includes("man");
          });
          utterance.voice = maleBn || bnVoices[0];
        }
      }
    } else {
      utterance.lang = "en-US";
      let enVoices = voices.filter(v => v.lang.startsWith("en"));
      if (enVoices.length > 0) {
        if (targetGender === "female") {
          const femaleEn = enVoices.find(v => {
            const n = v.name.toLowerCase();
            return (n.includes("female") || n.includes("zira") || n.includes("samantha") || n.includes("jenny") || n.includes("aria") || n.includes("hazel") || n.includes("victoria") || n.includes("karen") || n.includes("google us english") || n.includes("google")) && !n.includes("male") && !n.includes("david") && !n.includes("mark") && !n.includes("george") && !n.includes("guy");
          });
          utterance.voice = femaleEn || enVoices.find(v => !v.name.toLowerCase().includes("male") && !v.name.toLowerCase().includes("david")) || enVoices[0];
        } else {
          const maleEn = enVoices.find(v => {
            const n = v.name.toLowerCase();
            return (n.includes("male") || n.includes("guy") || n.includes("david") || n.includes("mark") || n.includes("george")) && !n.includes("zira") && !n.includes("samantha") && !n.includes("female");
          });
          utterance.voice = maleEn || enVoices[0];
        }
      }
    }

    utterance.volume = voiceVolume;
    
    let customPitch = targetGender === "male" ? 0.78 : 1.35;
    let customRate = 0.98;
    const tLower = targetVoice.toLowerCase();
    if (tLower.includes("charon")) { customPitch = 0.55; customRate = 0.92; }
    else if (tLower.includes("fenrir")) { customPitch = 0.75; customRate = 0.98; }
    else if (tLower.includes("puck")) { customPitch = 0.95; customRate = 1.08; }
    else if (tLower.includes("zephyr")) { customPitch = 0.50; customRate = 0.85; }
    else if (tLower.includes("kore")) { customPitch = 1.35; customRate = 1.02; }
    else if (tLower.includes("aoede")) { customPitch = 1.15; customRate = 0.95; }

    utterance.pitch = customPitch;
    utterance.rate = customRate;
    
    utterance.onstart = () => setSpeechSynthesisActive(true);
    utterance.onend = () => setSpeechSynthesisActive(false);
    utterance.onerror = () => setSpeechSynthesisActive(false);

    setTimeout(() => {
      try {
        if ("speechSynthesis" in window) {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
          window.speechSynthesis.speak(utterance);
        }
      } catch {}
    }, 40);

    setActiveSpeechSource({ type: "webspeech" });
  };

  const stopVoiceover = () => {
    if (activeSpeechSource) {
      if (activeSpeechSource.type === "pcm" && activeSpeechSource.source) {
        try {
          activeSpeechSource.source.stop();
          activeSpeechSource.audioCtx.close();
        } catch (e) {}
      } else if (activeSpeechSource.type === "audio" && activeSpeechSource.source) {
        try {
          activeSpeechSource.source.pause();
        } catch (e) {}
      } else if (activeSpeechSource.type === "webspeech") {
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
          try {
            window.speechSynthesis.cancel();
          } catch (e) {}
        }
      }
      setActiveSpeechSource(null);
      setSpeechSynthesisActive(false);
    }
  };

  // --- TIME CRUISE CONTROL (VIDEO RENDERER TIMER) ---
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        const scene = currentProject.scenes[currentSceneIndex];
        if (!scene) return;

        setElapsedTime(prev => {
          const nextTime = Math.round((prev + 0.1) * 10) / 10;
          
          // Check if we hit the boundary limits of this scene
          if (nextTime >= scene.duration) {
            // Cruise to next scene if it exists
            if (currentSceneIndex < currentProject.scenes.length - 1) {
              setCurrentSceneIndex(prevIndex => prevIndex + 1);
              setSceneProgress(0);
              return 0;
            } else {
              // At the absolute end, cycle pause state
              setIsPlaying(false);
              setSceneProgress(100);
              return scene.duration;
            }
          } else {
            setSceneProgress((nextTime / scene.duration) * 100);
            return nextTime;
          }
        });
      }, 100);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSceneIndex, currentProject]);

  // --- WORKFLOW: GENERATE COHESIVE SYSTEM SCRIPT ---
  const handleGenerateScript = async (
    e?: React.FormEvent,
    customPrompt?: string,
    customDuration?: "15s" | "short" | "extended" | "cinematic"
  ) => {
    if (e) e.preventDefault();
    const promptToUse = customPrompt || prompt;
    const durationToUse = customDuration || durationOption;

    if (!promptToUse.trim()) return null;

    setIsGeneratingScript(true);
    setGenerationLog([
      "Initializing Grok Cinematic AI Director...",
      `Structuring content for ${languageOption} audio narration...`,
      `Designing scene coordinates for ${durationToUse === "15s" ? "15s reel clip" : durationToUse === "short" ? "30s short" : durationToUse === "extended" ? "1m extended movie" : "2m cinematic"} video length...`
    ]);

    try {
      const response = await fetch("/api/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptToUse,
          durationOption: durationToUse,
          stylePreset,
          language: languageOption
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate story coordinates.");
      }

      const generatedData = await response.json();
      
      setGenerationLog(prev => [
        ...prev,
        "Script blocks successfully compiled!",
        "Initializing premium visual drafts. Downloading key scene frames..."
      ]);

      // Selected news voice metadata
      const selectedVoiceObj = NEWS_ANCHOR_VOICES.find(v => v.id === selectedVoice);
      const mainGender = selectedVoiceObj?.gender || "female";

      // Make a fresh project
      const freshProject: Project = {
        id: `project-${Date.now()}`,
        title: generatedData.title || `Movie: ${promptToUse.slice(0, 24)}`,
        description: generatedData.description || "Synthesized visual narrative.",
        genre: generatedData.genre || "Cinematic Art",
        themeColor: generatedData.themeColor || "#0ea5e9",
        bgMusicTheme: generatedData.bgMusicTheme || "cinematic",
        aspectRatio,
        durationOption: durationToUse,
        stylePreset,
        language: languageOption,
        voiceName: selectedVoice,
        voiceGender: mainGender,
        visualEffect: visualEffectOption || "none",
        createdAt: new Date().toISOString(),
        scenes: generatedData.scenes.map((s: Scene, idx: number) => {
          let scVoice = selectedVoice;
          let scGender: "male" | "female" = mainGender;

          if (selectedVoice === "alternate") {
            if (idx % 2 === 0) {
              scVoice = "Charon";
              scGender = "male";
            } else {
              scVoice = "Kore";
              scGender = "female";
            }
          }

          return {
            ...s,
            voiceName: scVoice,
            voiceGender: scGender,
            imageUrl: undefined,
            voiceAudioUrl: undefined
          };
        })
      };

      // Add to projects list and select it
      setProjectsList(prev => [freshProject, ...prev]);
      setCurrentProject(freshProject);
      setCurrentSceneIndex(0);
      setElapsedTime(0);
      setSceneProgress(0);
      setIsPlaying(false);

      // Now proactively trigger batch generation of scene images!
      setGenerationLog(prev => [...prev, "Proactively pre-rendering high-quality visual frames..."]);
      triggerBatchVisualGenerations(freshProject);

      return freshProject;

    } catch (err: any) {
      console.error(err);
      setGenerationLog(prev => [...prev, `⚠️ Error: ${err.message}. Gracefully falling back to layout model.`]);
      return null;
    } finally {
      setIsGeneratingScript(false);
    }
  };

  // --- AI CHATBOT DIRECTOR HANDLER ---
  const handleSendChatMessage = async (
    overridePrompt?: string,
    overrideDuration?: "15s" | "short" | "extended" | "cinematic"
  ) => {
    const textToSend = overridePrompt || chatInput;
    if (!textToSend.trim() || isGeneratingScript) return;

    const selectedDur = overrideDuration || durationOption;
    const userMsgId = `user-${Date.now()}`;
    const botMsgId = `bot-${Date.now()}`;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMsg = {
      id: userMsgId,
      sender: "user" as const,
      text: textToSend,
      timestamp: timeStr
    };

    const newBotMsg = {
      id: botMsgId,
      sender: "bot" as const,
      text: `প্রম্পট গ্রহণ করা হয়েছে! 🎬\n"${textToSend}" নিয়ে ${selectedDur === "15s" ? "১৫ সেকেন্ডের রিলস" : selectedDur === "short" ? "৩০ সেকেন্ডের ক্লিপ" : selectedDur === "extended" ? "১ মিনিটের ভিডিও" : "২+ মিনিটের সিনেমা"} তৈরির কাজ শুরু করা হলো...`,
      timestamp: timeStr,
      isGeneratingMovie: true
    };

    setChatMessages(prev => [...prev, newUserMsg, newBotMsg]);
    setChatInput("");

    const createdProject = await handleGenerateScript(undefined, textToSend, selectedDur);

    if (createdProject) {
      setChatMessages(prev => prev.map(m => {
        if (m.id === botMsgId) {
          return {
            ...m,
            text: `✅ আপনার মুভি সফলভাবে তৈরি করা হয়েছে!\n\n🎬 শিরোনাম: "${createdProject.title}"\n⏱️ মোট দৃশ্য: ${createdProject.scenes.length}টি সিন\n\nডানপাশের ক্যানভাসে ভিডিও প্লে করে দেখুন অথবা উপরে 'Export Movie' বাটনে ক্লিক করে ডাউনলোড করুন। 🚀`,
            isGeneratingMovie: false,
            movieTitle: createdProject.title
          };
        }
        return m;
      }));
    } else {
      setChatMessages(prev => prev.map(m => {
        if (m.id === botMsgId) {
          return {
            ...m,
            text: `⚠️ ভিডিও তৈরিতে কিছু সমস্যা হয়েছিল, তবে বিকল্প টেমপ্লেট দিয়ে প্রজেক্ট লোড করা হয়েছে। ক্যানভাসে দেখুন!`,
            isGeneratingMovie: false
          };
        }
        return m;
      }));
    }
  };

  // Pre-generate images & voiceovers for ALL project scenes to ensure full video creation
  const triggerBatchVisualGenerations = async (proj: Project) => {
    setIsBatchGeneratingAll(true);
    try {
      setGenerationLog(prev => [...prev, "Proactively rendering high-quality visual frames and voiceovers for ALL scenes..."]);
      for (const sc of proj.scenes) {
        if (!sc.imageUrl) {
          await generateSceneVisual(sc.id, proj);
        }
        if (!sc.voiceAudioUrl) {
          await generateSceneVoiceover(sc.id, undefined, undefined, proj);
        }
      }
    } catch (e) {
      console.log("Batch generation error:", e);
    } finally {
      setIsBatchGeneratingAll(false);
    }
  };

  const handleBatchGenerateAllScenes = async () => {
    setIsBatchGeneratingAll(true);
    try {
      for (const sc of currentProject.scenes) {
        await generateSceneVisual(sc.id, currentProject);
        await generateSceneVoiceover(sc.id, undefined, undefined, currentProject);
      }
    } catch (err) {
      console.error("Batch scene generation error:", err);
    } finally {
      setIsBatchGeneratingAll(false);
    }
  };

  // --- WORKSPACE OPERATIONS ---
  // Generate Visual image for a specific scene
  const generateSceneVisual = async (sceneId: number, proj = currentProject) => {
    setSceneBeingGenerated(sceneId);

    const patchScene = (patch: Partial<Scene>) => {
      setCurrentProject(prev =>
        prev.id === proj.id
          ? { ...prev, scenes: prev.scenes.map(s => (s.id === sceneId ? { ...s, ...patch } : s)) }
          : prev
      );
      setProjectsList(prev =>
        prev.map(p =>
          p.id === proj.id
            ? { ...p, scenes: p.scenes.map(s => (s.id === sceneId ? { ...s, ...patch } : s)) }
            : p
        )
      );
    };

    patchScene({ isGeneratingImage: true });

    const activeScene = proj.scenes.find(s => s.id === sceneId);
    if (!activeScene) {
      setSceneBeingGenerated(null);
      return;
    }

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: activeScene.visualPrompt,
          preset: proj.stylePreset
        })
      });

      if (!response.ok) {
        throw new Error("API limits hit");
      }

      const result = await response.json();
      patchScene({ imageUrl: result.imageUrl, isGeneratingImage: false });
    } catch (err: any) {
      console.log("Client-side image generation exception, activating Unsplash stock layout");

      const p = (activeScene.visualPrompt || "").toLowerCase();
      let fallbackUrl = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop";

      if (p.includes("space") || p.includes("mars") || p.includes("galaxy") || p.includes("astronaut") || p.includes("star") || p.includes("cosmos")) {
        fallbackUrl = "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("cyberpunk") || p.includes("neon") || p.includes("futuristic") || p.includes("hologram") || p.includes("city")) {
        fallbackUrl = "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("ocean") || p.includes("underwater") || p.includes("sea") || p.includes("sub") || p.includes("fish")) {
        fallbackUrl = "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("nature") || p.includes("forest") || p.includes("mountain") || p.includes("river") || p.includes("tree")) {
        fallbackUrl = "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("ancient") || p.includes("temple") || p.includes("castle") || p.includes("history")) {
        fallbackUrl = "https://images.unsplash.com/photo-1461696114087-3972713f9cc5?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("sunset") || p.includes("sunrise") || p.includes("evening")) {
        fallbackUrl = "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("robot") || p.includes("ai") || p.includes("cyborg") || p.includes("android")) {
        fallbackUrl = "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("dhaka") || p.includes("bangladesh") || p.includes("bengali") || p.includes("padma") || p.includes("village")) {
        fallbackUrl = "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("horror") || p.includes("spooky") || p.includes("ghost") || p.includes("haunted")) {
        fallbackUrl = "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("fantasy") || p.includes("magic") || p.includes("fairy") || p.includes("surreal")) {
        fallbackUrl = "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("car") || p.includes("race") || p.includes("speed") || p.includes("drive")) {
        fallbackUrl = "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop";
      } else if (p.includes("beach") || p.includes("island") || p.includes("sand") || p.includes("tropical")) {
        fallbackUrl = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop";
      }

      patchScene({ imageUrl: fallbackUrl, isGeneratingImage: false });
    } finally {
      setSceneBeingGenerated(null);
    }
  };

  // Helper to shift audio pitch & formant for character voice differentiation
  const generateCharacterPitchShiftedAudio = async (
    audioUrl: string, 
    voiceName?: string, 
    gender?: "male" | "female", 
    emotion?: string
  ): Promise<string> => {
    try {
      const vName = (voiceName || "").toLowerCase();
      const vGender = gender || (vName.includes("charon") || vName.includes("fenrir") || vName.includes("puck") || vName.includes("zephyr") || vName.includes("male") ? "male" : "female");
      
      let pitchOffset = vGender === "male" ? 0.78 : 1.25;
      let rateOffset = 1.0;

      // Age & Character Voice Acoustic Tuning
      if (vName.includes("toya")) { pitchOffset = 1.72; rateOffset = 1.05; } // Child Girl 8 yrs
      else if (vName.includes("sami")) { pitchOffset = 1.58; rateOffset = 1.05; } // Child Boy 10 yrs
      else if (vName.includes("farhan")) { pitchOffset = 1.10; rateOffset = 1.02; } // Teen Boy 16 yrs
      else if (vName.includes("tanisha")) { pitchOffset = 1.45; rateOffset = 1.04; } // Teen Girl 17 yrs
      else if (vName.includes("nadiagrandmother") || vName.includes("nadia")) { pitchOffset = 0.88; rateOffset = 0.90; } // Senior Female 68 yrs
      else if (vName.includes("zephyr") || vName.includes("grandfather")) { pitchOffset = 0.52; rateOffset = 0.85; } // Senior Male 72 yrs
      else if (vName.includes("charonsage") || vName.includes("sage")) { pitchOffset = 0.46; rateOffset = 0.85; } // Senior Sage Male 65 yrs
      else if (vName.includes("koremother") || vName.includes("mother")) { pitchOffset = 1.08; rateOffset = 0.92; } // Mature Mother 48 yrs
      else if (vName.includes("charon")) { pitchOffset = 0.62; rateOffset = 0.95; }
      else if (vName.includes("fenrir")) { pitchOffset = 0.76; rateOffset = 1.02; }
      else if (vName.includes("puck")) { pitchOffset = 0.88; rateOffset = 1.02; }
      else if (vName.includes("marcus")) { pitchOffset = 0.82; rateOffset = 1.02; }
      else if (vName.includes("david")) { pitchOffset = 0.65; rateOffset = 0.94; }
      else if (vName.includes("adam")) { pitchOffset = 0.68; rateOffset = 0.92; }
      else if (vName.includes("kore")) { pitchOffset = 1.25; rateOffset = 1.02; }
      else if (vName.includes("aoede")) { pitchOffset = 1.15; rateOffset = 0.94; }
      else if (vName.includes("elena")) { pitchOffset = 1.35; rateOffset = 0.96; }
      else if (vName.includes("sophia")) { pitchOffset = 1.28; rateOffset = 0.96; }
      else if (vName.includes("maya")) { pitchOffset = 1.40; rateOffset = 1.05; }
      else if (vName.includes("aria")) { pitchOffset = 1.10; rateOffset = 0.90; }
      else if (vName.includes("nora")) { pitchOffset = 1.50; rateOffset = 1.02; }

      // Emotion modifiers
      if (emotion === "energetic") { pitchOffset *= 1.08; rateOffset *= 1.05; }
      else if (emotion === "calm") { pitchOffset *= 0.92; rateOffset *= 0.92; }
      else if (emotion === "dramatic") { pitchOffset *= 0.85; rateOffset *= 0.94; }
      else if (emotion === "happy") { pitchOffset *= 1.12; rateOffset *= 1.04; }
      else if (emotion === "sad") { pitchOffset *= 0.84; rateOffset *= 0.88; }
      else if (emotion === "suspenseful") { pitchOffset *= 0.80; rateOffset *= 0.90; }
      else if (emotion === "whisper") { pitchOffset *= 0.95; rateOffset *= 0.85; }

      const res = await fetch(audioUrl);
      const arrayBuffer = await res.arrayBuffer();

      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const tempCtx = new AudioCtxClass();
      const decodedBuffer = await tempCtx.decodeAudioData(arrayBuffer);

      // Perform Time-Domain Overlap-Add Granular Pitch Shift
      const numChannels = decodedBuffer.numberOfChannels;
      const sampleRate = decodedBuffer.sampleRate;
      const inputLength = decodedBuffer.length;
      
      const effectiveSpeed = Math.min(1.3, Math.max(0.7, rateOffset));
      const outputLength = Math.floor(inputLength / effectiveSpeed);
      
      const grainSize = Math.floor(sampleRate * 0.032);
      const hopSizeOut = Math.floor(grainSize * 0.5);

      const win = new Float32Array(grainSize);
      for (let i = 0; i < grainSize; i++) {
        win[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (grainSize - 1)));
      }

      const shiftedBuf = tempCtx.createBuffer(numChannels, outputLength, sampleRate);
      for (let ch = 0; ch < numChannels; ch++) {
        const inData = decodedBuffer.getChannelData(ch);
        const outData = shiftedBuf.getChannelData(ch);
        let outPos = 0;
        let inPos = 0;

        while (outPos + grainSize < outputLength && inPos + grainSize * pitchOffset < inputLength) {
          for (let i = 0; i < grainSize; i++) {
            const readIdx = inPos + i * pitchOffset;
            const rFloor = Math.floor(readIdx);
            const rCeil = Math.min(inputLength - 1, rFloor + 1);
            const frac = readIdx - rFloor;
            const val = (1 - frac) * inData[rFloor] + frac * inData[rCeil];
            outData[outPos + i] += val * win[i];
          }
          outPos += hopSizeOut;
          inPos += hopSizeOut * effectiveSpeed;
        }
      }

      const offlineCtx = new OfflineAudioContext(1, outputLength, sampleRate);
      const source = offlineCtx.createBufferSource();
      source.buffer = shiftedBuf;

      const nodes: AudioNode[] = [source];

      if (vGender === "female") {
        const hp = offlineCtx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 150;
        nodes.push(hp);

        const hs = offlineCtx.createBiquadFilter();
        hs.type = "highshelf";
        hs.frequency.value = 3600;
        hs.gain.value = 4.0;
        nodes.push(hs);
      } else {
        const ls = offlineCtx.createBiquadFilter();
        ls.type = "lowshelf";
        ls.frequency.value = 110;
        ls.gain.value = 8.0;
        nodes.push(ls);
      }

      const compressor = offlineCtx.createDynamicsCompressor();
      compressor.threshold.value = -12;
      compressor.knee.value = 8;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.1;
      nodes.push(compressor);

      for (let i = 0; i < nodes.length - 1; i++) {
        nodes[i].connect(nodes[i + 1]);
      }
      nodes[nodes.length - 1].connect(offlineCtx.destination);

      source.start(0);

      const renderedBuffer = await offlineCtx.startRendering();
      tempCtx.close();

      const channelData = renderedBuffer.getChannelData(0);
      const dataSize = channelData.length * 2;
      const wavBuffer = new ArrayBuffer(44 + dataSize);
      const view = new DataView(wavBuffer);

      const writeString = (offset: number, str: string) => {
        for (let i = 0; i < str.length; i++) {
          view.setUint8(offset + i, str.charCodeAt(i));
        }
      };

      writeString(0, "RIFF");
      view.setUint32(4, 36 + dataSize, true);
      writeString(8, "WAVE");
      writeString(12, "fmt ");
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, 1, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * 2, true);
      view.setUint16(32, 2, true);
      view.setUint16(34, 16, true);
      writeString(36, "data");
      view.setUint32(40, dataSize, true);

      let offset = 44;
      for (let i = 0; i < channelData.length; i++) {
        const sample = Math.max(-1, Math.min(1, channelData[i]));
        view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
        offset += 2;
      }

      let binary = "";
      const bytes = new Uint8Array(wavBuffer);
      for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return `data:audio/wav;base64,${btoa(binary)}`;
    } catch (err) {
      console.error("Pitch shift transformation error:", err);
      return audioUrl;
    }
  };

  // Generate real audio TTS Voiceover for a specific scene using Gemini model
  const generateSceneVoiceover = async (
    sceneId: number,
    targetVoiceName?: string,
    targetEmotion?: string,
    projOverride?: Project
  ) => {
    const targetProj = projOverride || currentProject;
    const activeScene = targetProj.scenes.find(s => s.id === sceneId);
    if (!activeScene) return;

    const voiceToUse = targetVoiceName || activeScene.voiceName || targetProj.voiceName || selectedVoice || "Kore";
    const emotionToUse = targetEmotion || activeScene.emotion || "natural";
    const voiceObj = NEWS_ANCHOR_VOICES.find(v => v.id === voiceToUse || v.geminiVoice === voiceToUse);
    const genderToUse = voiceObj ? voiceObj.gender : (voiceToUse.toLowerCase().includes("male") || ["Charon", "Fenrir", "Puck", "Adam", "David", "Marcus", "Sami", "Farhan", "Zephyr", "CharonSage"].includes(voiceToUse) ? "male" : "female");

    const patchScene = (patch: Partial<Scene>) => {
      setCurrentProject(prev =>
        prev.id === targetProj.id
          ? { ...prev, scenes: prev.scenes.map(s => (s.id === sceneId ? { ...s, ...patch } : s)) }
          : prev
      );
      setProjectsList(prev =>
        prev.map(p =>
          p.id === targetProj.id
            ? { ...p, scenes: p.scenes.map(s => (s.id === sceneId ? { ...s, ...patch } : s)) }
            : p
        )
      );
    };

    patchScene({ isGeneratingVoice: true, voiceName: voiceToUse, voiceGender: genderToUse, emotion: emotionToUse });

    try {
      const response = await fetch("/api/generate-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: activeScene.voiceoverText,
          voiceId: voiceObj?.id || voiceToUse,
          geminiVoice: voiceObj?.geminiVoice,
          voiceName: voiceObj?.name || voiceToUse,
          gender: genderToUse,
          description: voiceObj?.description || "Female news presenter",
          promptStyle: voiceObj?.description || voiceObj?.bnDescription || "Clear female voice narration",
          emotion: emotionToUse
        })
      });

      if (!response.ok) throw new Error("Voice API response error.");

      const result = await response.json();

      const rawAudio = result.audioUrl
        ? result.audioUrl
        : result.base64Audio
          ? (result.base64Audio.startsWith("data:") ? result.base64Audio : `data:${result.mimeType || "audio/wav"};base64,${result.base64Audio}`)
          : undefined;

      let formattedAudio = rawAudio;
      if (rawAudio && !result.isGeminiTTS) {
        formattedAudio = await generateCharacterPitchShiftedAudio(rawAudio, voiceToUse, genderToUse, emotionToUse);
      }

      patchScene({
        voiceAudioUrl: formattedAudio,
        voiceName: voiceToUse,
        voiceGender: genderToUse,
        emotion: emotionToUse,
        isGeneratingVoice: false
      });

      // Play immediately if user triggered single-scene preview (not background batch)
      if (!projOverride && formattedAudio && currentSceneIndex === targetProj.scenes.findIndex(s => s.id === sceneId)) {
        try {
          stopVoiceover();
          const playResult = playPcmBase64(formattedAudio, 24000);
          setActiveSpeechSource(playResult);
        } catch {}
      }
    } catch (err) {
      console.error("Voice translation failure:", err);
      patchScene({ isGeneratingVoice: false });
    }
  };

  // --- TIMELINE MANUAL EDITS ---
  const handleUpdateSceneText = (sceneId: number, field: "voiceoverText" | "subtitle" | "visualPrompt", text: string) => {
    const updatedScenes = currentProject.scenes.map(s => 
      s.id === sceneId ? { ...s, [field]: text } : s
    );
    updateProjectState({ ...currentProject, scenes: updatedScenes });
  };

  const handleDeleteScene = (sceneId: number) => {
    if (currentProject.scenes.length <= 1) return; // Must have at least 1 scene
    const updatedScenes = currentProject.scenes.filter(s => s.id !== sceneId);
    
    // Remap sequential IDs
    const remapped = updatedScenes.map((s, idx) => ({ ...s, id: idx + 1 }));
    
    // Safeguard current index
    if (currentSceneIndex >= remapped.length) {
      setCurrentSceneIndex(remapped.length - 1);
    }
    
    updateProjectState({ ...currentProject, scenes: remapped });
  };

  const handleInsertScene = (index: number) => {
    const prevScene = currentProject.scenes[index];
    const newScene: Scene = {
      id: Date.now(), // temporary
      title: `Sec Segment ${index + 2}`,
      duration: 7,
      visualPrompt: prevScene ? prevScene.visualPrompt : "Cinematic futuristic landscape, high-tech, stunning morning light.",
      voiceoverText: currentProject.language.includes("Bengali") 
        ? "এই সুন্দর নতুন দৃশ্যে আমাদের অভিযান আরও রোমাঞ্চকর হয়ে উঠছে।" 
        : "Our adventure unfolds further in this newly rendered segment.",
      subtitle: currentProject.language.includes("Bengali") 
        ? "আমাদের অভিযান আরও রোমাঞ্চকর হয়ে উঠছে।" 
        : "Adventures continuing in this new chapter.",
      cameraStyle: "Zoom In Cinematic",
    };

    const reordered = [...currentProject.scenes];
    reordered.splice(index + 1, 0, newScene);
    
    // Reindex IDs
    const remapped = reordered.map((s, idx) => ({ ...s, id: idx + 1 }));
    updateProjectState({ ...currentProject, scenes: remapped });
    setCurrentSceneIndex(index + 1);
  };

  // Duplicate specific scene trigger
  const handleDuplicateScene = (scene: Scene, index: number) => {
    const duplicated: Scene = {
      ...scene,
      id: Date.now(), // fresh ID
      title: `${scene.title} (Copy)`
    };
    const reordered = [...currentProject.scenes];
    reordered.splice(index + 1, 0, duplicated);

    // Reindex IDs
    const remapped = reordered.map((s, idx) => ({ ...s, id: idx + 1 }));
    updateProjectState({ ...currentProject, scenes: remapped });
    setCurrentSceneIndex(index + 1);
  };

  // Choose a pre-made template project
  const handleLoadTemplate = (tpl: Project) => {
    // Generate a fresh instance
    const cleanInstance: Project = {
      ...tpl,
      id: `project-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setProjectsList(prev => [cleanInstance, ...prev]);
    setCurrentProject(cleanInstance);
    setVisualEffectOption(cleanInstance.visualEffect || "none");
    setCurrentSceneIndex(0);
    setElapsedTime(0);
    setSceneProgress(0);
    setIsPlaying(false);
  };

  // --- REAL CANVAS & MEDIARECORDER VIDEO EXPORT ENGINE ---
  const handleExportVideo = () => {
    setShowExportModal(true);
    setIsExporting(false);
    setExportProgress(0);
    setExportSuccess(false);
    setExportResolution("1080p");
    setExportedVideoUrl(null);
  };

  const renderProjectToVideoBlob = async (
    project: Project,
    resolution: string,
    onProgress: (pct: number) => void
  ): Promise<{ blobUrl: string; fileName: string }> => {
    const width = resolution === '4k' ? 3840 : 1920;
    const height = resolution === '4k' ? 2160 : 1080;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context failed");

    // Audio setup
    const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
    const audioCtx = new AudioCtxClass();
    const dest = audioCtx.createMediaStreamDestination();

    // Canvas stream
    const canvasStream = canvas.captureStream(30); // 30 fps
    const combinedStream = new MediaStream([
      ...canvasStream.getVideoTracks(),
      ...dest.stream.getAudioTracks()
    ]);

    let mimeType = 'video/webm;codecs=vp9,opus';
    if (!MediaRecorder.isTypeSupported(mimeType)) {
      mimeType = 'video/webm;codecs=vp8,opus';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm';
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          mimeType = 'video/mp4';
        }
      }
    }

    const mediaRecorder = new MediaRecorder(combinedStream, { mimeType });
    const chunks: Blob[] = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        chunks.push(e.data);
      }
    };

    const recordingPromise = new Promise<Blob>((resolve, reject) => {
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        resolve(blob);
      };
      mediaRecorder.onerror = (e) => reject(e);
    });

    mediaRecorder.start(100);

    // Pre-load scene images
    const loadedImages: Map<number, HTMLImageElement> = new Map();
    for (const scene of project.scenes) {
      if (scene.imageUrl) {
        try {
          const img = new Image();
          img.crossOrigin = "anonymous";
          await new Promise((res) => {
            img.onload = res;
            img.onerror = res;
            img.src = scene.imageUrl!;
          });
          loadedImages.set(scene.id, img);
        } catch (e) {
          console.log("Failed loading image for scene", scene.id);
        }
      }
    }

    const totalDuration = project.scenes.reduce((sum, s) => sum + s.duration, 0) || 1;
    let elapsedTimeAccum = 0;

    // Render scenes sequentially frame by frame
    for (let sIdx = 0; sIdx < project.scenes.length; sIdx++) {
      const scene = project.scenes[sIdx];
      const sceneImg = loadedImages.get(scene.id);
      const frameRate = 30;
      const totalFrames = Math.max(30, (scene.duration || 5) * frameRate);

      // Try playing voiceover audio if base64Audio present
      let sceneVoiceAudio: HTMLAudioElement | null = null;
      if (scene.voiceAudioUrl) {
        try {
          const audioSrc = scene.voiceAudioUrl.startsWith("data:") 
            ? scene.voiceAudioUrl 
            : `data:audio/wav;base64,${scene.voiceAudioUrl}`;
          sceneVoiceAudio = new Audio(audioSrc);
          sceneVoiceAudio.crossOrigin = "anonymous";
          const vSource = audioCtx.createMediaElementSource(sceneVoiceAudio);
          const vGain = audioCtx.createGain();
          vGain.gain.value = 1.0;
          vSource.connect(vGain);
          vGain.connect(dest);
          sceneVoiceAudio.play().catch(() => {});
        } catch (e) {
          console.log("Scene voice audio setup error:", e);
        }
      }

      for (let frame = 0; frame < totalFrames; frame++) {
        const progressInScene = frame / totalFrames; // 0 to 1
        const currentGlobalTime = elapsedTimeAccum + (frame / frameRate);
        onProgress(Math.min(99, Math.round((currentGlobalTime / totalDuration) * 100)));

        // Draw background
        ctx.fillStyle = "#020617";
        ctx.fillRect(0, 0, width, height);

        if (sceneImg && sceneImg.complete && sceneImg.naturalWidth > 0) {
          // Ken burns effect: slight zoom or pan
          const zoom = 1 + progressInScene * 0.08;
          const panX = (progressInScene - 0.5) * (width * 0.03);
          const drawW = width * zoom;
          const drawH = height * zoom;
          const drawX = (width - drawW) / 2 + panX;
          const drawY = (height - drawH) / 2;

          ctx.drawImage(sceneImg, drawX, drawY, drawW, drawH);
        } else {
          // Aesthetic gradient background if no image
          const grad = ctx.createLinearGradient(0, 0, width, height);
          grad.addColorStop(0, "#0f172a");
          grad.addColorStop(0.5, "#1e1b4b");
          grad.addColorStop(1, "#020617");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
        }

        // Draw Vignette
        const gradVignette = ctx.createRadialGradient(width/2, height/2, width*0.3, width/2, height/2, width*0.7);
        gradVignette.addColorStop(0, "rgba(0,0,0,0)");
        gradVignette.addColorStop(1, "rgba(0,0,0,0.6)");
        ctx.fillStyle = gradVignette;
        ctx.fillRect(0, 0, width, height);

        // Draw Header Overlay / Live Badge
        ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
        ctx.fillRect(width * 0.03, height * 0.04, width * 0.94, height * 0.07);
        ctx.strokeStyle = "rgba(6, 182, 212, 0.4)";
        ctx.lineWidth = Math.max(2, width * 0.001);
        ctx.strokeRect(width * 0.03, height * 0.04, width * 0.94, height * 0.07);

        // Live tag
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(width * 0.05, height * 0.055, width * 0.06, height * 0.04);
        ctx.fillStyle = "#ffffff";
        ctx.font = `bold ${Math.round(height * 0.022)}px sans-serif`;
        ctx.fillText("LIVE", width * 0.062, height * 0.082);

        // Title & scene number
        ctx.fillStyle = "#06b6d4";
        ctx.font = `bold ${Math.round(height * 0.024)}px sans-serif`;
        ctx.fillText(`SCENE ${sIdx + 1}/${project.scenes.length}: ${scene.title}`, width * 0.13, height * 0.082);

        // Watermark
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.font = `bold ${Math.round(height * 0.022)}px sans-serif`;
        ctx.fillText("xAI Grok 3 Studio", width * 0.82, height * 0.082);

        // Subtitle Lower-Third Box
        const subText = scene.subtitle || scene.voiceoverText;
        if (subText) {
          ctx.fillStyle = "rgba(2, 6, 23, 0.85)";
          const subBoxY = height * 0.82;
          const subBoxH = height * 0.13;
          ctx.fillRect(width * 0.05, subBoxY, width * 0.9, subBoxH);
          ctx.strokeStyle = "rgba(6, 182, 212, 0.8)";
          ctx.lineWidth = Math.max(2, width * 0.002);
          ctx.strokeRect(width * 0.05, subBoxY, width * 0.9, subBoxH);

          // Accent bar on left of subtitle
          ctx.fillStyle = "#06b6d4";
          ctx.fillRect(width * 0.05, subBoxY, width * 0.01, subBoxH);

          // Subtitle Text
          ctx.fillStyle = "#ffffff";
          ctx.font = `bold ${Math.round(height * 0.028)}px sans-serif`;
          ctx.fillText(subText.slice(0, 90), width * 0.08, subBoxY + subBoxH * 0.6, width * 0.84);
        }

        await new Promise(r => setTimeout(r, 1000 / frameRate));
      }

      if (sceneVoiceAudio) {
        try {
          sceneVoiceAudio.pause();
          sceneVoiceAudio.currentTime = 0;
        } catch (e) {}
      }
      elapsedTimeAccum += scene.duration;
    }

    mediaRecorder.stop();
    const finalBlob = await recordingPromise;
    try {
      if (audioCtx.state !== 'closed') {
        await audioCtx.suspend();
        await audioCtx.close();
      }
    } catch (e) {}

    const blobUrl = URL.createObjectURL(finalBlob);
    const ext = mimeType.includes("mp4") ? "mp4" : "webm";
    const fileName = `${project.title.replace(/[^a-zA-Z0-9]/g, "_")}_GrokMovie.${ext}`;

    onProgress(100);
    return { blobUrl, fileName };
  };

  const startExportRender = async () => {
    setIsExporting(true);
    setExportProgress(5);
    setExportSuccess(false);
    setExportedVideoUrl(null);

    try {
      // 1. Ensure all scene images exist
      for (const sc of currentProject.scenes) {
        if (!sc.imageUrl) {
          await generateSceneVisual(sc.id, currentProject);
        }
      }

      // 2. Render to real video file blob
      const result = await renderProjectToVideoBlob(currentProject, exportResolution, (pct) => {
        setExportProgress(pct);
      });

      setExportedVideoUrl(result.blobUrl);
      setExportedFileName(result.fileName);
      setExportSuccess(true);
    } catch (err) {
      console.error("Video export fallback:", err);
      // Fallback JSON project package
      const projectJson = JSON.stringify(currentProject, null, 2);
      const blob = new Blob([projectJson], { type: "application/json" });
      const fallbackUrl = URL.createObjectURL(blob);
      setExportedVideoUrl(fallbackUrl);
      setExportedFileName(`${currentProject.title.replace(/\s+/g, '_')}_storyboard.json`);
      setExportSuccess(true);
    } finally {
      setIsExporting(false);
    }
  };

  // Total project run-time calculation
  const totalProjectDuration = currentProject.scenes.reduce((sum, s) => sum + s.duration, 0);

  // Return corresponding CSS camera zoom according to selection
  const getCameraMotionClass = (style: string) => {
    const s = style.toLowerCase();
    if (s.includes("zoomin")) return "animate-camera-zoomin";
    if (s.includes("left")) return "animate-camera-panleft";
    if (s.includes("right")) return "animate-camera-panright";
    if (s.includes("tiltup") || s.includes("up")) return "animate-camera-tiltup";
    if (s.includes("orbit")) return "animate-camera-orbit";
    return "animate-camera-zoomin"; // base fallback
  };

  if (appMode === "hub") {
    return (
      <StudioHubShell
        projects={projectsList}
        currentProject={currentProject}
        onOpenVideoEditor={(proj, initialTab) => {
          if (proj) setCurrentProject(proj);
          if (initialTab) setActiveTab(initialTab);
          setAppMode("web");
        }}
        onOpenExternalApp={(mode) => setAppMode(mode)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-zinc-100 font-sans flex flex-col antialiased selection:bg-white selection:text-black">
      
      {/* COMPACT WORKSPACE HEADER WITH HOME RETURN */}
      <header className="border-b border-white/[0.07] bg-[#0D0D0F]/95 backdrop-blur-md px-3 sm:px-6 py-2.5 flex items-center justify-between sticky top-0 z-40 gap-3" id="grok-editor-header">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setAppMode("hub")}
            className="min-h-[40px] px-3 rounded-xl bg-[#1A1A1D] hover:bg-[#252529] border border-white/[0.08] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>← Home</span>
          </button>
          <span className="text-sm font-bold font-display tracking-tight text-white whitespace-nowrap hidden sm:inline">
            {appMode === "web"
              ? "Video Editor"
              : appMode === "voice"
              ? "Voice Studio"
              : appMode === "gemini"
              ? "AI Script Director"
              : appMode === "flutter"
              ? "Flutter Studio"
              : "Admin Portal"}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          <div className="hidden md:flex bg-[#1A1A1D] p-1 rounded-xl border border-white/[0.07] text-xs whitespace-nowrap">
            <button
              onClick={() => setAppMode("web")}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                appMode === "web" ? "bg-white text-black font-semibold" : "text-zinc-400 hover:text-white"
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              Video Editor
            </button>
            <button
              onClick={() => setAppMode("voice")}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                appMode === "voice" ? "bg-white text-black font-semibold" : "text-zinc-400 hover:text-white"
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              Voice Studio
            </button>
            <button
              onClick={() => setAppMode("gemini")}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                appMode === "gemini" ? "bg-white text-black font-semibold" : "text-zinc-400 hover:text-white"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI Director
            </button>
            <button
              onClick={() => setAppMode("flutter")}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                appMode === "flutter" ? "bg-white text-black font-semibold" : "text-zinc-400 hover:text-white"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Flutter
            </button>
            <button
              onClick={() => setAppMode("admin")}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                appMode === "admin" ? "bg-white text-black font-semibold" : "text-zinc-400 hover:text-white"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin
            </button>
          </div>

          {appMode === "web" && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const currSc = currentProject?.scenes?.[currentSceneIndex] || currentProject?.scenes?.[0];
                  setImageModalPrompt(currSc?.visualPrompt || "");
                  setImageModalTargetScene(currSc?.id || 1);
                  setImageModalStyle(currentProject?.stylePreset || "Cinematic Epic");
                  setModalImagePreview(currSc?.imageUrl || null);
                  setShowImageModal(true);
                }}
                className="min-h-[38px] flex items-center gap-1.5 bg-[#1A1A1D] hover:bg-[#27272B] text-white border border-white/[0.1] font-semibold text-xs py-1.5 px-3 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                title="Open AI Image Generator Studio"
              >
                <ImageIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Image</span>
              </button>

              <button 
                id="render-export-btn"
                onClick={handleExportVideo}
                className="min-h-[38px] flex items-center gap-1.5 bg-white hover:bg-zinc-200 text-black font-semibold text-xs py-1.5 px-3.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* WORKSPACE AREA */}
      {appMode === "voice" ? (
        <div className="flex-1 overflow-y-auto">
          <VoiceCloningStudio />
        </div>
      ) : appMode === "gemini" ? (
        <div className="flex-1 h-[calc(100vh-64px)] overflow-hidden">
          <GeminiInterfaceMock />
        </div>
      ) : appMode === "flutter" ? (
        <div className="flex-1 h-[calc(100vh-64px)] overflow-hidden">
          <FlutterMobileStudio />
        </div>
      ) : appMode === "admin" ? (
        <div className="flex-1 overflow-y-auto bg-[#0D0D0F]">
          <AdminControlStudio />
        </div>
      ) : (
        <>
          <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 min-h-[calc(100vh-64px)] xl:h-[calc(100vh-64px)] xl:overflow-hidden bg-slate-950">
        
        {/* LEFT NAV PANEL - PARAMETER CONSOLE & AI CHATBOT DIRECTOR */}
        <aside className="xl:col-span-3 border-r border-slate-900 bg-slate-900/30 p-5 flex flex-col justify-between overflow-y-auto h-full" id="grok-left-control-board">
          
          <div className="space-y-6">
            {/* Nav tabs */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-900 text-[11px] font-mono gap-0.5">
              <button 
                id="tab-chatbot"
                onClick={() => setActiveTab("chatbot")}
                className={`flex-1 py-1.5 px-2 rounded-md transition-all flex items-center justify-center gap-1 ${activeTab === "chatbot" ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-300 font-bold border border-cyan-500/30 shadow-sm" : "text-slate-400 hover:text-white"}`}
              >
                <Bot className="w-3.5 h-3.5 text-cyan-400" />
                AI Chat Bot
              </button>
              <button 
                id="tab-generator"
                onClick={() => setActiveTab("generator")}
                className={`flex-1 py-1.5 px-1.5 rounded-md transition-all flex items-center justify-center gap-1 ${activeTab === "generator" ? "bg-slate-900 text-cyan-400 font-medium" : "text-slate-400 hover:text-white"}`}
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Prompt Base
              </button>
              <button 
                id="tab-templates"
                onClick={() => setActiveTab("templates")}
                className={`flex-1 py-1.5 px-1.5 rounded-md transition-all flex items-center justify-center gap-1 ${activeTab === "templates" ? "bg-slate-900 text-cyan-400 font-medium" : "text-slate-400 hover:text-white"}`}
              >
                <Layers className="w-3.5 h-3.5 text-violet-400" />
                Templates
              </button>
              <button 
                id="tab-history"
                onClick={() => setActiveTab("history")}
                className={`flex-1 py-1.5 px-1.5 rounded-md transition-all flex items-center justify-center gap-1 ${activeTab === "history" ? "bg-slate-900 text-cyan-400 font-medium" : "text-slate-400 hover:text-white"}`}
              >
                <History className="w-3.5 h-3.5 text-indigo-400" />
                History
              </button>
            </div>

            {/* TAB CONTENT 1: AI MOVIE DIRECTOR CHATBOT */}
            {activeTab === "chatbot" && (
              <div className="flex flex-col h-[calc(100vh-285px)] min-h-[440px] bg-slate-950 border border-slate-900 rounded-xl overflow-hidden relative">
                
                {/* CHAT HEADER */}
                <div className="bg-slate-900/90 px-3.5 py-2.5 border-b border-slate-800 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-lg flex items-center justify-center text-slate-950 font-bold">
                      <Bot className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center gap-1.5 font-display">
                        Grok 3 AI Movie Director
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      </h4>
                      <p className="text-[10px] text-slate-400 font-mono">প্রম্পট দিলেই হুবহু মুভি বা রিলস ভিডিও বানিয়ে দিবে</p>
                    </div>
                  </div>
                  <span className="bg-cyan-500/10 text-cyan-400 text-[9px] font-mono px-2 py-0.5 rounded border border-cyan-500/20">
                    PRO AI
                  </span>
                </div>

                {/* CHAT MESSAGES AREA */}
                <div className="flex-1 p-3 overflow-y-auto space-y-3 font-sans text-xs">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[88%] p-3 rounded-xl whitespace-pre-wrap leading-relaxed ${
                          msg.sender === "user"
                            ? "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-br-none shadow-md"
                            : "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none"
                        }`}
                      >
                        {msg.text}

                        {msg.isGeneratingMovie && (
                          <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center gap-2 text-cyan-400 text-[11px] font-mono">
                            <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                            <span>ভিডিও সিন ও ভয়েস তৈরি হচ্ছে...</span>
                          </div>
                        )}
                      </div>

                      <span className="text-[9px] text-slate-500 font-mono mt-1 px-1">
                        {msg.timestamp}
                      </span>
                    </div>
                  ))}

                  {/* CHAT PRESET QUICK ACTION CHIPS */}
                  <div className="pt-2 border-t border-slate-900/80">
                    <p className="text-[10px] text-slate-400 font-mono mb-1.5 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-cyan-400" /> দ্রুত প্রম্পট চিপস (Quick Video Presets):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: "🎬 ১৫ সে. থ্রিলার রিলস", prompt: "১৫ সেকেন্ডের থ্রিলার স্পিড কার চেইস রিলস তৈরি করো", dur: "15s" },
                        { label: "🎥 ১ মি. বাংলা খবর", prompt: "১ মিনিটের তাজা বাংলা সংবাদ কভারেজ ভিডিও বানাও", dur: "extended" },
                        { label: "🚀 ৩D সাই-ফাই মুভি", prompt: "মহাকাশ অভিযাত্রীদের ৩D সিনেমাটিক সাই-ফাই ট্রেইলার বানাও", dur: "cinematic" },
                        { label: "🐉 রূপকথার কার্টুন", prompt: "রূপকথার জাদু নগরের ফ্যান্টাসি এনিমেশন ভিডিও বানাও", dur: "short" }
                      ].map((chip, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSendChatMessage(chip.prompt, chip.dur as any)}
                          disabled={isGeneratingScript}
                          className="bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-800 hover:border-cyan-500/40 px-2 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer disabled:opacity-50 text-left"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div ref={chatBottomRef} />
                </div>

                {/* CHAT INPUT AREA */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendChatMessage();
                  }}
                  className="p-2.5 bg-slate-900 border-t border-slate-800 space-y-2 shrink-0"
                >
                  {/* DURATION SELECTOR FOR CHAT */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span className="flex items-center gap-1 text-slate-300">
                      <Clock className="w-3 h-3 text-cyan-400" />
                      ভিডিও ডিউরেশন:
                    </span>
                    <div className="flex items-center gap-1">
                      {[
                        { id: "15s", label: "15s রিল" },
                        { id: "short", label: "30s" },
                        { id: "extended", label: "1m মুভি" },
                        { id: "cinematic", label: "2m+" }
                      ].map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setDurationOption(d.id as any)}
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer ${
                            durationOption === d.id
                              ? "bg-cyan-500 text-slate-950 shadow-sm"
                              : "bg-slate-950 text-slate-400 hover:text-white"
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <textarea
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendChatMessage();
                        }
                      }}
                      placeholder="এখানে প্রম্পট লিখুন... (যেমন: ১৫ সেকেন্ডের সাই-ফাই স্পেস মুভি)"
                      rows={2}
                      className="flex-1 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none resize-none"
                    />
                    <button
                      type="submit"
                      disabled={!chatInput.trim() || isGeneratingScript}
                      className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-bold p-2.5 rounded-xl transition-all cursor-pointer h-full flex flex-col items-center justify-center gap-1 shrink-0"
                      title="Send prompt to AI Movie Director"
                    >
                      {isGeneratingScript ? (
                        <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      <span className="text-[9px] font-mono font-bold uppercase">বানান</span>
                    </button>
                  </div>
                </form>

              </div>
            )}

            {/* TAB CONTENT: THE GENERATOR ENGINE */}
            {activeTab === "generator" && (
              <form onSubmit={handleGenerateScript} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest font-mono text-slate-400 mb-2">
                    Describe your Video Story Prompt
                  </label>
                  <div className="relative">
                    <textarea 
                      id="video-prompt-textarea"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g. A gorgeous journey through the deep bioluminescent coral reefs, highlighting alien aquatic creatures and glowing hydrothermal ruins..."
                      rows={4}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-cyan-500 rounded-xl p-3.5 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 text-white transition-all resize-none"
                    />
                    <div className="absolute right-3 bottom-3 flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                      <span>Pro Model</span>
                    </div>
                  </div>
                </div>

                {/* ADVANCED MULTI-OPTIONS BOARD */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 space-y-4">
                  <h3 className="text-xs font-mono font-bold tracking-wider uppercase text-slate-400 flex items-center gap-2 border-b border-slate-900 pb-2">
                    <Settings className="w-3.5 h-3.5 text-cyan-400" />
                    Generator Preferences
                  </h3>

                  {/* Language Selector */}
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1.5 flex items-center gap-1.5">
                      <Globe className="w-3 h-3 text-cyan-400" /> Language Tone
                    </label>
                    <select 
                      id="language-select"
                      value={languageOption}
                      onChange={(e) => setLanguageOption(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs rounded-lg py-1.5 px-2 text-white outline-none focus:border-cyan-500"
                    >
                      <option value="Bengali (বাংলা)">Bengali (বাংলা Movie Voiceover)</option>
                      <option value="English">English (Hollywood Narrative)</option>
                    </select>
                  </div>

                  {/* Length Option (15s, 30s, 1 min, 2 min video options) */}
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5"><Clock className="w-3 h-3 text-cyan-400" /> Video Duration Target</span>
                      <span className="text-[10px] text-cyan-400 font-bold font-mono">15s – 1m+</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      <button
                        type="button"
                        id="duration-15s"
                        onClick={() => setDurationOption("15s")}
                        className={`py-1.5 px-2 rounded-lg text-[10px] font-semibold border font-mono transition-all flex flex-col items-center justify-center cursor-pointer ${durationOption === "15s" ? "bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/20" : "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400"}`}
                      >
                        <span className="font-bold">15s Short</span>
                        <span className="text-[8px] opacity-75">১৫ সে. রিল</span>
                      </button>
                      <button
                        type="button"
                        id="duration-short"
                        onClick={() => setDurationOption("short")}
                        className={`py-1.5 px-2 rounded-lg text-[10px] font-semibold border font-mono transition-all flex flex-col items-center justify-center cursor-pointer ${durationOption === "short" ? "bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/20" : "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400"}`}
                      >
                        <span className="font-bold">30s Short</span>
                        <span className="text-[8px] opacity-75">৩০ সে. ক্লিপ</span>
                      </button>
                      <button
                        type="button"
                        id="duration-extended"
                        onClick={() => setDurationOption("extended")}
                        className={`py-1.5 px-2 rounded-lg text-[10px] font-semibold border font-mono transition-all flex flex-col items-center justify-center cursor-pointer ${durationOption === "extended" ? "bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/20" : "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400"}`}
                      >
                        <span className="font-bold">1 min Movie</span>
                        <span className="text-[8px] opacity-75">১ মিনিট ভিডিও</span>
                      </button>
                      <button
                        type="button"
                        id="duration-cinematic"
                        onClick={() => setDurationOption("cinematic")}
                        className={`py-1.5 px-2 rounded-lg text-[10px] font-semibold border font-mono transition-all flex flex-col items-center justify-center cursor-pointer ${durationOption === "cinematic" ? "bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/20" : "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400"}`}
                      >
                        <span className="font-bold">2 min+ Feature</span>
                        <span className="text-[8px] opacity-75">২+ মিনিট সিনেমা</span>
                      </button>
                    </div>
                  </div>

                  {/* Video Style Preset */}
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1.5 flex items-center gap-1.5">
                      <Sliders className="w-3 h-3 text-cyan-400" /> Visual Preset Preset
                    </label>
                    <select 
                      id="visual-preset-select"
                      value={stylePreset}
                      onChange={(e) => setStylePreset(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs rounded-lg py-1.5 px-2 text-white outline-none focus:border-cyan-500"
                    >
                      <option value="Cinematic Epic">Cinematic Epic Film</option>
                      <option value="Futuristic Cyberpunk">Hyper-Tech Cyberpunk</option>
                      <option value="Photorealistic Portrait">UHD Photorealistic</option>
                      <option value="Anime Watercolor">Ethereal Anime Watercolor</option>
                      <option value="Retro Film Grain">80s Retro Film Grain</option>
                    </select>
                  </div>

                  {/* News Anchor Voice Selection */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                        <Radio className="w-3.5 h-3.5 text-cyan-400" /> News Anchor Voice (সংবাদ কণ্ঠ)
                      </label>
                      <button
                        type="button"
                        onClick={() => testVoiceSample(selectedVoice)}
                        className="text-[10px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800/60 transition-colors"
                        title="Test sample audio voice"
                      >
                        <Volume2 className="w-3 h-3" /> Test / শোনো
                      </button>
                    </div>
                    
                    <select 
                      id="voice-select"
                      value={selectedVoice}
                      onChange={(e) => setSelectedVoice(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs font-medium rounded-lg py-1.5 px-2 text-cyan-300 outline-none focus:border-cyan-500 cursor-pointer"
                    >
                      <optgroup label="👩 মেয়েদের সংবাদ পাঠিকা (Female News Anchors)">
                        {NEWS_ANCHOR_VOICES.filter(v => v.gender === "female" && v.id !== "alternate").map(v => (
                          <option key={v.id} value={v.id}>
                            👩 {v.bnName}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="👨 ছেলেদের সংবাদ পাঠাক (Male News Anchors)">
                        {NEWS_ANCHOR_VOICES.filter(v => v.gender === "male").map(v => (
                          <option key={v.id} value={v.id}>
                            👨 {v.bnName}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="👥 যৌথ এঙ্কর (Dual Co-Anchors)">
                        {NEWS_ANCHOR_VOICES.filter(v => v.id === "alternate").map(v => (
                          <option key={v.id} value={v.id}>
                            👥 {v.bnName}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    <p className="text-[10px] text-slate-400 font-mono mt-1">
                      {NEWS_ANCHOR_VOICES.find(v => v.id === selectedVoice)?.bnDescription}
                    </p>
                  </div>

                  {/* Aspect Ratio choice */}
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1.5 flex items-center gap-1.5">
                      <FileVideo className="w-3 h-3 text-cyan-400" /> Camera Frame Angle
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <button
                        type="button"
                        id="aspect-16-9"
                        onClick={() => setAspectRatio("16:9")}
                        className={`py-1 rounded border flex items-center justify-center gap-1 transition-all ${aspectRatio === "16:9" ? "bg-cyan-500/10 border-cyan-500 text-cyan-400" : "bg-slate-900 border-slate-800 text-slate-400"}`}
                      >
                        <span className="w-3.5 h-2 bg-current rounded-sm opacity-60"></span>
                        16:9 Landscape
                      </button>
                      <button
                        type="button"
                        id="aspect-9-16"
                        onClick={() => setAspectRatio("9:16")}
                        className={`py-1 rounded border flex items-center justify-center gap-1 transition-all ${aspectRatio === "9:16" ? "bg-cyan-500/10 border-cyan-500 text-cyan-400" : "bg-slate-900 border-slate-800 text-slate-400"}`}
                      >
                        <span className="w-2 h-3.5 bg-current rounded-sm opacity-60"></span>
                        9:16 Portrait
                      </button>
                    </div>
                  </div>

                  {/* Visual Effects CSS Filter Selector */}
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1.5 flex items-center gap-1.5">
                      <Wand2 className="w-3 h-3 text-cyan-400" /> Visual Effects Filter
                    </label>
                    <select 
                      id="visual-effects-select"
                      value={visualEffectOption}
                      onChange={(e) => setVisualEffectOption(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs text-cyan-300 font-mono font-semibold rounded-lg py-1.5 px-2 outline-none focus:border-cyan-500 cursor-pointer"
                    >
                      {VISUAL_EFFECTS.map(fx => (
                        <option key={fx.id} value={fx.id}>
                          {fx.icon} {fx.name} ({fx.badge})
                        </option>
                      ))}
                    </select>
                    <p className="text-[10px] text-slate-500 font-mono mt-1 italic">
                      {VISUAL_EFFECTS.find(v => v.id === visualEffectOption)?.description}
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  id="start-generate-btn"
                  disabled={isGeneratingScript}
                  className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg transition-all active:scale-98 flex items-center justify-center gap-2 text-sm select-none cursor-pointer"
                >
                  {isGeneratingScript ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                      Weaving Script Segments...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-slate-950 stroke-[2.5]" />
                      Assemble AI Movie Script
                    </>
                  )}
                </button>
              </form>
            )}

            {/* TAB CONTENT: PRE-MADE TEMPLATES */}
            {activeTab === "templates" && (
              <div className="space-y-3.5">
                <p className="text-xs text-slate-400">Select one of our preset multi-scene cinematic mockups built with gorgeous pre-loaded visual backdrops and pre-translated scripts.</p>
                <div className="space-y-3">
                  {SAMPLE_PROJECTS.map((tpl) => (
                    <div 
                      key={tpl.id}
                      onClick={() => handleLoadTemplate(tpl)}
                      className="group cursor-pointer p-3 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-900 hover:border-slate-700 transition-all text-left"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-xs font-semibold text-white group-hover:text-cyan-400 transition-all font-display">
                          {tpl.title}
                        </h4>
                        <span 
                          className="text-[9px] font-mono px-2 py-0.5 rounded-full border" 
                          style={{ borderColor: `${tpl.themeColor}30`, color: tpl.themeColor, backgroundColor: `${tpl.themeColor}10` }}
                        >
                          {tpl.genre}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2">{tpl.description}</p>
                      <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-slate-500">
                        <span>Scenes: {tpl.scenes.length}</span>
                        <span className="flex items-center gap-1">Language: <b className="text-slate-300">{tpl.language}</b></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB CONTENT: PROJECT HISTORY SWITCHER */}
            {activeTab === "history" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Saved Projects ({projectsList.length})</span>
                  {projectsList.length > 3 && (
                    <button 
                      onClick={() => {
                        if (confirm("Reset layout to default templates?")) {
                          setProjectsList(SAMPLE_PROJECTS);
                          setCurrentProject(SAMPLE_PROJECTS[0]);
                        }
                      }} 
                      className="text-[10px] text-red-400 hover:underline"
                    >
                      Reset All
                    </button>
                  )}
                </div>
                <div className="space-y-2 max-h-[380px] overflow-y-auto">
                  {projectsList.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => {
                        setCurrentProject(p);
                        setCurrentSceneIndex(0);
                        setElapsedTime(0);
                        setSceneProgress(0);
                        setIsPlaying(false);
                      }}
                      className={`p-3 rounded-lg flex items-center justify-between cursor-pointer transition-all border text-left ${currentProject.id === p.id ? "bg-slate-900/80 border-cyan-400/50" : "bg-slate-950 border-slate-900 hover:border-slate-800"}`}
                    >
                      <div className="truncate pr-2">
                        <h5 className="text-xs font-semibold text-white truncate">{p.title}</h5>
                        <span className="text-[9px] font-mono text-slate-500 block mt-0.5">{p.genre} — {p.scenes.length} scenes</span>
                      </div>
                      <span 
                        className="w-2 h-2 rounded-full shrink-0" 
                        style={{ backgroundColor: p.themeColor }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* BACKEND FEEDBACK LOGS DRAWER */}
          <div className="mt-6 pt-4 border-t border-slate-900">
            <h4 className="text-[10px] uppercase tracking-wider font-mono text-slate-500 font-bold mb-2">Director Generation Logs</h4>
            <div className="bg-slate-950 rounded-lg p-3 font-mono text-[10px] text-slate-400 border border-slate-900 max-h-[140px] overflow-y-auto space-y-1 text-left">
              {generationLog.length === 0 ? (
                <span className="text-slate-600 block italic">System idle. Ready to formulate videos.</span>
              ) : (
                generationLog.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-1">
                    <span className="text-cyan-500 shrink-0">&gt;</span>
                    <span className={log.startsWith("⚠️") ? "text-amber-400" : log.startsWith("✓") ? "text-emerald-400" : "text-slate-300"}>{log}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>

        {/* MIDDLE PREVIEW AREA & MULTIMEDIA WORKSTATION PLAYER */}
        <main className="xl:col-span-5 border-r border-slate-900 bg-slate-950 flex flex-col justify-between h-full" id="grok-middle-player-canvas">
          
          {/* THEATER PLAYER OVERLAY GRID */}
          <div className="flex-1 flex items-center justify-center p-6 bg-slate-950/60 relative">
            
            {/* The active scene card inside video player frame */}
            <div 
              id="cinematic-preview-frame"
              className={`relative shadow-2xl overflow-hidden bg-slate-900 transition-all duration-500 rounded-2xl flex flex-col justify-between ${
                aspectRatio === "16:9" 
                  ? "w-full aspect-[16/9] max-w-[620px]" 
                  : "h-full max-h-[460px] aspect-[9/16]"
              } border border-slate-800/80 group`}
            >
              
              {/* Scene visual snapshot */}
              <AnimatePresence mode="wait">
                <motion.div 
                  key={`${currentProject.id}-img-${currentSceneIndex}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  style={{ filter: getActiveFilterStyle(currentProject.visualEffect) }}
                  className="absolute inset-0 w-full h-full transition-all duration-500"
                >
                  {currentProject.scenes[currentSceneIndex]?.imageUrl ? (
                    <img 
                      src={currentProject.scenes[currentSceneIndex]?.imageUrl} 
                      alt={currentProject.scenes[currentSceneIndex]?.title || "Scene visual"}
                      referrerPolicy="no-referrer"
                      style={{ filter: getActiveFilterStyle(currentProject.visualEffect) }}
                      className={`w-full h-full object-cover transition-all duration-1000 ${getCameraMotionClass(currentProject.scenes[currentSceneIndex]?.cameraStyle)}`}
                    />
                  ) : (
                    // Aesthetic backdrop placeholder with active scanlines
                    <div className="w-full h-full bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950/40 flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-14 h-14 rounded-full border border-dashed border-cyan-500/40 flex items-center justify-center mb-3 animate-spin">
                        <Camera className="w-6 h-6 text-cyan-400/70" />
                      </div>
                      <h4 className="text-xs font-mono font-bold text-slate-300">Visual frame not rendered yet</h4>
                      <p className="text-[10px] text-slate-500 max-w-xs mt-1.5 font-mono">
                        {currentProject.scenes[currentSceneIndex]?.title || "Draft Scene"} (Style: {currentProject.stylePreset})
                      </p>
                      
                      <button 
                        onClick={() => {
                          const scId = currentProject.scenes[currentSceneIndex]?.id;
                          if (scId) generateSceneVisual(scId);
                        }}
                        disabled={sceneBeingGenerated === currentProject.scenes[currentSceneIndex]?.id}
                        className="mt-4 px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-[10px] cursor-pointer"
                      >
                        {sceneBeingGenerated === currentProject.scenes[currentSceneIndex]?.id ? "Rendering Frame..." : "Generate Scene Image"}
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Ambient scanlines overlay for high-tech Grok flavor */}
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.6))] z-10" />

              {/* TOP HEADER PREVIEW INFO */}
              <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                <span className="text-[10px] font-mono text-cyan-400 tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                  SCENE {currentSceneIndex + 1}/{currentProject.scenes.length}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono text-slate-300 max-w-[140px] sm:max-w-[200px] truncate">
                    🎬 {currentProject.scenes[currentSceneIndex]?.title}
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => {
                      const currSc = currentProject.scenes[currentSceneIndex];
                      setImageModalPrompt(currSc?.visualPrompt || "");
                      setImageModalTargetScene(currSc?.id || 1);
                      setImageModalStyle(currentProject.stylePreset || "Cinematic Epic");
                      setModalImagePreview(currSc?.imageUrl || null);
                      setShowImageModal(true);
                    }}
                    className="flex items-center gap-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded text-[9px] font-mono transition-colors cursor-pointer"
                    title="Generate Image for Scene"
                  >
                    <ImageIcon className="w-3 h-3 text-cyan-400" />
                    <span>ছবি তৈরি</span>
                  </button>
                </div>

                <span className="text-[10px] font-mono text-white/80 bg-white/10 px-2 py-0.5 rounded">
                  {elapsedTime.toFixed(1)}s / {currentProject.scenes[currentSceneIndex]?.duration}s
                </span>
              </div>

              {/* MIDDLE CAMERA DIRECTION DISPLAY ON HOVER */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                <div className="bg-slate-950/90 text-white font-mono text-[10px] py-1.5 px-3 rounded-md border border-slate-800 flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-cyan-400" />
                  Motion: {currentProject.scenes[currentSceneIndex]?.cameraStyle}
                </div>
              </div>

              {/* REVERSED SPEECH WAVE INDICATOR */}
              {isPlaying && speechSynthesisActive && (
                <div className="absolute top-16 right-4 z-20 bg-emerald-500/15 backdrop-blur-md px-3 py-1.5 rounded-lg border border-emerald-500/30 flex items-center gap-2">
                  <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest">Speak narrative active</span>
                  <div className="flex items-end gap-0.5 h-2.5">
                    <span className="w-0.5 h-1 bg-emerald-400 animate-[bar-bounce_0.6s_infinite_alternate]"></span>
                    <span className="w-0.5 h-2 bg-emerald-400 animate-[bar-bounce_0.6s_infinite_alternate_0.2s]"></span>
                    <span className="w-0.5 h-1.5 bg-emerald-400 animate-[bar-bounce_0.6s_infinite_alternate_0.1s]"></span>
                  </div>
                </div>
              )}

              {/* DYNAMIC KINETIC SUBTITLE OVERLAY PANEL (STRICTLY TRANSLATED TO REQUESTED BENGALI OR ENGLISH) */}
              <div className="mt-auto p-4 z-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent pt-12">
                <div className="text-center font-display leading-relaxed drop-shadow-md">
                  <p className="text-xs text-cyan-400 font-mono tracking-widest uppercase mb-1">
                    [ Subtitle Overlay ]
                  </p>
                  <p className="text-white text-sm sm:text-base font-semibold px-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {currentProject.scenes[currentSceneIndex]?.subtitle || "Rendering cinematic visual segments..."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* PLAYER CONTROLLER SLATE MODULE */}
          <div className="bg-slate-900/60 border-t border-slate-950 p-4 space-y-3" id="player-controls-slate">
            
            {/* Play progress seek scrubber */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-400">0:00</span>
              <div className="flex-1 bg-slate-950 h-1.5 rounded-full relative overflow-hidden cursor-pointer" onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const newProgress = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
                // Update index and timestamp
                setSceneProgress(newProgress);
                const currentScene = currentProject.scenes[currentSceneIndex];
                if (currentScene) {
                  setElapsedTime(Math.round(((newProgress / 100) * currentScene.duration) * 10) / 10);
                }
              }}>
                <div 
                  className="bg-cyan-500 h-full absolute left-0 top-0 transition-all duration-100" 
                  style={{ width: `${sceneProgress}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-slate-400">{(totalProjectDuration).toFixed(0)}s</span>
            </div>

            {/* Panel keys */}
            <div className="flex items-center justify-between">
              
              {/* Skip Back / Play / Skip Forward */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    if (currentSceneIndex > 0) {
                      setCurrentSceneIndex(curr => curr - 1);
                      setElapsedTime(0);
                      setSceneProgress(0);
                    }
                  }}
                  disabled={currentSceneIndex === 0}
                  className="p-2 text-slate-400 hover:text-white disabled:opacity-30 rounded-lg hover:bg-slate-950 transition-all"
                  title="Previous Scene"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button 
                  id="canvas-play-pause-btn"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-3 bg-white text-slate-950 hover:bg-cyan-400 hover:text-slate-950 transition-all rounded-full shadow-lg active:scale-95 cursor-pointer"
                  title={isPlaying ? "Pause Video" : "Play Video"}
                >
                  {isPlaying ? <Pause className="w-5 h-5 stroke-[2.5]" /> : <Play className="w-5 h-5 fill-current stroke-[2.5]" />}
                </button>

                <button 
                  onClick={() => {
                    if (currentSceneIndex < currentProject.scenes.length - 1) {
                      setCurrentSceneIndex(curr => curr + 1);
                      setElapsedTime(0);
                      setSceneProgress(0);
                    }
                  }}
                  disabled={currentSceneIndex === currentProject.scenes.length - 1}
                  className="p-2 text-slate-400 hover:text-white disabled:opacity-30 rounded-lg hover:bg-slate-950 transition-all"
                  title="Next Scene"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Atmospheric background music soundtrack toggle */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3.5">
                <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-900">
                  <div className="flex items-center gap-1.5">
                    <Music className="w-3.5 h-3.5 text-violet-400" />
                    <span className="text-[10px] font-mono text-slate-300 hidden md:inline">
                      Music:
                    </span>
                  </div>
                  
                  {/* Switcher */}
                  <select
                    value={currentProject.bgMusicTheme}
                    onChange={(e) => {
                      updateProjectState({ ...currentProject, bgMusicTheme: e.target.value });
                    }}
                    className="bg-slate-900 text-[10px] font-mono rounded px-1.5 py-0.5 border border-slate-800 text-white outline-none focus:border-cyan-400 cursor-pointer"
                  >
                    {AUDIO_TRACKS.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                {/* Visual Effects live FX filter selector */}
                <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-900">
                  <div className="flex items-center gap-1.5">
                    <Wand2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-[10px] font-mono text-slate-300 hidden md:inline">
                      FX Filter:
                    </span>
                  </div>
                  
                  <select
                    id="active-project-visual-effect-select"
                    value={currentProject.visualEffect || "none"}
                    onChange={(e) => {
                      const newFx = e.target.value;
                      setVisualEffectOption(newFx);
                      updateProjectState({ ...currentProject, visualEffect: newFx });
                    }}
                    className="bg-slate-900 text-[10px] font-mono rounded px-1.5 py-0.5 border border-slate-800 text-cyan-400 font-semibold outline-none focus:border-cyan-400 cursor-pointer"
                  >
                    {VISUAL_EFFECTS.map(fx => (
                      <option key={fx.id} value={fx.id}>
                        {fx.icon} {fx.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* News Anchor Voice Live Switcher */}
                <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-900">
                  <div className="flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[10px] font-mono text-slate-300 hidden md:inline">
                      News Voice:
                    </span>
                  </div>
                  
                  <select
                    id="active-project-news-voice-select"
                    value={currentProject.voiceName || selectedVoice || "Kore"}
                    onChange={(e) => {
                      const newVoice = e.target.value;
                      setSelectedVoice(newVoice);
                      const matched = NEWS_ANCHOR_VOICES.find(v => v.id === newVoice);
                      const g = matched?.gender || "female";
                      
                      const updatedScenes = currentProject.scenes.map((s, idx) => {
                        let scVoice = newVoice;
                        let scGender: "male" | "female" = g;

                        if (newVoice === "alternate") {
                          if (idx % 2 === 0) {
                            scVoice = "Charon";
                            scGender = "male";
                          } else {
                            scVoice = "Kore";
                            scGender = "female";
                          }
                        }

                        return {
                          ...s,
                          voiceName: scVoice,
                          voiceGender: scGender
                        };
                      });
                      
                      updateProjectState({ 
                        ...currentProject, 
                        voiceName: newVoice, 
                        voiceGender: g,
                        scenes: updatedScenes 
                      });
                    }}
                    className="bg-slate-900 text-[10px] font-mono rounded px-1.5 py-0.5 border border-slate-800 text-emerald-400 font-semibold outline-none focus:border-cyan-400 cursor-pointer"
                  >
                    <optgroup label="🧒 শিশুকণ্ঠ (Child Voices - 5 to 12 Yrs)">
                      {NEWS_ANCHOR_VOICES.filter(v => v.ageGroup === "child").map(v => (
                        <option key={v.id} value={v.id}>
                          🧒 {v.bnName} ({v.ageLabel})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="👦 কিশোর/কিশোরী (Teen Voices - 13 to 19 Yrs)">
                      {NEWS_ANCHOR_VOICES.filter(v => v.ageGroup === "youth").map(v => (
                        <option key={v.id} value={v.id}>
                          👦 {v.bnName} ({v.ageLabel})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="👨 তরুণ/তরুণী (Young Adults - 20 to 35 Yrs)">
                      {NEWS_ANCHOR_VOICES.filter(v => v.ageGroup === "adult").map(v => (
                        <option key={v.id} value={v.id}>
                          👨 {v.bnName} ({v.ageLabel})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="👨‍💼 প্রৌঢ়/প্রৌঢ়া (Mature Adults - 36 to 55 Yrs)">
                      {NEWS_ANCHOR_VOICES.filter(v => v.ageGroup === "mature").map(v => (
                        <option key={v.id} value={v.id}>
                          👨‍💼 {v.bnName} ({v.ageLabel})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="👴 প্রবীণ/বয়স্ক (Elderly Seniors - 56+ Yrs)">
                      {NEWS_ANCHOR_VOICES.filter(v => v.ageGroup === "elderly").map(v => (
                        <option key={v.id} value={v.id}>
                          👴 {v.bnName} ({v.ageLabel})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="👥 যৌথ বিকল্প (Dual Co-Anchors)">
                      {NEWS_ANCHOR_VOICES.filter(v => v.id === "alternate").map(v => (
                        <option key={v.id} value={v.id}>
                          👥 {v.bnName}
                        </option>
                      ))}
                    </optgroup>
                  </select>

                  <button
                    onClick={() => testVoiceSample(currentProject.voiceName || selectedVoice || "Kore")}
                    className="p-1 hover:text-emerald-300 text-slate-400 transition-colors cursor-pointer"
                    title="Test Voice Sample"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  </button>
                </div>
              </div>

              {/* Dynamic volume sliders */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-950"
                  title={isMuted ? "Unmute All" : "Mute All Audio"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
                </button>
                
                <div className="hidden sm:flex flex-col gap-0.5 pr-2">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono">
                    <span className="text-slate-500">VO:</span>
                    <input 
                      type="range" 
                      min="0" 
                      max="1" 
                      step="0.05"
                      value={voiceVolume} 
                      onChange={(e) => setVoiceVolume(parseFloat(e.target.value))}
                      className="w-12 accent-cyan-400 h-1 cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] font-mono">
                    <span className="text-slate-500">BG:</span>
                    <input 
                      type="range" 
                      min="0" 
                      max="0.3" 
                      step="0.02"
                      value={bgMusicVolume} 
                      onChange={(e) => setBgMusicVolume(parseFloat(e.target.value))}
                      className="w-12 accent-violet-400 h-1 cursor-pointer"
                    />
                  </div>
                </div>

                <button 
                  onClick={() => {
                    const previewEl = document.getElementById("cinematic-preview-frame");
                    if (previewEl) {
                      if (document.fullscreenElement) {
                        document.exitFullscreen();
                      } else {
                        previewEl.requestFullscreen().catch(e => console.log(e));
                      }
                    }
                  }}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-950"
                  title="Theater Fullscreen"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* RIGHT SIDEBAR - SCRIPT SEQUENCING & SEGMENTS EDITOR */}
        <aside className="xl:col-span-4 border-l border-slate-900 bg-slate-905 p-5 flex flex-col justify-between overflow-y-auto h-full" id="grok-right-scenes-manager">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold font-display text-white">Film Timeline Scenes</h3>
                <p className="text-[11px] text-slate-400 font-mono">Live Edit scene parameters & generate assets</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button 
                  onClick={handleBatchGenerateAllScenes}
                  disabled={isBatchGeneratingAll}
                  className="flex items-center gap-1 text-[10px] font-mono bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-2 py-1 rounded cursor-pointer disabled:opacity-50"
                  title="Generate AI visuals & voiceovers for all scenes"
                >
                  <Sparkles className="w-3 h-3 text-slate-950" />
                  {isBatchGeneratingAll ? "Generating..." : "Render All Video"}
                </button>
                <button 
                  onClick={() => handleInsertScene(currentProject.scenes.length - 1)}
                  className="flex items-center gap-1 text-[10px] font-mono bg-slate-900 hover:bg-slate-800 border border-slate-800 px-2 py-1 rounded text-cyan-400 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Scene
                </button>
              </div>
            </div>

            {/* SEQUENTIAL SCENES SCRIPTCARD LIST */}
            <div className="space-y-4 max-h-[calc(100vh-270px)] overflow-y-auto pr-1">
              {currentProject.scenes.map((scene, sceneIndex) => (
                <div 
                  key={scene.id}
                  id={`sc-card-${scene.id}`}
                  onClick={() => {
                    setCurrentSceneIndex(sceneIndex);
                    setElapsedTime(0);
                    setSceneProgress(0);
                  }}
                  className={`p-4 rounded-xl border transition-all text-left space-y-3 cursor-pointer ${currentSceneIndex === sceneIndex ? "bg-slate-900 border-cyan-400/50 shadow-lg shadow-cyan-500/5" : "bg-slate-950 hover:bg-slate-900/50 border-slate-900"}`}
                >
                  
                  {/* Card head metadata */}
                  <div className="flex items-center justify-between border-b border-slate-900/50 pb-2">
                    <div className="flex items-center gap-2.5">
                      {scene.imageUrl ? (
                        <div className="w-10 h-7 rounded overflow-hidden border border-slate-800 flex-shrink-0 relative">
                          <img 
                            src={scene.imageUrl} 
                            alt={scene.title} 
                            referrerPolicy="no-referrer"
                            style={{ filter: getActiveFilterStyle(currentProject.visualEffect) }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <span className="w-5 h-5 rounded-md bg-slate-800 flex items-center justify-center text-[10px] font-mono text-cyan-400 font-bold border border-slate-700">
                          {sceneIndex + 1}
                        </span>
                      )}
                      <div>
                        <h4 className="text-xs font-semibold text-white tracking-tight">{scene.title || `Scene Segment ${sceneIndex+1}`}</h4>
                        <span className="text-[9px] font-mono text-slate-500 flex items-center gap-1">
                          <Camera className="w-2.5 h-2.5 text-violet-400" /> {scene.cameraStyle} — {scene.duration}s
                        </span>
                      </div>
                    </div>

                    {/* Quick controls: duplicate & delete */}
                    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => handleDuplicateScene(scene, sceneIndex)}
                        className="p-1 hover:bg-slate-800 text-slate-500 hover:text-cyan-400 rounded transition-all"
                        title="Duplicate Scene"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => handleDeleteScene(scene.id)}
                        disabled={currentProject.scenes.length <= 1}
                        className="p-1 hover:bg-slate-800 text-slate-500 hover:text-red-400 rounded transition-all disabled:opacity-30"
                        title="Delete Scene"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Visual Image prompt */}
                  <div className="space-y-1" onClick={(e) => e.stopPropagation()}>
                    <label className="text-[9px] uppercase tracking-wider font-mono text-slate-500 font-bold">📷 Visual Backdrop Prompt (image)</label>
                    <textarea
                      value={scene.visualPrompt}
                      onChange={(e) => handleUpdateSceneText(scene.id, "visualPrompt", e.target.value)}
                      rows={2}
                      className="w-full bg-slate-950 border border-slate-900/80 rounded p-1.5 text-[11px] text-slate-300 focus:outline-none focus:border-cyan-500/50 font-sans"
                    />
                  </div>

                  {/* Subtitle Line */}
                  <div className="space-y-1" onClick={(e) => e.stopPropagation()}>
                    <label className="text-[9px] uppercase tracking-wider font-mono text-slate-500 font-bold">💬 On-Screen Subtitle Captions</label>
                    <input
                      type="text"
                      value={scene.subtitle}
                      onChange={(e) => handleUpdateSceneText(scene.id, "subtitle", e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900/80 rounded px-2 py-1 text-[11px] text-white focus:outline-none focus:border-cyan-500/50"
                    />
                  </div>

                  {/* Voiceover text */}
                  <div className="space-y-1" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-between">
                      <label className="text-[9px] uppercase tracking-wider font-mono text-slate-500 font-bold flex items-center gap-1">
                        🎙️ Voiceover Narrator Script
                      </label>

                      {/* Scene Anchor Voice & Emotion Picker */}
                      <div className="flex items-center gap-1 flex-wrap justify-end">
                        <select
                          value={scene.voiceName || currentProject.voiceName || selectedVoice || "Kore"}
                          onChange={(e) => {
                            const newVoice = e.target.value;
                            const vObj = NEWS_ANCHOR_VOICES.find(v => v.id === newVoice);
                            const updatedScenes = currentProject.scenes.map(s =>
                              s.id === scene.id ? { ...s, voiceName: newVoice, voiceGender: vObj?.gender || "female" } : s
                            );
                            updateProjectState({ ...currentProject, scenes: updatedScenes });
                          }}
                          className="bg-slate-900 border border-slate-800 text-[10px] font-mono rounded px-1.5 py-0.5 text-emerald-400 font-semibold outline-none focus:border-emerald-500 cursor-pointer"
                          title="Select Anchor Voice"
                        >
                          {NEWS_ANCHOR_VOICES.filter(v => v.id !== "alternate").map(v => (
                            <option key={v.id} value={v.id}>
                              {v.gender === "male" ? "👨" : "👩"} {v.bnName}
                            </option>
                          ))}
                        </select>

                        {/* Emotion Tone Dropdown */}
                        <select
                          value={scene.emotion || "natural"}
                          onChange={(e) => {
                            const newEmotion = e.target.value;
                            const updatedScenes = currentProject.scenes.map(s =>
                              s.id === scene.id ? { ...s, emotion: newEmotion } : s
                            );
                            updateProjectState({ ...currentProject, scenes: updatedScenes });
                          }}
                          className="bg-slate-900 border border-slate-800 text-[10px] font-mono rounded px-1.5 py-0.5 text-cyan-400 font-semibold outline-none focus:border-cyan-500 cursor-pointer"
                          title="Select Emotional Tone for Voiceover"
                        >
                          {VOICE_EMOTIONS.map(emo => (
                            <option key={emo.id} value={emo.id}>
                              {emo.icon} {emo.label}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => testVoiceSample(scene.voiceName || currentProject.voiceName || selectedVoice || "Kore")}
                          className="p-1 hover:text-emerald-300 text-slate-400 rounded transition-colors"
                          title="Listen to Anchor Voice"
                        >
                          <Volume2 className="w-3 h-3 text-emerald-400" />
                        </button>
                      </div>
                    </div>

                    <textarea
                      value={scene.voiceoverText}
                      onChange={(e) => handleUpdateSceneText(scene.id, "voiceoverText", e.target.value)}
                      rows={2}
                      className="w-full bg-slate-950 border border-slate-900/80 rounded p-1.5 text-[11px] text-slate-300 focus:outline-none focus:border-cyan-500/50 leading-relaxed font-sans"
                    />
                  </div>

                  {/* ACTION TRIGGER BUTTONS */}
                  <div className="pt-2 flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {/* Render Image */}
                    <button
                      onClick={() => generateSceneVisual(scene.id)}
                      disabled={scene.isGeneratingImage}
                      className="flex-1 py-1.5 px-2 bg-slate-950 border border-slate-800 hover:border-cyan-500 text-[10px] font-mono text-cyan-400 group rounded-lg hover:bg-slate-900 transition-all flex items-center justify-center gap-1 active:scale-98 cursor-pointer"
                    >
                      {scene.isGeneratingImage ? (
                        <>
                          <RefreshCw className="w-3 h-3 animate-spin text-cyan-400" />
                          Rendering Frame
                        </>
                      ) : (
                        <>
                          <Camera className="w-3 h-3 group-hover:scale-110 transition-transform" />
                          {scene.imageUrl ? "Regen Image" : "Render Image"}
                        </>
                      )}
                    </button>

                    {/* Synthesize speech voice */}
                    <button
                      onClick={() => generateSceneVoiceover(scene.id)}
                      disabled={scene.isGeneratingVoice}
                      className="flex-1 py-1.5 px-2 bg-slate-950 border border-slate-800 hover:border-emerald-500 text-[10px] font-mono text-emerald-400 group rounded-lg hover:bg-slate-900 transition-all flex items-center justify-center gap-1 active:scale-98 cursor-pointer"
                    >
                      {scene.isGeneratingVoice ? (
                        <>
                          <RefreshCw className="w-3 h-3 animate-spin text-emerald-400" />
                          Synthesizing...
                        </>
                      ) : (
                        <>
                          <Music className="w-3 h-3 group-hover:scale-110 transition-transform" />
                          {scene.voiceAudioUrl ? "Regen Voice" : "Render Voice"}
                        </>
                      )}
                    </button>
                  </div>

                  {/* Sub-bar showing generated indicators */}
                  <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-1 border-t border-slate-900/50">
                    <span className="flex items-center gap-1">
                      <b className="text-slate-400">Backdrop:</b> 
                      {scene.imageUrl ? (
                        <span className="text-emerald-400 flex items-center gap-0.5"><Check className="w-2.5 h-2.5" /> Rendered</span>
                      ) : (
                        <span className="text-slate-500">Draft</span>
                      )}
                    </span>
                    <span className="flex items-center gap-1">
                      <b className="text-slate-400">Audio Voice:</b> 
                      {scene.voiceAudioUrl ? (
                        <span className="text-emerald-400 flex items-center gap-0.5"><Check className="w-2.5 h-2.5" /> Synced</span>
                      ) : (
                        <span className="text-amber-500">Web Synth Fallback</span>
                      )}
                    </span>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </aside>

      </div>

      {/* BOTTOM TIMELINE - VIDEO EDITOR TIMELINE DESIGN PANEL */}
      <footer className="border-t border-slate-900 bg-slate-950 p-4 h-[120px] flex flex-col justify-between overflow-x-auto" id="grok-editor-timeline">
        
        {/* ROW HEADER & TRACKS CONSOLE CONTAINER */}
        <div className="w-full min-w-[800px] flex flex-col gap-1.5 h-full justify-between">
          
          {/* TRACK 1: VIDEO/VISUAL SCENES & PITCH TRACK */}
          <div className="grid grid-cols-12 gap-1 bg-slate-900/30 p-1 rounded-md border border-slate-900 relative">
            
            {/* Lead track badge */}
            <div className="col-span-1 border-r border-slate-800 pr-2 flex items-center gap-1 text-[10px] font-mono text-slate-400 font-semibold select-none leading-none">
              <Camera className="w-3 h-3 text-cyan-400" />
              <span>VISUALS</span>
            </div>

            {/* Scenes blocks in grid according to sizes */}
            <div className="col-span-11 flex items-center gap-1 w-full text-xs font-mono">
              {currentProject.scenes.map((scene, idx) => {
                const isActive = currentSceneIndex === idx;
                return (
                  <div 
                    key={scene.id}
                    onClick={() => {
                      setCurrentSceneIndex(idx);
                      setElapsedTime(0);
                      setSceneProgress(0);
                    }}
                    className={`h-7 rounded flex-1 flex items-center justify-between px-2.5 cursor-pointer text-[10px] transition-all overflow-hidden ${isActive ? "bg-cyan-500 text-slate-950 font-bold border border-cyan-400 scale-[1.01] shadow-md shadow-cyan-500/10" : "bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white"}`}
                  >
                    <div className="truncate flex items-center gap-1 leading-none">
                      <span>🎬 S{idx+1}</span>
                      <span className="opacity-80 font-normal truncate hidden sm:inline">- {scene.cameraStyle}</span>
                    </div>
                    <span className="text-[8px] opacity-70 whitespace-nowrap">{scene.duration}s</span>
                  </div>
                );
              })}
            </div>
            
          </div>

          {/* TRACK 2: SPEECH NARRATOR AUDIO TRACKS */}
          <div className="grid grid-cols-12 gap-1 bg-slate-900/30 p-1 rounded-md border border-slate-900 relative">
            
            <div className="col-span-1 border-r border-slate-800 pr-2 flex items-center gap-1 text-[10px] font-mono text-slate-400 font-semibold select-none leading-none">
              <Volume className="w-3 h-3 text-emerald-400" />
              <span>NARRATION</span>
            </div>

            <div className="col-span-11 flex items-center gap-1 w-full text-xs font-mono">
              {currentProject.scenes.map((scene, idx) => {
                const isActive = currentSceneIndex === idx;
                return (
                  <div 
                    key={scene.id}
                    className={`h-6 rounded flex-1 flex items-center justify-between px-2.5 text-[9px] overflow-hidden leading-none border ${isActive ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40 font-bold" : "bg-slate-950/40 border-slate-900/50 text-slate-500"}`}
                  >
                    <span className="truncate">🎙️ Voice Over: {scene.voiceAudioUrl ? "Gemini Hi-Fi" : "WebSpeech TTS"}</span>
                    {isActive && isPlaying && speechSynthesisActive && (
                      <div className="flex items-end gap-0.5 h-2 shrink-0 pr-1">
                        <span className="w-0.5 h-1 bg-emerald-400 animate-[bar-bounce_0.5s_infinite_alternate]"></span>
                        <span className="w-0.5 h-2 bg-emerald-400 animate-[bar-bounce_0.5s_infinite_alternate_0.15s]"></span>
                        <span className="w-0.5 h-1.5 bg-emerald-400 animate-[bar-bounce_0.5s_infinite_alternate_0.3s]"></span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

          {/* TRACK 3: BACKGROUND ATMOSPHERIC SOUNDTRACK LOOP TRACK */}
          <div className="grid grid-cols-12 gap-1 bg-slate-900/30 p-1 rounded-md border border-slate-900 relative">
            
            <div className="col-span-1 border-r border-slate-800 pr-2 flex items-center gap-1 text-[10px] font-mono text-slate-400 font-semibold select-none leading-none">
              <Music className="w-3 h-3 text-violet-400" />
              <span>bg score</span>
            </div>

            <div className="col-span-11">
              <div className="h-5 bg-gradient-to-r from-violet-950/40 via-indigo-950/50 to-violet-950/40 rounded flex items-center justify-between px-3 text-[9px] text-violet-300 border border-violet-500/10 font-mono">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"></span>
                  Atmosphere Theme Loop: <b>{currentProject.bgMusicTheme.toUpperCase()} SOUNDTRACK</b> active across total composite sequence
                </span>
                <span>Stereo 44.1kHz</span>
              </div>
            </div>

          </div>

        </div>

      </footer>
        </>
      )}

      {/* EXPORTING STATUS MODAL */}
      <AnimatePresence>
        {showExportModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-md w-full space-y-4 text-center text-white"
            >
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-sm font-semibold font-display">Export & Render Sequence</h3>
                <button onClick={() => setShowExportModal(false)} className="text-slate-500 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!isExporting && !exportSuccess ? (
                <div className="space-y-4 py-4 text-left">
                  <h4 className="text-sm font-semibold text-center mb-4">Select Export Resolution</h4>
                  
                  <div className="space-y-2">
                    <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${exportResolution === '4k' ? 'bg-cyan-500/10 border-cyan-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}>
                      <input 
                        type="radio" 
                        name="resolution" 
                        value="4k"
                        checked={exportResolution === '4k'}
                        onChange={() => setExportResolution('4k')}
                        className="w-4 h-4 accent-cyan-400"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-bold">High Quality (4K)</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">Best for large displays, slower render time.</div>
                      </div>
                    </label>

                    <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${exportResolution === '1080p' ? 'bg-cyan-500/10 border-cyan-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}>
                      <input 
                        type="radio" 
                        name="resolution" 
                        value="1080p"
                        checked={exportResolution === '1080p'}
                        onChange={() => setExportResolution('1080p')}
                        className="w-4 h-4 accent-cyan-400"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-bold">Optimized (1080p)</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">Great balance of quality and file size.</div>
                      </div>
                    </label>
                  </div>

                  <button 
                    onClick={startExportRender}
                    className="w-full py-3 mt-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-sm transition-all cursor-pointer shadow-lg shadow-cyan-500/20"
                  >
                    Start Export
                  </button>
                </div>
              ) : !exportSuccess ? (
                <div className="space-y-4 py-4">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/15 border border-cyan-400 flex items-center justify-center mx-auto animate-spin">
                    <RefreshCw className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">Packaging Cinematic Movie Tracks</h4>
                    <p className="text-xs text-slate-400 font-mono mt-1">Stitching images, high definition panning curves, vocal waves and audio presets...</p>
                  </div>
                  <div className="space-y-1.5">
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                      <div className="bg-cyan-500 h-full transition-all duration-300" style={{ width: `${exportProgress}%` }} />
                    </div>
                    <span className="text-xs font-mono text-cyan-400">{exportProgress}% Completed</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 py-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-400">Movie Render Complete!</h4>
                    <p className="text-xs text-slate-300 font-mono mt-1.5">All scene tracks rendered into high-fidelity video file</p>
                  </div>

                  {exportedVideoUrl && (
                    <div className="rounded-xl overflow-hidden border border-cyan-500/30 bg-black aspect-video max-h-[180px]">
                      <video 
                        src={exportedVideoUrl} 
                        controls 
                        autoPlay
                        className="w-full h-full object-contain" 
                      />
                    </div>
                  )}

                  <div className="bg-slate-950 p-3 rounded-lg text-left text-xs space-y-2 border border-slate-800 font-mono">
                    <div className="flex justify-between text-slate-400"><span>Project Title:</span> <span className="text-white font-medium">{currentProject.title}</span></div>
                    <div className="flex justify-between text-slate-400"><span>Runtime:</span> <span className="text-white font-medium">{totalProjectDuration} seconds</span></div>
                    <div className="flex justify-between text-slate-400"><span>Composite Scenes:</span> <span className="text-white font-medium">{currentProject.scenes.length} segments</span></div>
                    <div className="flex justify-between text-slate-400"><span>Resolution:</span> <span className="text-cyan-400 font-medium">{exportResolution}</span></div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    {exportedVideoUrl && (
                      <a 
                        href={exportedVideoUrl}
                        download={exportedFileName}
                        className="w-full py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
                      >
                        <Download className="w-4 h-4 text-slate-950 stroke-[2.5]" />
                        <span>Download Video File ({exportedFileName.endsWith('.mp4') ? 'MP4' : 'WebM'})</span>
                      </a>
                    )}
                    <button 
                      onClick={() => setShowExportModal(false)}
                      className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
                    >
                      Close Workspace
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
        {/* AI IMAGE CREATION STUDIO MODAL (ছবি তৈরি অপশন) */}
        {showImageModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 max-w-2xl w-full text-white shadow-2xl relative overflow-hidden"
            >
              {/* Modal Glow Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500" />
              
              <div className="flex justify-between items-center pb-4 border-b border-slate-800 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-display">AI Image Creator (ছবি তৈরি স্টুডিও)</h3>
                    <p className="text-xs text-slate-400 font-mono">Generate or custom upload scene backdrop visuals with Gemini AI</p>
                  </div>
                </div>

                <button 
                  onClick={() => setShowImageModal(false)}
                  className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Left Controls */}
                <div className="space-y-4 text-left">
                  {/* Prompt input */}
                  <div>
                    <label className="block text-xs font-mono text-cyan-400 mb-1.5 font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Visual Description (ছবি বিবরণী)
                    </label>
                    <textarea
                      value={imageModalPrompt}
                      onChange={(e) => setImageModalPrompt(e.target.value)}
                      placeholder="e.g. A high-tech futuristic news studio in Dhaka with neon hologram displays, 4k cinematic lighting..."
                      rows={3}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  {/* Target Scene Selector */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 font-bold">
                      Apply to Scene (কোন দৃশ্যে বসাবেন):
                    </label>
                    <select
                      value={imageModalTargetScene}
                      onChange={(e) => {
                        const val = e.target.value === "all" ? "all" : Number(e.target.value);
                        setImageModalTargetScene(val);
                        if (typeof val === "number") {
                          const sc = currentProject.scenes.find(s => s.id === val);
                          if (sc) {
                            setImageModalPrompt(sc.visualPrompt || "");
                            setModalImagePreview(sc.imageUrl || null);
                          }
                        }
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-cyan-300 font-mono font-semibold focus:border-cyan-400 focus:outline-none cursor-pointer"
                    >
                      {currentProject.scenes.map((s, idx) => (
                        <option key={s.id} value={s.id}>
                          Scene {idx + 1}: {s.title}
                        </option>
                      ))}
                      <option value="all">✨ Apply to All Scenes in Project</option>
                    </select>
                  </div>

                  {/* Preset Selector */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 font-bold">
                      Visual Art Style Preset:
                    </label>
                    <select
                      value={imageModalStyle}
                      onChange={(e) => setImageModalStyle(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-300 font-mono focus:border-cyan-400 focus:outline-none cursor-pointer"
                    >
                      <option value="Cinematic Epic">Cinematic Epic Photorealistic</option>
                      <option value="Cyberpunk Neon">Cyberpunk Neon Futuristic</option>
                      <option value="Anime Masterpiece">Anime / Studio Ghibli Style</option>
                      <option value="3D Pixar Animation">3D Pixar Render</option>
                      <option value="Documentary Realism">Documentary Photorealism</option>
                      <option value="Watercolor Dream">Watercolor Artistic Painting</option>
                    </select>
                  </div>

                  {/* Custom URL Input Option */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 font-bold flex items-center gap-1">
                      <LinkIcon className="w-3 h-3 text-slate-400" /> Or Paste Custom Image URL / Upload (লিঙ্ক)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={customImageUrlInput}
                        onChange={(e) => setCustomImageUrlInput(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!customImageUrlInput) return;
                          setModalImagePreview(customImageUrlInput);
                          if (imageModalTargetScene === "all") {
                            const updatedScenes = currentProject.scenes.map(s => ({ ...s, imageUrl: customImageUrlInput }));
                            updateProjectState({ ...currentProject, scenes: updatedScenes });
                          } else {
                            const updatedScenes = currentProject.scenes.map(s => s.id === imageModalTargetScene ? { ...s, imageUrl: customImageUrlInput } : s);
                            updateProjectState({ ...currentProject, scenes: updatedScenes });
                          }
                          setCustomImageUrlInput("");
                        }}
                        className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-mono font-bold cursor-pointer"
                      >
                        Set
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Preview Box */}
                <div className="flex flex-col justify-between space-y-4">
                  <div className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col items-center justify-center relative min-h-[200px] overflow-hidden">
                    {modalImagePreview ? (
                      <div className="relative w-full h-full min-h-[220px] rounded-lg overflow-hidden group">
                        <img 
                          src={modalImagePreview} 
                          alt="AI Generated Preview" 
                          className="w-full h-full object-cover rounded-lg"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-[11px] font-mono bg-cyan-950/90 text-cyan-300 px-2.5 py-1 rounded border border-cyan-700">Active Scene Image</span>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-4">
                        <FileImage className="w-10 h-10 text-slate-700 mx-auto mb-2 animate-bounce" />
                        <p className="text-xs text-slate-400 font-mono">No preview generated yet</p>
                        <p className="text-[10px] text-slate-600 mt-1">Click "Generate Image with AI" below to create frame visuals</p>
                      </div>
                    )}
                  </div>

                  {/* Generate Button */}
                  <div className="space-y-2">
                    <button
                      type="button"
                      disabled={isGeneratingModalImage || !imageModalPrompt.trim()}
                      onClick={async () => {
                        setIsGeneratingModalImage(true);
                        try {
                          const targetSceneId = typeof imageModalTargetScene === "number" ? imageModalTargetScene : (currentProject.scenes[0]?.id || 1);
                          
                          // First update target scene prompt
                          if (typeof imageModalTargetScene === "number") {
                            const updatedScenes = currentProject.scenes.map(s => s.id === targetSceneId ? { ...s, visualPrompt: imageModalPrompt } : s);
                            updateProjectState({ ...currentProject, scenes: updatedScenes });
                          }

                          const response = await fetch("/api/generate-image", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              prompt: imageModalPrompt,
                              preset: imageModalStyle
                            })
                          });

                          let imageUrl = "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1200&auto=format&fit=crop";
                          if (response.ok) {
                            const resData = await response.json();
                            imageUrl = resData.imageUrl || imageUrl;
                          }

                          setModalImagePreview(imageUrl);

                          if (imageModalTargetScene === "all") {
                            const updatedScenes = currentProject.scenes.map(s => ({
                              ...s,
                              visualPrompt: imageModalPrompt,
                              imageUrl: imageUrl
                            }));
                            updateProjectState({ ...currentProject, scenes: updatedScenes });
                          } else {
                            const updatedScenes = currentProject.scenes.map(s => s.id === imageModalTargetScene ? {
                              ...s,
                              visualPrompt: imageModalPrompt,
                              imageUrl: imageUrl
                            } : s);
                            updateProjectState({ ...currentProject, scenes: updatedScenes });
                          }
                        } catch (err) {
                          console.error("Modal image gen failed:", err);
                        } finally {
                          setIsGeneratingModalImage(false);
                        }
                      }}
                      className="w-full py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold rounded-xl text-xs font-mono transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20 active:scale-98 disabled:opacity-50"
                    >
                      {isGeneratingModalImage ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                          <span>Generating Image with Gemini AI... (ছবি তৈরি হচ্ছে...)</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-slate-950" />
                          <span>Generate Image with AI (ছবি তৈরি করুন)</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowImageModal(false)}
                      className="w-full py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 font-mono text-xs rounded-xl transition-colors cursor-pointer border border-slate-800"
                    >
                      Done / Close Studio
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

      </AnimatePresence>

    </div>
  );
}
