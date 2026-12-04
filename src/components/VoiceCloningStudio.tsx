import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  Upload,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Download,
  Sparkles,
  Radio,
  FileAudio,
  Trash2,
  Plus,
  Sliders,
  Check,
  Copy,
  Code,
  Globe,
  RefreshCw,
  Music,
  Users,
  Zap,
  Headphones,
  Info,
  ChevronRight,
  ShieldAlert,
  Search
} from "lucide-react";

export interface ClonedVoice {
  id: string;
  name: string;
  description: string;
  category: "cloned" | "premade";
  gender?: "male" | "female" | "neutral";
  ageGroup?: "child" | "youth" | "adult" | "mature" | "elderly";
  ageLabel?: string;
  geminiVoice?: string;
  nativePitch?: number;
  dspProfile?: "broadcast" | "warm" | "child" | "asmr" | "deep_bass" | "elderly" | "robot" | "sports" | "cinematic" | "bright" | "default";
  sampleAudioUrl?: string;
  createdAt: string;
  accent?: string;
  promptStyle?: string;
  pitchOffset?: number;
  rateOffset?: number;
}

export const DEFAULT_PREMADE_VOICES: ClonedVoice[] = [
  // --- FEMALE CHARACTERS (1 to 20) ---
  {
    id: "kore-news-anchor-female",
    name: "1. Kore - National News Presenter (Female)",
    description: "Formal, clear, authoritative television news presenter female voice.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ২৮ বছর",
    geminiVoice: "Kore",
    nativePitch: 1.0,
    dspProfile: "broadcast",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "formal, crisp, authoritative prime-time television news presenter female voice",
    pitchOffset: 1.32,
    rateOffset: 1.03
  },
  {
    id: "aoede-bedtime-storyteller",
    name: "2. Aoede - Gentle Storyteller & Narrator (Female)",
    description: "Calm, warm, and soothing female voice for audiobooks, fairy tales, and bedtime narration.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ৩০ বছর",
    geminiVoice: "Aoede",
    nativePitch: 0.96,
    dspProfile: "warm",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "warm, gentle, melodic, soothing bedtime story narrator female voice",
    pitchOffset: 1.18,
    rateOffset: 0.90
  },
  {
    id: "rachel-corporate-trainer",
    name: "3. Rachel - Corporate Trainer & Educator (Female)",
    description: "Articulate and friendly female voice for online courses, tutorials, and presentations.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ৩২ বছর",
    geminiVoice: "Erinome",
    nativePitch: 1.02,
    dspProfile: "broadcast",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "articulate, clear, friendly corporate training female voice",
    pitchOffset: 1.28,
    rateOffset: 0.98
  },
  {
    id: "kore-cute-anime",
    name: "4. Kore Cute - Anime Character Voice (Female)",
    description: "High-pitched, cheerful anime female character voice for animations and gaming clips.",
    category: "premade",
    gender: "female",
    ageGroup: "child",
    ageLabel: "👧 ১২ বছর",
    geminiVoice: "Leda",
    nativePitch: 1.24,
    dspProfile: "child",
    createdAt: new Date().toISOString(),
    accent: "Japanese Style",
    promptStyle: "sweet, super cheerful, high-pitched cute anime girl voice",
    pitchOffset: 1.62,
    rateOffset: 1.12
  },
  {
    id: "aoede-documentary-scholar",
    name: "5. Aoede Scholar - Documentary Narrator (Female)",
    description: "Intellectual, measured female narrator voice for science, nature, and history documentaries.",
    category: "premade",
    gender: "female",
    ageGroup: "mature",
    ageLabel: "👩‍💼 ৪২ বছর",
    geminiVoice: "Gacrux",
    nativePitch: 0.92,
    dspProfile: "warm",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "intellectual, mature, measured documentary scholar female narrator voice",
    pitchOffset: 1.12,
    rateOffset: 0.92
  },
  {
    id: "kore-emotional-poet",
    name: "6. Kore Poet - Poetry & Literature Reciter (Female)",
    description: "Deeply emotional, rhythmic female voice for poetry, audio literature, and artistic recitations.",
    category: "premade",
    gender: "female",
    ageGroup: "elderly",
    ageLabel: "👵 ৫৮ বছর",
    geminiVoice: "Vindemiatrix",
    nativePitch: 0.89,
    dspProfile: "elderly",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "deeply emotional, mature, rhythmic poetic recitation female voice",
    pitchOffset: 1.08,
    rateOffset: 0.88
  },
  {
    id: "aoede-asmr-whisper",
    name: "7. Aoede Whisper - ASMR Relaxation Guide (Female)",
    description: "Whispering, ultra-soothing female voice for relaxation, sleep, and meditation guides.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ২৬ বছর",
    geminiVoice: "Achernar",
    nativePitch: 0.97,
    dspProfile: "asmr",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "ultra-soft intimate whisper, breathy relaxing ASMR meditation female voice",
    pitchOffset: 1.14,
    rateOffset: 0.84
  },
  {
    id: "kore-brand-promo",
    name: "8. Kore Promo - Commercial Brand Presenter (Female)",
    description: "Persuasive, vibrant commercial ad voice for brand promotion and marketing campaigns.",
    category: "premade",
    gender: "female",
    ageGroup: "youth",
    ageLabel: "👩 ২২ বছর",
    geminiVoice: "Laomedeia",
    nativePitch: 1.08,
    dspProfile: "bright",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "persuasive, vibrant, bubbly commercial advertisement female voice",
    pitchOffset: 1.42,
    rateOffset: 1.08
  },
  {
    id: "kore-emotional-mother",
    name: "9. Kore Mother - Heartfelt Family Narrator (Female)",
    description: "Warm, affectionate, deeply emotional female voice for family stories and dramas.",
    category: "premade",
    gender: "female",
    ageGroup: "mature",
    ageLabel: "👩‍💼 ৪৮ বছর",
    geminiVoice: "Sulafat",
    nativePitch: 0.91,
    dspProfile: "warm",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "warm, loving, mature affectionate mother narrative female voice",
    pitchOffset: 1.14,
    rateOffset: 0.90
  },
  {
    id: "aoede-late-night-rj",
    name: "10. Aoede Radio - Soft Late Night FM Host (Female)",
    description: "Smooth, soothing, soft late-night radio jockey female voice for music shows.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ২৭ বছর",
    geminiVoice: "Callirrhoe",
    nativePitch: 0.95,
    dspProfile: "asmr",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "smooth, husky, soothing late night FM radio jockey female voice",
    pitchOffset: 1.16,
    rateOffset: 0.88
  },
  {
    id: "kore-bbc-docu",
    name: "11. Kore Media - Professional TV Presenter (Female)",
    description: "Professional, authoritative documentary presenter female voice for international media.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ৩৪ বছর",
    geminiVoice: "Autonoe",
    nativePitch: 0.98,
    dspProfile: "broadcast",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "authoritative, crisp BBC style international TV presenter female voice",
    pitchOffset: 1.30,
    rateOffset: 1.02
  },
  {
    id: "elena-romantic-heroine",
    name: "12. Elena - Romantic Drama Heroine (Female)",
    description: "Emotional, sweet, expressive female protagonist voice for dramatic serials and dialogues.",
    category: "premade",
    gender: "female",
    ageGroup: "youth",
    ageLabel: "👧 ২০ বছর",
    geminiVoice: "Pulcherrima",
    nativePitch: 1.06,
    dspProfile: "bright",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "sweet, expressive, tender romantic drama heroine female voice",
    pitchOffset: 1.44,
    rateOffset: 0.96
  },
  {
    id: "sophia-airline-announcer",
    name: "13. Sophia - Airline & Luxury Hospitality (Female)",
    description: "Polite, elegant, melodious female voice for airport announcements and customer care.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ২৯ বছর",
    geminiVoice: "Despina",
    nativePitch: 1.01,
    dspProfile: "broadcast",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "polite, crystal-clear, elegant luxury airline announcement female voice",
    pitchOffset: 1.35,
    rateOffset: 0.94
  },
  {
    id: "maya-fashion-vlogger",
    name: "14. Maya - Fashion & Travel Vlogger (Female)",
    description: "Trendy, energetic, youthful female voice for social media reels, TikTok, and travel vlogs.",
    category: "premade",
    gender: "female",
    ageGroup: "youth",
    ageLabel: "👧 ১৮ বছর",
    geminiVoice: "Zephyr",
    nativePitch: 1.12,
    dspProfile: "bright",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "trendy, upbeat, super energetic young fashion travel vlogger girl voice",
    pitchOffset: 1.50,
    rateOffset: 1.12
  },
  {
    id: "aria-lullaby-vocalist",
    name: "15. Aria - Lullaby Singer & Soft Vocalist (Female)",
    description: "Melodious, gentle, humming female voice ideal for kids' nursery rhymes and soothing songs.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ২৫ বছর",
    geminiVoice: "Achernar",
    nativePitch: 1.05,
    dspProfile: "asmr",
    createdAt: new Date().toISOString(),
    accent: "Global",
    promptStyle: "melodious, dreamy, sweet gentle lullaby vocalist female voice",
    pitchOffset: 1.46,
    rateOffset: 0.85
  },
  {
    id: "nora-kindergarten-teacher",
    name: "16. Nora - Kindergarten Storybook Teacher (Female)",
    description: "Cheerful, interactive, playful female educator voice for toddler learning and stories.",
    category: "premade",
    gender: "female",
    ageGroup: "child",
    ageLabel: "👧 ১৪ বছর",
    geminiVoice: "Leda",
    nativePitch: 1.16,
    dspProfile: "child",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "playful, enthusiastic, joyful kindergarten storybook teacher female voice",
    pitchOffset: 1.56,
    rateOffset: 1.06
  },
  {
    id: "charlotte-audiobook-mystery",
    name: "17. Charlotte - Mystery Audiobook Reader (Female)",
    description: "Suspenseful, captivating female voice for crime thrillers, mysteries, and novels.",
    category: "premade",
    gender: "female",
    ageGroup: "mature",
    ageLabel: "👩 ৩৮ বছর",
    geminiVoice: "Gacrux",
    nativePitch: 0.90,
    dspProfile: "cinematic",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "suspenseful, low-toned, captivating crime mystery audiobook female voice",
    pitchOffset: 1.10,
    rateOffset: 0.90
  },
  {
    id: "emma-tech-podcast",
    name: "18. Emma - Tech Podcast & Startup Host (Female)",
    description: "Smart, upbeat female presenter voice for technology podcasts and startup interviews.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ২৭ বছর",
    geminiVoice: "Autonoe",
    nativePitch: 1.04,
    dspProfile: "bright",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "smart, witty, conversational modern female tech podcast host voice",
    pitchOffset: 1.36,
    rateOffset: 1.06
  },
  {
    id: "olivia-wellness-coach",
    name: "19. Olivia - Fitness & Mindfulness Coach (Female)",
    description: "Motivating, clear, encouraging female coach voice for workout & yoga apps.",
    category: "premade",
    gender: "female",
    ageGroup: "adult",
    ageLabel: "👩 ৩১ বছর",
    geminiVoice: "Callirrhoe",
    nativePitch: 1.02,
    dspProfile: "warm",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "encouraging, confident, warm female wellness and yoga coach voice",
    pitchOffset: 1.30,
    rateOffset: 1.00
  },
  {
    id: "isabella-luxury-brand",
    name: "20. Isabella - Luxury Brand & Jewelry Commercial (Female)",
    description: "Glamorous, refined, rich female voice for perfume, jewelry, and high-fashion ads.",
    category: "premade",
    gender: "female",
    ageGroup: "mature",
    ageLabel: "👩 ৩৬ বছর",
    geminiVoice: "Despina",
    nativePitch: 0.93,
    dspProfile: "warm",
    createdAt: new Date().toISOString(),
    accent: "Global",
    promptStyle: "glamorous, silky, refined luxury perfume brand female voice",
    pitchOffset: 1.22,
    rateOffset: 0.88
  },

  // --- MALE CHARACTERS (21 to 38) ---
  {
    id: "adam-cinematic-male",
    name: "21. Adam - Deep Cinematic Movie Trailer (Male)",
    description: "Deep, powerful male voice ideal for dramatic trailers, documentaries, and action narration.",
    category: "premade",
    gender: "male",
    ageGroup: "mature",
    ageLabel: "👨‍💼 ৪২ বছর",
    geminiVoice: "Alnilam",
    nativePitch: 0.84,
    dspProfile: "deep_bass",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "booming, deep, thrilling Hollywood cinematic movie trailer narrator male voice",
    pitchOffset: 0.62,
    rateOffset: 0.92
  },
  {
    id: "fenrir-tv-male-anchor",
    name: "22. Fenrir - Prime Time TV News Anchor (Male)",
    description: "Confident, professional prime-time male news presenter for headlines and reports.",
    category: "premade",
    gender: "male",
    ageGroup: "adult",
    ageLabel: "👨 ৩৪ বছর",
    geminiVoice: "Orus",
    nativePitch: 0.98,
    dspProfile: "broadcast",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "confident, articulate prime-time television news presenter male voice",
    pitchOffset: 0.86,
    rateOffset: 1.02
  },
  {
    id: "puck-tech-reviewer",
    name: "23. Puck - Energetic Tech Reviewer (Male)",
    description: "Youthful and energetic male voice for tech tutorials, podcasts, and gadget reviews.",
    category: "premade",
    gender: "male",
    ageGroup: "youth",
    ageLabel: "👦 ১৯ বছর",
    geminiVoice: "Puck",
    nativePitch: 1.08,
    dspProfile: "bright",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "enthusiastic, lively, youthful fast-paced tech reviewer young man voice",
    pitchOffset: 1.06,
    rateOffset: 1.12
  },
  {
    id: "zephyr-wise-grandfather",
    name: "24. Zephyr Wise - Old Storytelling Master (Male)",
    description: "Deep, slow, gravelly male voice for historical legends, folklore, and ancient wisdom.",
    category: "premade",
    gender: "male",
    ageGroup: "elderly",
    ageLabel: "👴 ৭২ বছর",
    geminiVoice: "Algenib",
    nativePitch: 0.80,
    dspProfile: "elderly",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "deep, slow, gravelly wise 72-year-old grandfather storyteller voice",
    pitchOffset: 0.56,
    rateOffset: 0.84
  },
  {
    id: "charon-dark-villain",
    name: "25. Charon - Sinister Thriller Antagonist (Male)",
    description: "Low, menacing, sinister male voice for dramatic thrillers and villain dialogues.",
    category: "premade",
    gender: "male",
    ageGroup: "mature",
    ageLabel: "👨 ৪৬ বছর",
    geminiVoice: "Charon",
    nativePitch: 0.82,
    dspProfile: "deep_bass",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "dark, menacing, gravelly low-pitch sinister movie villain male voice",
    pitchOffset: 0.58,
    rateOffset: 0.86
  },
  {
    id: "fenrir-sports-commentator",
    name: "26. Fenrir Sports - Action Sports Commentator (Male)",
    description: "High-energy, passionate sports commentator male voice for live match updates.",
    category: "premade",
    gender: "male",
    ageGroup: "adult",
    ageLabel: "👨 ৩১ বছর",
    geminiVoice: "Fenrir",
    nativePitch: 1.04,
    dspProfile: "sports",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "high-energy, booming, passionate live stadium sports commentator male voice",
    pitchOffset: 0.94,
    rateOffset: 1.16
  },
  {
    id: "puck-fantasy-hero",
    name: "27. Puck Hero - Young Adventure Protagonist (Male)",
    description: "Brave, energetic young male hero voice for video games and action stories.",
    category: "premade",
    gender: "male",
    ageGroup: "youth",
    ageLabel: "👦 ২১ বছর",
    geminiVoice: "Sadachbia",
    nativePitch: 1.05,
    dspProfile: "bright",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "brave, energetic young protagonist adventure hero male voice",
    pitchOffset: 1.02,
    rateOffset: 1.06
  },
  {
    id: "charon-spiritual-sage",
    name: "28. Charon Master - Peaceful Spiritual Sage (Male)",
    description: "Resonant, calm, reverent male voice for spiritual reflection and peace.",
    category: "premade",
    gender: "male",
    ageGroup: "elderly",
    ageLabel: "👴 ৬৫ বছর",
    geminiVoice: "Sadaltager",
    nativePitch: 0.85,
    dspProfile: "elderly",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "reverent, calm, wise 65-year-old spiritual sage elder male voice",
    pitchOffset: 0.62,
    rateOffset: 0.84
  },
  {
    id: "fenrir-radio-dj",
    name: "29. Fenrir Radio - FM Radio Jockey (Male)",
    description: "Upbeat, friendly, conversational radio jockey male voice for music shows.",
    category: "premade",
    gender: "male",
    ageGroup: "adult",
    ageLabel: "👨 ২৬ বছর",
    geminiVoice: "Achird",
    nativePitch: 1.02,
    dspProfile: "broadcast",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "trendy, friendly, upbeat conversational FM radio jockey male voice",
    pitchOffset: 0.92,
    rateOffset: 1.08
  },
  {
    id: "zephyr-pro-gamer",
    name: "30. Zephyr Gamer - Pro Gaming Streamer (Male)",
    description: "Hyped, energetic male voice for gaming highlights and streaming reactions.",
    category: "premade",
    gender: "male",
    ageGroup: "youth",
    ageLabel: "👦 ১৭ বছর",
    geminiVoice: "Sadachbia",
    nativePitch: 1.11,
    dspProfile: "sports",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "hyped, excited, energetic teenage gaming streamer boy voice",
    pitchOffset: 1.04,
    rateOffset: 1.14
  },
  {
    id: "charon-ultra-bass",
    name: "31. Charon Bass - Ultra Deep Movie Dubbing (Male)",
    description: "Ultra-deep, bass-heavy male voice for movie dubbing, mystery thrillers & epic trailers.",
    category: "premade",
    gender: "male",
    ageGroup: "mature",
    ageLabel: "👨 ৫০ বছর",
    geminiVoice: "Umbriel",
    nativePitch: 0.76,
    dspProfile: "deep_bass",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "ultra-deep booming sub-bass heavy cinematic movie dubbing male voice",
    pitchOffset: 0.48,
    rateOffset: 0.88
  },
  {
    id: "fenrir-drama-hero",
    name: "32. Fenrir Drama - Serial Drama Hero (Male)",
    description: "Emotional, romantic, strong male drama hero voice for dialogues.",
    category: "premade",
    gender: "male",
    ageGroup: "adult",
    ageLabel: "👨 ২৯ বছর",
    geminiVoice: "Algieba",
    nativePitch: 0.96,
    dspProfile: "warm",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "romantic, smooth, strong emotional drama serial hero male voice",
    pitchOffset: 0.85,
    rateOffset: 0.96
  },
  {
    id: "puck-shoutcaster",
    name: "33. Puck Esports - Esports Shoutcaster (Male)",
    description: "Super energetic, ultra-fast esports shoutcaster voice for gaming commentary.",
    category: "premade",
    gender: "male",
    ageGroup: "youth",
    ageLabel: "👦 ২২ বছর",
    geminiVoice: "Fenrir",
    nativePitch: 1.10,
    dspProfile: "sports",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "fast-paced, hyper energetic live esports shoutcaster male voice",
    pitchOffset: 1.10,
    rateOffset: 1.18
  },
  {
    id: "charon-detective",
    name: "34. Charon Detective - Crime Thriller Investigator (Male)",
    description: "Low, whispery, analytical male detective voice for crime thrillers.",
    category: "premade",
    gender: "male",
    ageGroup: "mature",
    ageLabel: "👨 ৪০ বছর",
    geminiVoice: "Enceladus",
    nativePitch: 0.88,
    dspProfile: "cinematic",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "analytical, quiet, gritty noir detective male narrator voice",
    pitchOffset: 0.68,
    rateOffset: 0.88
  },
  {
    id: "zephyr-ancient-monk",
    name: "35. Zephyr Monk - Deep Spiritual Chant (Male)",
    description: "Deep resonating, ancient sage narration voice for spiritual content.",
    category: "premade",
    gender: "male",
    ageGroup: "elderly",
    ageLabel: "👴 ৭৫ বছর",
    geminiVoice: "Sadaltager",
    nativePitch: 0.78,
    dspProfile: "elderly",
    createdAt: new Date().toISOString(),
    accent: "Global",
    promptStyle: "ancient, slow, deeply resonant elderly monk wise narration voice",
    pitchOffset: 0.52,
    rateOffset: 0.80
  },
  {
    id: "fenrir-motivational",
    name: "36. Fenrir Speaker - Motivational Speaker (Male)",
    description: "Powerful, inspiring motivational speaker male voice.",
    category: "premade",
    gender: "male",
    ageGroup: "adult",
    ageLabel: "👨 ৩৬ বছর",
    geminiVoice: "Orus",
    nativePitch: 0.94,
    dspProfile: "broadcast",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "powerful, passionate, inspiring stage motivational speaker male voice",
    pitchOffset: 0.88,
    rateOffset: 1.05
  },
  {
    id: "david-action-film",
    name: "37. David - Hardboiled Action Film Narrator (Male)",
    description: "Grit, rough, gritty action film voice actor for blockbusters.",
    category: "premade",
    gender: "male",
    ageGroup: "mature",
    ageLabel: "👨 ৪৪ বছর",
    geminiVoice: "Algenib",
    nativePitch: 0.86,
    dspProfile: "deep_bass",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "gritty, rough, hardboiled blockbuster action film narrator male voice",
    pitchOffset: 0.66,
    rateOffset: 0.94
  },
  {
    id: "marcus-nature-docu",
    name: "38. Marcus - History & Nature Documentary Host (Male)",
    description: "Awe-inspiring, warm, educational male narrator voice for nature films.",
    category: "premade",
    gender: "male",
    ageGroup: "mature",
    ageLabel: "👨‍💼 ৪৮ বছর",
    geminiVoice: "Rasalgethi",
    nativePitch: 0.92,
    dspProfile: "warm",
    createdAt: new Date().toISOString(),
    accent: "English / Bangla",
    promptStyle: "warm, dignified, awe-inspiring BBC nature documentary male narrator voice",
    pitchOffset: 0.78,
    rateOffset: 0.92
  },

  // --- NEUTRAL & SPECIAL CHARACTERS (39 to 40) ---
  {
    id: "zephyr-cyber-ai",
    name: "39. Zephyr Robot - Cyberpunk AI Assistant (Neutral)",
    description: "Futuristic synthetic AI assistant voice for tech clips and sci-fi interfaces.",
    category: "premade",
    gender: "neutral",
    ageGroup: "adult",
    ageLabel: "🤖 AI রোবট",
    geminiVoice: "Iapetus",
    nativePitch: 0.92,
    dspProfile: "robot",
    createdAt: new Date().toISOString(),
    accent: "Futuristic",
    promptStyle: "robotic, precise, synthetic futuristic cybernetic AI assistant voice",
    pitchOffset: 0.80,
    rateOffset: 0.98
  },
  {
    id: "puck-child-ad",
    name: "40. Puck Child - Playful Cartoon Child (Neutral)",
    description: "Cute, lively child voice actor for cartoon dubbing & TV ads.",
    category: "premade",
    gender: "neutral",
    ageGroup: "child",
    ageLabel: "🧒 ৮ বছর",
    geminiVoice: "Leda",
    nativePitch: 1.30,
    dspProfile: "child",
    createdAt: new Date().toISOString(),
    accent: "Bangla / English",
    promptStyle: "cute, lively, high-pitched 8-year-old playful cartoon child voice",
    pitchOffset: 1.70,
    rateOffset: 1.12
  }
];

interface VoiceCloningStudioProps {
  initialOpenCloneModal?: boolean;
  initialSelectedVoiceId?: string;
}

export default function VoiceCloningStudio({
  initialOpenCloneModal = false,
  initialSelectedVoiceId
}: VoiceCloningStudioProps = {}) {
  // --- STATES ---
  const [voices, setVoices] = useState<ClonedVoice[]>(() => {
    const saved = localStorage.getItem("cloned_voices_list");
    let userCloned: ClonedVoice[] = [];
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        userCloned = parsed.filter((v: ClonedVoice) => v.category === "cloned");
      } catch (e) {
        userCloned = [];
      }
    }
    return [...DEFAULT_PREMADE_VOICES, ...userCloned];
  });

  const [selectedVoiceId, setSelectedVoiceId] = useState<string>(initialSelectedVoiceId || DEFAULT_PREMADE_VOICES[0].id);
  const [textInput, setTextInput] = useState("ধন্যবাদ! আমার ক্লোন করা ভয়েস দিয়ে টেক্সটকে একদম রিয়েলিস্টিক ভয়েসে রূপান্তর করুন।");
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  
  // Voice Gender, Category & Age Filters
  const [genderFilter, setGenderFilter] = useState<"all" | "female" | "male" | "cloned">("all");
  const [ageFilter, setAgeFilter] = useState<"all" | "child" | "youth" | "adult" | "mature" | "elderly">("all");
  const [catalogSearch, setCatalogSearch] = useState<string>("");

  // Voice Settings (ElevenLabs parameters)
  const [stability, setStability] = useState<number>(0.75);
  const [similarityBoost, setSimilarityBoost] = useState<number>(0.85);
  const [styleExaggeration, setStyleExaggeration] = useState<number>(0.20);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);

  // Ambient Background Music & Sound Effects State
  const [bgMusicType, setBgMusicType] = useState<"none" | "news" | "lofi" | "meditation" | "vlog">("none");
  const [bgMusicVolume, setBgMusicVolume] = useState<number>(0.18); // Default 18% background music volume

  // New Voice Clone Form State
  const [isCloneModalOpen, setIsCloneModalOpen] = useState(initialOpenCloneModal);

  useEffect(() => {
    if (initialSelectedVoiceId) {
      setSelectedVoiceId(initialSelectedVoiceId);
    }
  }, [initialSelectedVoiceId]);

  useEffect(() => {
    if (initialOpenCloneModal) {
      setIsCloneModalOpen(true);
    }
  }, [initialOpenCloneModal]);
  const [newVoiceName, setNewVoiceName] = useState("");
  const [newVoiceDescription, setNewVoiceDescription] = useState("");
  const [newVoiceTimbre, setNewVoiceTimbre] = useState<"female_clear" | "female_soft" | "male_deep" | "male_young" | "child">("female_clear");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isUploadingVoice, setIsUploadingVoice] = useState(false);

  // Audio Generation & Playback State
  const [isGeneratingTTS, setIsGeneratingTTS] = useState(false);
  const [previewingVoiceId, setPreviewingVoiceId] = useState<string | null>(null);
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null);
  const [generatedAudioMime, setGeneratedAudioMime] = useState<string>("audio/wav");
  const [lastVoiceBadge, setLastVoiceBadge] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioVolume, setAudioVolume] = useState(1.0);
  const [isMuted, setIsMuted] = useState(false);
  
  // AudioContext & Blob URL references
  const audioCtxRef = useRef<AudioContext | null>(null);
  const activeAudioSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const activeBlobUrlRef = useRef<string | null>(null);
  
  // Code snippet viewer tab
  const [showCodeSnippet, setShowCodeSnippet] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeCodeTab, setActiveCodeTab] = useState<"frontend" | "backend" | "curl">("frontend");

  // Status & Notification
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "info" | "error"; text: string } | null>(null);

  // Audio & Mic Refs
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingTimerRef = useRef<any>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Cleanup Blob URLs on unmount
  useEffect(() => {
    return () => {
      if (activeBlobUrlRef.current) {
        URL.revokeObjectURL(activeBlobUrlRef.current);
        activeBlobUrlRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
    };
  }, []);

  // Helper to update generatedAudioUrl while revoking stale Blob URLs
  const setManagedAudioUrl = (nextUrl: string, mimeType = "audio/wav") => {
    if (activeBlobUrlRef.current && activeBlobUrlRef.current !== nextUrl) {
      URL.revokeObjectURL(activeBlobUrlRef.current);
      activeBlobUrlRef.current = null;
    }
    if (nextUrl.startsWith("blob:")) {
      activeBlobUrlRef.current = nextUrl;
    }
    setGeneratedAudioMime(mimeType);
    setGeneratedAudioUrl(nextUrl);
  };

  // Sync cloned voices to LocalStorage
  useEffect(() => {
    const userClonedOnly = voices.filter(v => v.category === "cloned");
    localStorage.setItem("cloned_voices_list", JSON.stringify(userClonedOnly));
  }, [voices]);

  // Audio Player Listeners
  useEffect(() => {
    const audio = audioPlayerRef.current;
    if (!audio) return;

    const onLoadedMetadata = () => setAudioDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onTimeUpdate = () => setAudioCurrentTime(audio.currentTime || 0);
    const onPlay = () => setIsPlayingAudio(true);
    const onPause = () => setIsPlayingAudio(false);
    const onEnded = () => {
      setIsPlayingAudio(false);
      setAudioCurrentTime(0);
    };

    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  // Update volume and playback rate dynamically
  useEffect(() => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.volume = isMuted ? 0 : audioVolume;
      audioPlayerRef.current.playbackRate = playbackSpeed;
    }
  }, [audioVolume, isMuted, playbackSpeed]);

  // Handle Recording Voice Sample
  const startMicRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        setRecordedBlob(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (err: any) {
      console.error("Microphone access error:", err);
      const isBengali = language === "bn";
      setStatusMessage({
        type: "error",
        text: isBengali 
          ? "মাইক্রোফোন ব্যবহারের অনুমতি দেওয়া হয়নি। দয়া করে ব্রাউজারের এড্রেস বারে ক্লিক করে মাইক্রোফোন এলাউ (Allow) করুন অথবা নিচে থাকা 'Upload .mp3 / .wav' বাটনে ক্লিক করে অডিও ফাইল আপলোড করুন।"
          : "Microphone permission denied. Please click the lock icon in your browser URL bar to allow microphone access, or upload an audio file directly using the Upload button."
      });
    }
  };

  const stopMicRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(recordingTimerRef.current);
    }
  };

  // Upload or Clone Voice Action
  const handleVoiceCloneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVoiceName.trim()) {
      setStatusMessage({ type: "error", text: "Please enter a name for your cloned voice." });
      return;
    }

    if (!audioFile && !recordedBlob) {
      setStatusMessage({ type: "error", text: "Please upload an audio sample file or record your voice." });
      return;
    }

    setIsUploadingVoice(true);
    setStatusMessage({ type: "info", text: "Analyzing voice acoustics and creating cloned voice profile..." });

    try {
      let base64Audio = "";
      if (audioFile) {
        base64Audio = await fileToBase64(audioFile);
      } else if (recordedBlob) {
        base64Audio = await blobToBase64(recordedBlob);
      }

      const response = await fetch("/api/voice-clone/add-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newVoiceName.trim(),
          description: newVoiceDescription.trim() || "User uploaded custom voice sample",
          audioBase64: base64Audio,
          fileName: audioFile ? audioFile.name : "recorded_voice_sample.webm"
        })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Failed to clone voice on server.");
      }

      const timbrePresets: Record<typeof newVoiceTimbre, {
        gender: "male" | "female";
        geminiVoice: string;
        ageGroup: ClonedVoice["ageGroup"];
        ageLabel: string;
        nativePitch: number;
        pitchOffset: number;
        dspProfile: ClonedVoice["dspProfile"];
      }> = {
        female_clear: { gender: "female", geminiVoice: "Despina", ageGroup: "adult", ageLabel: "👩 কাস্টম", nativePitch: 1.0, pitchOffset: 1.32, dspProfile: "broadcast" },
        female_soft: { gender: "female", geminiVoice: "Sulafat", ageGroup: "adult", ageLabel: "👩 কোমল", nativePitch: 0.96, pitchOffset: 1.18, dspProfile: "warm" },
        male_deep: { gender: "male", geminiVoice: "Alnilam", ageGroup: "mature", ageLabel: "👨 গভীর", nativePitch: 0.88, pitchOffset: 0.68, dspProfile: "deep_bass" },
        male_young: { gender: "male", geminiVoice: "Puck", ageGroup: "youth", ageLabel: "👦 তরুণ", nativePitch: 1.04, pitchOffset: 1.02, dspProfile: "bright" },
        child: { gender: "female", geminiVoice: "Leda", ageGroup: "child", ageLabel: "🧒 শিশু", nativePitch: 1.24, pitchOffset: 1.62, dspProfile: "child" }
      };
      const preset = timbrePresets[newVoiceTimbre];

      const newVoiceItem: ClonedVoice = {
        id: result.voice_id || `cloned-${Date.now()}`,
        name: newVoiceName.trim(),
        description: newVoiceDescription.trim() || "Custom Voice Sample",
        category: "cloned",
        gender: preset.gender,
        ageGroup: preset.ageGroup,
        ageLabel: preset.ageLabel,
        geminiVoice: preset.geminiVoice,
        nativePitch: preset.nativePitch,
        pitchOffset: preset.pitchOffset,
        rateOffset: 1.0,
        dspProfile: preset.dspProfile,
        createdAt: new Date().toISOString(),
        accent: "Custom Sample"
      };

      setVoices(prev => [newVoiceItem, ...prev]);
      setSelectedVoiceId(newVoiceItem.id);
      setIsCloneModalOpen(false);
      setNewVoiceName("");
      setNewVoiceDescription("");
      setNewVoiceTimbre("female_clear");
      setAudioFile(null);
      setRecordedBlob(null);

      setStatusMessage({
        type: "success",
        text: `Voice "${newVoiceItem.name}" cloned successfully! You can now convert text to speech using this voice.`
      });
    } catch (err: any) {
      console.error("Voice Clone error:", err);
      setStatusMessage({ type: "error", text: err.message || "Failed to clone voice. Please try again." });
    } finally {
      setIsUploadingVoice(false);
    }
  };

  // Granular Pitch Shifter helper: shifts pitch independently of speech tempo
  const pitchShiftAudioBuffer = (
    audioCtx: BaseAudioContext,
    inputBuffer: AudioBuffer,
    pitchRatio: number,
    speedRatio: number = 1.0
  ): AudioBuffer => {
    const numChannels = inputBuffer.numberOfChannels;
    const sampleRate = inputBuffer.sampleRate;
    const inputLength = inputBuffer.length;
    
    // Output duration depends on speedRatio (default 1.0x = same human speaking speed)
    const effectiveSpeed = Math.min(1.4, Math.max(0.7, speedRatio));
    const outputLength = Math.floor(inputLength / effectiveSpeed);
    const outputBuffer = audioCtx.createBuffer(numChannels, outputLength, sampleRate);

    const grainSize = Math.floor(sampleRate * 0.032); // 32ms grain window
    const grainOverlap = 0.5;
    const hopSizeOut = Math.floor(grainSize * (1 - grainOverlap));

    const window = new Float32Array(grainSize);
    for (let i = 0; i < grainSize; i++) {
      window[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (grainSize - 1)));
    }

    const effectivePitch = Math.min(2.2, Math.max(0.35, pitchRatio));

    for (let channel = 0; channel < numChannels; channel++) {
      const inputData = inputBuffer.getChannelData(channel);
      const outputData = outputBuffer.getChannelData(channel);

      let outPos = 0;
      let inPos = 0;

      while (outPos + grainSize < outputLength && inPos + grainSize * effectivePitch < inputLength) {
        for (let i = 0; i < grainSize; i++) {
          const readIdx = inPos + i * effectivePitch;
          const readIdxFloor = Math.floor(readIdx);
          const readIdxCeil = Math.min(inputLength - 1, readIdxFloor + 1);
          const frac = readIdx - readIdxFloor;

          const sampledVal = (1 - frac) * inputData[readIdxFloor] + frac * inputData[readIdxCeil];
          const windowedVal = sampledVal * window[i];

          outputData[outPos + i] += windowedVal;
        }

        outPos += hopSizeOut;
        inPos += hopSizeOut * effectiveSpeed;
      }
    }

    return outputBuffer;
  };

  // Helper to synthesize procedural background music/atmosphere track
  const generateBgMusicBuffer = (
    audioCtx: BaseAudioContext,
    durationSec: number,
    musicType: "none" | "news" | "lofi" | "meditation" | "vlog"
  ): AudioBuffer | null => {
    if (musicType === "none" || durationSec <= 0) return null;

    const sampleRate = audioCtx.sampleRate;
    const numSamples = Math.floor(sampleRate * durationSec);
    const bgBuffer = audioCtx.createBuffer(1, numSamples, sampleRate);
    const channel = bgBuffer.getChannelData(0);

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      let val = 0;

      if (musicType === "news") {
        // News stager pulsing rhythm (C -> G -> Am -> F)
        const beat = Math.floor(t * 2.5) % 4;
        const freq = beat === 0 ? 130.81 : beat === 1 ? 196.00 : beat === 2 ? 220.00 : 174.61;
        const sub = Math.sin(2 * Math.PI * (freq / 2) * t) * 0.3;
        const chord = Math.sin(2 * Math.PI * freq * t) * 0.3 + Math.sin(2 * Math.PI * freq * 1.25 * t) * 0.2;
        val = (sub + chord) * (0.8 + 0.2 * Math.sin(2 * Math.PI * 5 * t));
      } else if (musicType === "lofi") {
        // Soft Lofi / Piano warm chord pad
        const chordTime = Math.floor(t / 3) % 4;
        const freqs = chordTime === 0 ? [261.63, 329.63, 392.00] :
                      chordTime === 1 ? [220.00, 261.63, 329.63] :
                      chordTime === 2 ? [174.61, 220.00, 261.63] :
                      [196.00, 246.94, 293.66];
        let cVal = 0;
        const env = Math.exp(-1.5 * ((t % 3) / 3));
        for (const f of freqs) {
          cVal += Math.sin(2 * Math.PI * f * t) * env;
        }
        val = cVal * 0.25;
      } else if (musicType === "meditation") {
        // Soothing Tibetan / Ambient meditation pad
        const base = Math.sin(2 * Math.PI * 110 * t);
        const fifth = Math.sin(2 * Math.PI * 164.81 * t);
        const shimmer = Math.sin(2 * Math.PI * 329.63 * t) * 0.3 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 0.2 * t));
        val = (base + fifth + shimmer) * 0.25;
      } else if (musicType === "vlog") {
        // Cheerful upbeat acoustic strum rhythm
        const strum = (t * 4) % 1;
        const env = Math.exp(-4 * strum);
        const chord = Math.sin(2 * Math.PI * 329.63 * t) + Math.sin(2 * Math.PI * 392.00 * t);
        val = chord * env * 0.22;
      }

      channel[i] = val;
    }

    return bgBuffer;
  };

  // Render character-calibrated pitch/EQ audio and optional Background Music
  const generatePitchShiftedWavDataUri = async (
    audioUrl: string,
    voiceObj?: ClonedVoice,
    isNativeMultiVoice = false
  ): Promise<{ url: string; mimeType: string }> => {
    let tempCtx: AudioContext | null = null;
    try {
      const gender = voiceObj?.gender || "female";
      const rawPitchOffset = voiceObj?.pitchOffset || 1.0;
      const rawRateOffset = voiceObj?.rateOffset || 1.0;
      const dspProfile = voiceObj?.dspProfile || "default";

      // Calibrated character pitch:
      // - On Gemini 3.8 multi-voice audio, each speaker already has a unique human voice; apply exact character nativePitch
      //   so adults stay studio-natural while children (1.24-1.30), deep bass/villains (0.76-0.84), and seniors (0.78-0.85) sound unmistakably distinct!
      // - On single-voice fallback (Google Translate TTS), apply full rawPitchOffset so gender & age differences remain clear.
      const pitchOffset = isNativeMultiVoice
        ? (voiceObj?.nativePitch ?? 1.0)
        : rawPitchOffset;

      const rateOffset = isNativeMultiVoice
        ? Math.min(1.20, Math.max(0.82, rawRateOffset))
        : rawRateOffset;

      const needsPitchOrRate = Math.abs(pitchOffset - 1.0) >= 0.025 || Math.abs(rateOffset - 1.0) >= 0.025;
      const needsDsp = dspProfile !== "default" && dspProfile !== "warm";

      // Pure passthrough only if no pitch shift, no special DSP profile, and no background music
      if (isNativeMultiVoice && bgMusicType === "none" && !needsPitchOrRate && !needsDsp) {
        return { url: audioUrl, mimeType: "audio/wav" };
      }

      const res = await fetch(audioUrl);
      const arrayBuffer = await res.arrayBuffer();

      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) {
        return { url: audioUrl, mimeType: audioUrl.includes("audio/mp3") ? "audio/mp3" : "audio/wav" };
      }

      tempCtx = new AudioCtxClass();
      const decodedBuffer = await tempCtx.decodeAudioData(arrayBuffer.slice(0));

      // Only apply granular pitch/tempo shifting when the character actually needs it (avoids artifacts on 1.0x studio voices)
      const processedBuf = needsPitchOrRate
        ? pitchShiftAudioBuffer(tempCtx, decodedBuffer, pitchOffset, rateOffset)
        : decodedBuffer;

      // Apply authentic metallic ring-modulation for futuristic Cyberpunk Robot AI
      if (dspProfile === "robot") {
        const ch = processedBuf.getChannelData(0);
        const sr = processedBuf.sampleRate;
        const modFreq = 58; // 58Hz sci-fi synthetic vocoder carrier
        for (let i = 0; i < ch.length; i++) {
          const mod = 0.55 + 0.45 * Math.sin((2 * Math.PI * modFreq * i) / sr);
          ch[i] = ch[i] * mod;
        }
      }

      const sampleRate = processedBuf.sampleRate;
      const outputLength = Math.max(1, processedBuf.length);

      const offlineCtx = new OfflineAudioContext(1, outputLength, sampleRate);
      const source = offlineCtx.createBufferSource();
      source.buffer = processedBuf;

      // Build character-specific acoustic filter chain based on dspProfile
      const nodes: AudioNode[] = [source];

      if (dspProfile === "child") {
        const hp = offlineCtx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 180;
        nodes.push(hp);

        const formant = offlineCtx.createBiquadFilter();
        formant.type = "peaking";
        formant.frequency.value = 3400;
        formant.gain.value = 6.5;
        formant.Q.value = 1.4;
        nodes.push(formant);
      } else if (dspProfile === "deep_bass" || dspProfile === "cinematic") {
        const ls = offlineCtx.createBiquadFilter();
        ls.type = "lowshelf";
        ls.frequency.value = 115;
        ls.gain.value = dspProfile === "deep_bass" ? 7.5 : 4.5;
        nodes.push(ls);

        const midCut = offlineCtx.createBiquadFilter();
        midCut.type = "peaking";
        midCut.frequency.value = 900;
        midCut.gain.value = -2.0;
        midCut.Q.value = 1.0;
        nodes.push(midCut);
      } else if (dspProfile === "elderly") {
        const chest = offlineCtx.createBiquadFilter();
        chest.type = "peaking";
        chest.frequency.value = 190;
        chest.gain.value = 4.5;
        chest.Q.value = 1.1;
        nodes.push(chest);

        const softTop = offlineCtx.createBiquadFilter();
        softTop.type = "lowpass";
        softTop.frequency.value = 4400;
        nodes.push(softTop);
      } else if (dspProfile === "asmr") {
        const prox = offlineCtx.createBiquadFilter();
        prox.type = "lowshelf";
        prox.frequency.value = 220;
        prox.gain.value = 4.0;
        nodes.push(prox);

        const softMid = offlineCtx.createBiquadFilter();
        softMid.type = "peaking";
        softMid.frequency.value = 1500;
        softMid.gain.value = -2.5;
        softMid.Q.value = 1.0;
        nodes.push(softMid);

        const air = offlineCtx.createBiquadFilter();
        air.type = "highshelf";
        air.frequency.value = 6000;
        air.gain.value = 4.5;
        nodes.push(air);
      } else if (dspProfile === "robot") {
        const bp = offlineCtx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 1350;
        bp.Q.value = 0.85;
        nodes.push(bp);
      } else if (dspProfile === "sports" || dspProfile === "broadcast") {
        const presence = offlineCtx.createBiquadFilter();
        presence.type = "peaking";
        presence.frequency.value = dspProfile === "sports" ? 2400 : 2700;
        presence.gain.value = dspProfile === "sports" ? 5.0 : 3.5;
        presence.Q.value = 1.2;
        nodes.push(presence);
      } else if (dspProfile === "bright") {
        const hs = offlineCtx.createBiquadFilter();
        hs.type = "highshelf";
        hs.frequency.value = 3800;
        hs.gain.value = 3.5;
        nodes.push(hs);
      } else if (gender === "male") {
        const ls = offlineCtx.createBiquadFilter();
        ls.type = "lowshelf";
        ls.frequency.value = 160;
        ls.gain.value = 3.0;
        nodes.push(ls);
      } else {
        const warm = offlineCtx.createBiquadFilter();
        warm.type = "highshelf";
        warm.frequency.value = 4200;
        warm.gain.value = 2.0;
        nodes.push(warm);
      }

      // Dynamic Compressor to normalize volume and avoid clipping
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

      const voiceGain = offlineCtx.createGain();
      voiceGain.gain.value = 1.0;
      nodes[nodes.length - 1].connect(voiceGain);
      voiceGain.connect(offlineCtx.destination);

      // Add background music track if selected
      if (bgMusicType !== "none") {
        const durationSec = processedBuf.duration;
        const bgBuf = generateBgMusicBuffer(offlineCtx, durationSec, bgMusicType);
        if (bgBuf) {
          const bgSource = offlineCtx.createBufferSource();
          bgSource.buffer = bgBuf;
          const bgGain = offlineCtx.createGain();
          bgGain.gain.value = Math.min(0.5, Math.max(0.05, bgMusicVolume));
          bgSource.connect(bgGain);
          bgGain.connect(offlineCtx.destination);
          bgSource.start(0);
        }
      }

      source.start(0);

      const renderedBuffer = await offlineCtx.startRendering();
      const channelData = renderedBuffer.getChannelData(0);

      // Convert Float32 channelData to WAV Blob URL (fast & memory-safe)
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

      const wavBlob = new Blob([wavBuffer], { type: "audio/wav" });
      return { url: URL.createObjectURL(wavBlob), mimeType: "audio/wav" };
    } catch (err) {
      console.warn("Audio post-processing fallback to original stream:", err);
      return { url: audioUrl, mimeType: audioUrl.includes("audio/mp3") ? "audio/mp3" : "audio/wav" };
    } finally {
      if (tempCtx && tempCtx.state !== "closed") {
        tempCtx.close().catch(() => {});
      }
    }
  };

  // Synthesize downloadable WAV data URI for fallback with distinct fundamental frequencies
  const synthesizeFallbackWavDataUrl = (text: string, voiceObj?: ClonedVoice): string => {
    try {
      const sampleRate = 22050;
      const isFemale = (voiceObj?.gender || "female") === "female";
      // Fundamental frequency: Female ~240Hz, Male ~120Hz
      const baseFreq = isFemale ? 240 : 120;
      const pitchMul = voiceObj?.pitchOffset || (isFemale ? 1.35 : 0.78);
      const targetFreq = baseFreq * pitchMul;

      const durationSec = Math.max(2, Math.min(30, (text || "Speech").length * 0.12));
      const numSamples = Math.floor(sampleRate * durationSec);
      const pcmData = new Int16Array(numSamples);

      for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        const env = Math.sin(Math.PI * (i / numSamples));
        const fundamental = Math.sin(2 * Math.PI * targetFreq * t);
        const harmonic1 = 0.4 * Math.sin(2 * Math.PI * (targetFreq * 2) * t);
        const harmonic2 = 0.2 * Math.sin(2 * Math.PI * (targetFreq * 3) * t);
        const wave = (fundamental + harmonic1 + harmonic2) * env * 0.35;
        pcmData[i] = Math.max(-32768, Math.min(32767, Math.floor(wave * 32767)));
      }

      const dataSize = numSamples * 2;
      const buffer = new ArrayBuffer(44 + dataSize);
      const view = new DataView(buffer);

      const writeString = (offset: number, str: string) => {
        for (let idx = 0; idx < str.length; idx++) {
          view.setUint8(offset + idx, str.charCodeAt(idx));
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

      const pcmBytes = new Uint8Array(pcmData.buffer);
      new Uint8Array(buffer, 44).set(pcmBytes);

      let binary = "";
      const bytes = new Uint8Array(buffer);
      for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return `data:audio/wav;base64,${btoa(binary)}`;
    } catch (e) {
      console.error("Error creating WAV data URI:", e);
      return "";
    }
  };

  // Play a prepared audio URL through the studio HTML5 audio element
  const playAudioUrlDirectly = async (url: string, label: string) => {
    const audio = audioPlayerRef.current;
    if (!audio) return;
    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
      audio.pause();
      audio.muted = isMuted;
      audio.src = url;
      audio.volume = isMuted ? 0 : audioVolume;
      audio.playbackRate = playbackSpeed;
      audio.currentTime = 0;
      audio.load();
      await audio.play();
      setIsPlayingAudio(true);
      setStatusMessage({
        type: "success",
        text: `🔊 অডিও প্লে হচ্ছে (${label})!`
      });
    } catch (playErr) {
      console.log("Autoplay paused by browser policy:", playErr);
      setIsPlayingAudio(false);
      setStatusMessage({
        type: "success",
        text: `✅ অডিও তৈরি হয়েছে (${label})! শুনতে নিচের ▶ Play বাটনে ক্লিক করুন।`
      });
    }
  };

  // Convert Text to Speech (TTS)
  const handleGenerateTTS = async (e?: React.FormEvent, overrideText?: string, overrideVoice?: ClonedVoice) => {
    if (e) e.preventDefault();
    const textToSpeak = (overrideText ?? textInput).trim();
    if (!textToSpeak) {
      setStatusMessage({ type: "error", text: "দয়া করে ভয়েস তৈরির জন্য কিছু টেক্সট লিখুন।" });
      return;
    }

    const selectedVoiceObj = overrideVoice || voices.find(v => v.id === selectedVoiceId) || voices[0];

    // Synchronously unlock mobile Chrome / iOS Safari audio element before async fetch
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    const audioEl = audioPlayerRef.current;
    if (audioEl) {
      try {
        audioEl.pause();
        audioEl.muted = true;
        audioEl.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
        const unlockPromise = audioEl.play();
        if (unlockPromise && typeof unlockPromise.then === "function") {
          unlockPromise.then(() => {
            audioEl.pause();
            audioEl.muted = false;
          }).catch(() => {
            audioEl.muted = false;
          });
        } else {
          audioEl.muted = false;
        }
      } catch {
        audioEl.muted = false;
      }
    }

    setIsGeneratingTTS(true);
    setStatusMessage({
      type: "info",
      text: `🎙️ "${selectedVoiceObj?.name || "Selected Voice"}" কণ্ঠে অডিও তৈরি হচ্ছে...`
    });

    try {
      const response = await fetch("/api/generate-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voiceId: selectedVoiceObj?.id || selectedVoiceId,
          geminiVoice: selectedVoiceObj?.geminiVoice,
          voiceName: selectedVoiceObj?.name,
          gender: selectedVoiceObj?.gender,
          description: selectedVoiceObj?.description,
          promptStyle: selectedVoiceObj?.promptStyle,
          text: textToSpeak,
          stability,
          similarityBoost,
          styleExaggeration,
          language
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "TTS Generation failed.");
      }

      const result = await response.json();

      let rawUrl = "";
      if (result.audioUrl) {
        rawUrl = result.audioUrl;
      } else if (result.base64Audio) {
        const mimeType = result.mimeType || "audio/wav";
        rawUrl = `data:${mimeType};base64,${result.base64Audio}`;
      }

      if (rawUrl) {
        const processed = await generatePitchShiftedWavDataUri(
          rawUrl,
          selectedVoiceObj,
          Boolean(result.isGeminiTTS || result.isElevenLabs)
        );
        const speakerInfo = result.voiceUsed ? `${selectedVoiceObj?.name} [${result.voiceUsed}]` : (selectedVoiceObj?.name || "Selected Character");
        setLastVoiceBadge(speakerInfo);
        setManagedAudioUrl(processed.url, processed.mimeType);
        await playAudioUrlDirectly(processed.url, speakerInfo);
      } else {
        triggerWebSpeechSynthesis(textToSpeak, selectedVoiceObj);
      }
    } catch (err: any) {
      console.warn("TTS Generation network notice, falling back to browser speech:", err?.message || err);
      triggerWebSpeechSynthesis(textToSpeak, selectedVoiceObj);
    } finally {
      setIsGeneratingTTS(false);
    }
  };

  // Preview Character Voice Sample using real server TTS (with browser speech fallback)
  const previewVoiceSample = async (voiceObj?: ClonedVoice) => {
    const targetVoice = voiceObj || voices.find(v => v.id === selectedVoiceId) || voices[0];
    if (!targetVoice) return;

    setSelectedVoiceId(targetVoice.id);
    setPreviewingVoiceId(targetVoice.id);

    const shortName = targetVoice.name.replace(/^\d+\.\s*/, "").split("-")[0].trim();
    const isBn = language === "bn" || Boolean(textInput.match(/[\u0980-\u09FF]/));
    const roleLabelBn =
      targetVoice.dspProfile === "robot"
        ? "এআই রোবটের"
        : targetVoice.ageGroup === "child"
        ? "শিশুর"
        : targetVoice.ageGroup === "elderly"
        ? "প্রবীণ মানুষের"
        : targetVoice.gender === "female"
        ? "মেয়ের"
        : "ছেলের";
    const roleLabelEn =
      targetVoice.dspProfile === "robot"
        ? "AI robot"
        : targetVoice.ageGroup === "child"
        ? "child"
        : targetVoice.ageGroup === "elderly"
        ? "senior"
        : targetVoice.gender === "female"
        ? "female"
        : "male";

    const sampleText = isBn
      ? `নমস্কার! আমি ${shortName}। এটি একটি একদম আলাদা ${roleLabelBn} কণ্ঠস্বরের স্যাম্পল।`
      : `Hello! I am ${shortName}. This is a unique ${roleLabelEn} voice preview.`;

    try {
      await handleGenerateTTS(undefined, sampleText, targetVoice);
    } finally {
      setPreviewingVoiceId(null);
    }
  };

  // Web Speech API Fallback (only used when server audio is unavailable)
  const triggerWebSpeechSynthesis = (text: string, voiceObj?: ClonedVoice) => {
    const cleanText = (text || "").trim() || (language === "bn" ? "ভয়েস স্টুডিও টেস্ট প্লে" : "Voice Studio Test Play");

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setStatusMessage({ type: "error", text: "এই ব্রাউজারে Speech Synthesis সাপোর্ট করে না। অনুগ্রহ করে 'ভয়েস ও মিউজিক তৈরি করুন' বাটন ব্যবহার করুন।" });
      return;
    }

    if (audioPlayerRef.current && !audioPlayerRef.current.paused) {
      try {
        audioPlayerRef.current.pause();
      } catch {}
    }

    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {}

    const targetVoiceObj = voiceObj || voices.find(v => v.id === selectedVoiceId);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const isBengali = language === "bn" || Boolean(cleanText.match(/[\u0980-\u09FF]/));

    const targetGender = targetVoiceObj?.gender || "female";
    const availableVoices = window.speechSynthesis.getVoices() || [];

    if (isBengali) {
      utterance.lang = "bn-BD";
      const bnVoices = availableVoices.filter(v => v.lang.toLowerCase().includes("bn"));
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
      const enVoices = availableVoices.filter(v => v.lang.toLowerCase().startsWith("en"));
      if (enVoices.length > 0) {
        if (targetGender === "female") {
          const femaleEn = enVoices.find(v => {
            const n = v.name.toLowerCase();
            return (n.includes("female") || n.includes("zira") || n.includes("samantha") || n.includes("jenny") || n.includes("aria") || n.includes("hazel") || n.includes("victoria") || n.includes("karen") || n.includes("google us english") || n.includes("google")) && !n.includes("male") && !n.includes("david") && !n.includes("mark") && !n.includes("george") && !n.includes("guy");
          });
          utterance.voice = femaleEn || enVoices.find(v => !v.name.toLowerCase().includes("male") && !v.name.toLowerCase().includes("david")) || enVoices[0];
        } else if (targetGender === "male") {
          const maleEn = enVoices.find(v => {
            const n = v.name.toLowerCase();
            return (n.includes("male") || n.includes("guy") || n.includes("david") || n.includes("mark") || n.includes("george")) && !n.includes("zira") && !n.includes("samantha") && !n.includes("female");
          });
          utterance.voice = maleEn || enVoices[0];
        }
      }
    }

    const voicePitchOffset = targetVoiceObj?.pitchOffset || (targetGender === "female" ? 1.35 : 0.75);
    const baseRate = targetVoiceObj?.rateOffset || 1.0;

    utterance.volume = isMuted ? 0 : audioVolume;
    utterance.pitch = Math.min(2.0, Math.max(0.35, voicePitchOffset));
    utterance.rate = Math.min(2.0, Math.max(0.40, playbackSpeed * baseRate));

    utterance.onstart = () => {
      setIsPlayingAudio(true);
      setStatusMessage({
        type: "success",
        text: `🔊 ${targetGender === "female" ? "👩 মেয়েদের" : "👨 ছেলেদের"} কণ্ঠের অডিও প্লে হচ্ছে (${targetVoiceObj?.name || "Selected Voice"})...`
      });
    };
    utterance.onend = () => {
      setIsPlayingAudio(false);
    };
    utterance.onerror = (e: any) => {
      setIsPlayingAudio(false);
      const errorType = e?.error;
      if (errorType === "canceled" || errorType === "interrupted") {
        return;
      }
      setStatusMessage({
        type: "info",
        text: "ব্রাউজার স্পিচ ইঞ্জিন অনুপলব্ধ। উপরে 'ভয়েস ও মিউজিক তৈরি করুন' বাটনে ক্লিক করে স্টুডিও অডিও জেনারেট করুন।"
      });
    };

    setTimeout(() => {
      try {
        if ("speechSynthesis" in window) {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
          window.speechSynthesis.speak(utterance);
        }
      } catch {
        setIsPlayingAudio(false);
      }
    }, 40);
  };

  // Audio Controls
  const togglePlayPause = () => {
    if (!generatedAudioUrl) {
      handleGenerateTTS();
      return;
    }

    const audio = audioPlayerRef.current;
    if (!audio) return;

    if (isPlayingAudio || !audio.paused) {
      audio.pause();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
      setIsPlayingAudio(false);
    } else {
      if (audio.ended || (audio.duration > 0 && audio.currentTime >= audio.duration - 0.05)) {
        audio.currentTime = 0;
      }
      if (!audio.src || audio.src !== generatedAudioUrl) {
        audio.src = generatedAudioUrl;
      }
      audio.volume = isMuted ? 0 : audioVolume;
      audio.playbackRate = playbackSpeed;
      audio.play()
        .then(() => setIsPlayingAudio(true))
        .catch(() => {
          setIsPlayingAudio(false);
          setStatusMessage({ type: "error", text: "অডিও প্লে করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।" });
        });
    }
  };

  const handleDownloadAudio = () => {
    const downloadAudioData = generatedAudioUrl;
    const selectedVoiceObj = voices.find(v => v.id === selectedVoiceId);

    if (!downloadAudioData) {
      setStatusMessage({
        type: "info",
        text: "প্রথমে '🎙️ ভয়েস ও মিউজিক তৈরি করুন' বাটনে ক্লিক করে অডিও তৈরি করুন, তারপর ডাউনলোড করুন।"
      });
      return;
    }

    const voiceCleanName = (selectedVoiceObj?.name || "voice")
      .replace(/[^a-zA-Z0-9]/g, "_")
      .toLowerCase();

    let downloadUrl = downloadAudioData;
    let isBlobCreated = false;

    if (downloadAudioData.startsWith("data:")) {
      try {
        const parts = downloadAudioData.split(",");
        const mimeMatch = parts[0].match(/:(.*?);/);
        const mime = mimeMatch ? mimeMatch[1] : generatedAudioMime || "audio/wav";
        const bstr = atob(parts[1]);
        let n = bstr.length;
        const u8arr = new Uint8Array(n);
        while (n--) {
          u8arr[n] = bstr.charCodeAt(n);
        }
        const blob = new Blob([u8arr], { type: mime });
        downloadUrl = URL.createObjectURL(blob);
        isBlobCreated = true;
      } catch (e) {
        console.error("Error generating Blob for download:", e);
      }
    }

    const ext = generatedAudioMime.includes("mpeg") || generatedAudioMime.includes("mp3") || downloadAudioData.includes("audio/mpeg") || downloadAudioData.includes("audio/mp3")
      ? "mp3"
      : "wav";
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = `voice_${voiceCleanName}_${Date.now()}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    if (isBlobCreated) {
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 5000);
    }

    setStatusMessage({
      type: "success",
      text: `⬇️ অডিও ফাইল সফলভাবে ডাউনলোড হচ্ছে (.${ext.toUpperCase()})...`
    });
  };

  // Delete Cloned Voice
  const handleDeleteVoice = (id: string, name: string) => {
    setVoices(prev => prev.filter(v => v.id !== id));
    if (selectedVoiceId === id) {
      setSelectedVoiceId(DEFAULT_PREMADE_VOICES[0].id);
    }
    setStatusMessage({
      type: "info",
      text: `ভয়েস প্রোফাইল "${name}" মুছে ফেলা হয়েছে।`
    });
  };

  // Utility file readers
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(",")[1] || result);
      };
      reader.onerror = error => reject(error);
    });
  };

  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(",")[1] || result);
      };
      reader.onerror = error => reject(error);
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Code snippets for developer reference
  const frontendSnippet = `// React Frontend Integration for ElevenLabs Voice Cloning & TTS
import React, { useState } from 'react';

export function VoiceCloneComponent() {
  const [text, setText] = useState('');
  const [voiceId, setVoiceId] = useState('YOUR_VOICE_ID');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // 1. Upload Voice Sample to Clone
  const cloneVoice = async (audioFile: File, name: string) => {
    const formData = new FormData();
    formData.append('file', audioFile);
    formData.append('name', name);

    const res = await fetch('/api/voice-clone/add-voice', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    return data.voice_id;
  };

  // 2. Convert Text to Speech using Cloned Voice
  const generateSpeech = async () => {
    setLoading(true);
    const res = await fetch('/api/voice-clone/generate-tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ voiceId, text, stability: 0.75, similarityBoost: 0.85 })
    });
    const data = await res.json();
    setAudioUrl(data.audioUrl);
    setLoading(false);
  };

  return (
    <div>
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Type text..." />
      <button onClick={generateSpeech} disabled={loading}>
        {loading ? 'Synthesizing...' : 'Convert to Speech'}
      </button>
      {audioUrl && <audio src={audioUrl} controls autoPlay />}
    </div>
  );
}`;

  const backendSnippet = `// Node.js Express Backend Integration for ElevenLabs API
import express from 'express';
import fetch from 'node-fetch'; // or native fetch in Node 18+

const router = express.Router();
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;

// 1. Add / Clone Voice
router.post('/api/voice-clone/add-voice', async (req, res) => {
  const { name, description, audioBase64 } = req.body;
  
  // Create multipart boundary payload for ElevenLabs API
  const response = await fetch('https://api.elevenlabs.io/v1/voices/add', {
    method: 'POST',
    headers: {
      'xi-api-key': ELEVENLABS_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, description, files: [audioBase64] })
  });
  
  const data = await response.json();
  res.json({ voice_id: data.voice_id });
});

// 2. Convert Text to Speech (TTS)
router.post('/api/voice-clone/generate-tts', async (req, res) => {
  const { voiceId, text, stability = 0.75, similarityBoost = 0.85 } = req.body;

  const response = await fetch(\`https://api.elevenlabs.io/v1/text-to-speech/\${voiceId}\`, {
    method: 'POST',
    headers: {
      'xi-api-key': ELEVENLABS_API_KEY,
      'Content-Type': 'application/json',
      'Accept': 'audio/mpeg'
    },
    body: JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: {
        stability: stability,
        similarity_boost: similarityBoost
      }
    })
  });

  const arrayBuffer = await response.arrayBuffer();
  const base64Audio = Buffer.from(arrayBuffer).toString('base64');
  res.json({ base64Audio, mimeType: 'audio/mpeg' });
});`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const activeVoiceObj = voices.find(v => v.id === selectedVoiceId) || voices[0];

  // Filtered voice catalog list for interactive selection cards
  const filteredVoiceCatalog = voices.filter(v => {
    if (genderFilter === "female" && v.gender !== "female") return false;
    if (genderFilter === "male" && v.gender !== "male") return false;
    if (genderFilter === "cloned" && v.category !== "cloned") return false;

    if (ageFilter !== "all") {
      if (v.ageGroup) {
        if (ageFilter === "adult" && (v.ageGroup === "adult" || v.ageGroup === "mature")) return true;
        return v.ageGroup === ageFilter;
      }
      const nameL = (v.name + " " + v.description).toLowerCase();
      if (ageFilter === "child") return nameL.includes("child") || nameL.includes("kid") || nameL.includes("cartoon");
      if (ageFilter === "youth") return nameL.includes("vlogger") || nameL.includes("teen") || nameL.includes("youth") || nameL.includes("gamer");
      if (ageFilter === "adult") return nameL.includes("anchor") || nameL.includes("presenter") || nameL.includes("trainer");
      if (ageFilter === "mature") return nameL.includes("mother") || nameL.includes("trailer") || nameL.includes("corporate");
      if (ageFilter === "elderly") return nameL.includes("grandfather") || nameL.includes("old") || nameL.includes("sage") || nameL.includes("monk");
    }
    return true;
  });

  return (
    <div className="min-h-full bg-[#0D0D0F] text-zinc-100 p-3 sm:p-6 md:p-8 pb-24 flex flex-col font-sans selection:bg-teal-500 selection:text-black">
      
      {/* Audio player mounted visibly inside Step 4 controls below */}

      {/* STATUS NOTIFICATION BAR */}
      {statusMessage && (
        <div
          className={`mb-4 p-3 rounded-xl border text-xs flex items-center justify-between font-mono animate-fade-in max-w-4xl mx-auto w-full ${
            statusMessage.type === "success"
              ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-300"
              : statusMessage.type === "error"
              ? "bg-rose-950/60 border-rose-500/50 text-rose-300"
              : "bg-cyan-950/60 border-cyan-500/50 text-cyan-300"
          }`}
        >
          <div className="flex items-center gap-2.5">
            {statusMessage.type === "success" ? (
              <Check className="w-4 h-4 shrink-0 text-emerald-400" />
            ) : statusMessage.type === "error" ? (
              <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
            ) : (
              <RefreshCw className="w-4 h-4 shrink-0 text-cyan-400 animate-spin" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button
            onClick={() => setStatusMessage(null)}
            className="text-slate-400 hover:text-white text-xs px-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* COMPACT STUDIO HEADER */}
      <div className="w-full max-w-4xl mx-auto mb-6 text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-950/80 border border-teal-500/40 text-teal-300 text-xs font-mono font-bold">
          <Sparkles className="w-3.5 h-3.5 text-teal-400" />
          Google AI Voice Studio - Grok xAI Edition
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
          এআই ভয়েস ও ব্যাকগ্রাউন্ড মিউজিক স্টুডিও
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
          সহজ ৪টি ধাপে রিয়েলিস্টিক ছেলে ও মেয়েদের গলায় কথা এবং ব্যাকগ্রাউন্ড সাউন্ড যুক্ত করে অডিও তৈরি করুন
        </p>
      </div>

      {/* MAIN WORKSPACE - STEP-BY-STEP FLOW */}
      <div className="w-full max-w-4xl mx-auto space-y-6">
        
        {/* STEP 1: VOICE SELECTION */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-500 text-black font-extrabold text-xs flex items-center justify-center font-mono">১</span>
              <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-teal-400" />
                ভয়েস ক্যারেক্টার বেছে নিন (Voice Profile)
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setIsCloneModalOpen(true)}
              className="px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold text-xs rounded-xl shadow hover:brightness-110 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              + নিজের ভয়েস ক্লোন
            </button>
          </div>

          {/* Gender & Category Filters */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setGenderFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shrink-0 cursor-pointer ${
                  genderFilter === "all" ? "bg-white text-black shadow-md" : "bg-black/60 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                🌐 সকল ভয়েস ({voices.length})
              </button>
              <button
                type="button"
                onClick={() => setGenderFilter("female")}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                  genderFilter === "female" ? "bg-purple-600 text-white shadow-md ring-2 ring-purple-400 font-bold" : "bg-purple-950/40 text-purple-300 border border-purple-800/80 hover:bg-purple-900/60"
                }`}
              >
                👩 মেয়েদের কন্ঠ ({voices.filter(v => v.gender === "female").length})
              </button>
              <button
                type="button"
                onClick={() => setGenderFilter("male")}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                  genderFilter === "male" ? "bg-blue-600 text-white shadow-md ring-2 ring-blue-400 font-bold" : "bg-blue-950/40 text-blue-300 border border-blue-800/80 hover:bg-blue-900/60"
                }`}
              >
                👨 ছেলেদের কন্ঠ ({voices.filter(v => v.gender === "male").length})
              </button>
              {voices.filter(v => v.category === "cloned").length > 0 && (
                <button
                  type="button"
                  onClick={() => setGenderFilter("cloned")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                    genderFilter === "cloned" ? "bg-emerald-500 text-black font-bold shadow-md" : "bg-emerald-950/40 text-emerald-300 border border-emerald-800/80 hover:bg-emerald-900/60"
                  }`}
                >
                  🎙️ ক্লোন করা ({voices.filter(v => v.category === "cloned").length})
                </button>
              )}
            </div>

            {/* Age Filter Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none w-full sm:w-auto bg-black/40 p-1 rounded-xl border border-zinc-800/80">
              <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase px-1">বয়স:</span>
              <button
                type="button"
                onClick={() => setAgeFilter("all")}
                className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition-all shrink-0 cursor-pointer ${
                  ageFilter === "all" ? "bg-amber-500 text-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                🌐 সব
              </button>
              <button
                type="button"
                onClick={() => setAgeFilter("child")}
                className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition-all shrink-0 cursor-pointer ${
                  ageFilter === "child" ? "bg-pink-500 text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                🧒 শিশু
              </button>
              <button
                type="button"
                onClick={() => setAgeFilter("youth")}
                className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition-all shrink-0 cursor-pointer ${
                  ageFilter === "youth" ? "bg-cyan-500 text-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                👦 কিশোর
              </button>
              <button
                type="button"
                onClick={() => setAgeFilter("adult")}
                className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition-all shrink-0 cursor-pointer ${
                  ageFilter === "adult" ? "bg-indigo-500 text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                👨 তরুণ
              </button>
              <button
                type="button"
                onClick={() => setAgeFilter("elderly")}
                className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition-all shrink-0 cursor-pointer ${
                  ageFilter === "elderly" ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                👴 প্রবীণ
              </button>
            </div>
          </div>

          {/* Interactive Cards Grid for Voice Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto p-1 scrollbar-thin">
            {filteredVoiceCatalog.map(voice => {
              const isSelected = selectedVoiceId === voice.id;
              return (
                <div
                  key={voice.id}
                  onClick={() => setSelectedVoiceId(voice.id)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center justify-between gap-2.5 ${
                    isSelected
                      ? "bg-teal-950/80 border-teal-400 shadow-lg shadow-teal-950/50 ring-1 ring-teal-400"
                      : "bg-black/60 border-zinc-800/90 hover:border-zinc-700 hover:bg-zinc-900/60"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-extrabold text-base ${
                      voice.dspProfile === "robot"
                        ? "bg-cyan-950 text-cyan-300 border border-cyan-800"
                        : voice.ageGroup === "child"
                        ? "bg-pink-950 text-pink-300 border border-pink-800"
                        : voice.gender === "female"
                        ? "bg-purple-950 text-purple-300 border border-purple-800"
                        : "bg-blue-950 text-blue-300 border border-blue-800"
                    }`}>
                      {voice.dspProfile === "robot" ? "🤖" : voice.ageGroup === "child" ? "🧒" : voice.ageGroup === "elderly" ? (voice.gender === "female" ? "👵" : "👴") : voice.gender === "female" ? "👩" : "👨"}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="font-bold text-white truncate max-w-[115px]">{voice.name}</span>
                        <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${
                          voice.gender === "female" ? "bg-purple-900/80 text-purple-200" : voice.gender === "male" ? "bg-blue-900/80 text-blue-200" : "bg-cyan-900/80 text-cyan-200"
                        }`}>
                          {voice.ageLabel || (voice.gender === "female" ? "Female" : "Male")}
                        </span>
                        {voice.geminiVoice && (
                          <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-zinc-800 text-teal-300">
                            {voice.geminiVoice}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-zinc-400 truncate mt-0.5">
                        {voice.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={previewingVoiceId === voice.id || isGeneratingTTS}
                    onClick={(e) => {
                      e.stopPropagation();
                      previewVoiceSample(voice);
                    }}
                    className="p-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-60 text-cyan-300 border border-zinc-700 rounded-lg text-[10px] font-mono flex items-center gap-1 transition-all shrink-0 cursor-pointer font-bold"
                    title="স্যাম্পল শুনুন"
                  >
                    {previewingVoiceId === voice.id ? (
                      <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                    )}
                    <span className="hidden sm:inline">{previewingVoiceId === voice.id ? "লোডিং..." : "স্যাম্পল"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 2: SCRIPT / TEXT INPUT */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-500 text-black font-extrabold text-xs flex items-center justify-center font-mono">২</span>
              <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <FileAudio className="w-4 h-4 text-teal-400" />
                টেক্সট বা বার্তা লিখুন (Script Input)
              </h2>
            </div>

            <div className="flex bg-black p-1 rounded-xl border border-zinc-800 text-xs font-mono">
              <button
                type="button"
                onClick={() => setLanguage("bn")}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  language === "bn" ? "bg-teal-500 text-black shadow" : "text-zinc-400 hover:text-white"
                }`}
              >
                বাংলা (Bengali)
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  language === "en" ? "bg-teal-500 text-black shadow" : "text-zinc-400 hover:text-white"
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Quick Bengali Presets */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-mono scrollbar-none">
            <span className="text-zinc-400 font-semibold shrink-0 flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" /> দ্রুত প্রম্পট:
            </span>
            <button
              type="button"
              onClick={() => {
                setLanguage("bn");
                setTextInput("শুভ সন্ধ্যা! আজকের প্রধান খবরের বুলেটিনে আপনাদের স্বাগত জানাচ্ছি। আর্টিফিশিয়াল ইন্টেলিজেন্স এখন বাংলা ভাষায় কথা বলছে।");
              }}
              className="px-2.5 py-1 bg-black hover:bg-zinc-800 text-zinc-300 border border-zinc-800 rounded-lg shrink-0 transition-all cursor-pointer hover:border-zinc-700"
            >
              📰 বাংলা খবর
            </button>
            <button
              type="button"
              onClick={() => {
                setLanguage("bn");
                setTextInput("এক অজানার সন্ধানে শুরু হলো জীবনের সবচেয়ে বড় যুদ্ধ! দেখুন সম্পূর্ণ নতুন এআই সিনেমা ট্রেইলার।");
              }}
              className="px-2.5 py-1 bg-black hover:bg-zinc-800 text-zinc-300 border border-zinc-800 rounded-lg shrink-0 transition-all cursor-pointer hover:border-zinc-700"
            >
              🎬 সিনেমা ট্রেইলার
            </button>
            <button
              type="button"
              onClick={() => {
                setLanguage("bn");
                setTextInput("মেঘের দেশে গিয়েছিলাম মেঘ কুড়াব বলে, মেঘের মেয়ে জড়িয়ে আমায় বৃষ্টি হয়ে ঝড়ে।");
              }}
              className="px-2.5 py-1 bg-black hover:bg-zinc-800 text-zinc-300 border border-zinc-800 rounded-lg shrink-0 transition-all cursor-pointer hover:border-zinc-700"
            >
              📜 কবিতা আবৃত্তি
            </button>
            <button
              type="button"
              onClick={() => {
                setLanguage("bn");
                setTextInput("গভীর শ্বাস নিন এবং নিজের মনকে শান্ত রাখুন। জীবনের প্রতিটি মুহূর্ত সুন্দর ও অর্থপূর্ণ।");
              }}
              className="px-2.5 py-1 bg-black hover:bg-zinc-800 text-zinc-300 border border-zinc-800 rounded-lg shrink-0 transition-all cursor-pointer hover:border-zinc-700"
            >
              🧘 মেডিটেশন
            </button>
          </div>

          <div className="relative">
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="এখানে আপনার টেক্সট টাইপ বা পেস্ট করুন..."
              rows={4}
              className="w-full bg-black border border-zinc-800 focus:border-teal-500 rounded-xl p-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-teal-500 leading-relaxed resize-none font-sans"
            />
            <div className="absolute right-3 bottom-3 text-[10px] text-zinc-500 font-mono">
              {textInput.length} অক্ষর
            </div>
          </div>
        </div>

        {/* STEP 3: BACKGROUND SOUND & MUSIC */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-500 text-black font-extrabold text-xs flex items-center justify-center font-mono">৩</span>
              <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <Music className="w-4 h-4 text-teal-400" />
                ব্যাকগ্রাউন্ড সাউন্ড ও আবহ মিউজিক (Ambient Background Score)
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-400">
              {bgMusicType === "none" ? "🔇 নো সাউন্ড" : "🎵 সাউন্ড অন"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setBgMusicType("none")}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                bgMusicType === "none" ? "bg-white text-black font-bold shadow" : "bg-black/60 border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              <VolumeX className="w-5 h-5" />
              <span className="text-[11px]">১. শুধু ভয়েস</span>
            </button>

            <button
              type="button"
              onClick={() => setBgMusicType("news")}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                bgMusicType === "news" ? "bg-teal-500 text-black font-bold shadow" : "bg-black/60 border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              <Radio className="w-5 h-5" />
              <span className="text-[11px]">২. নিউজ আবাহ</span>
            </button>

            <button
              type="button"
              onClick={() => setBgMusicType("lofi")}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                bgMusicType === "lofi" ? "bg-purple-500 text-white font-bold shadow" : "bg-black/60 border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              <Music className="w-5 h-5" />
              <span className="text-[11px]">৩. সফট পিয়ানো</span>
            </button>

            <button
              type="button"
              onClick={() => setBgMusicType("meditation")}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                bgMusicType === "meditation" ? "bg-indigo-500 text-white font-bold shadow" : "bg-black/60 border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              <Headphones className="w-5 h-5" />
              <span className="text-[11px]">৪. মেডিটেশন</span>
            </button>

            <button
              type="button"
              onClick={() => setBgMusicType("vlog")}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                bgMusicType === "vlog" ? "bg-amber-500 text-black font-bold shadow" : "bg-black/60 border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-[11px]">৫. ব্লগ বিট</span>
            </button>
          </div>

          {bgMusicType !== "none" && (
            <div className="bg-black/80 p-3 rounded-xl border border-zinc-800 flex items-center justify-between gap-4 text-xs font-mono">
              <span className="text-zinc-400 shrink-0">মিউজিক ভলিউম:</span>
              <input
                type="range"
                min="0.05"
                max="0.45"
                step="0.05"
                value={bgMusicVolume}
                onChange={(e) => setBgMusicVolume(parseFloat(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />
              <span className="text-white font-bold shrink-0">{Math.round(bgMusicVolume * 100)}%</span>
            </div>
          )}
        </div>

        {/* STEP 4: GENERATE ACTION & STUDIO PLAYER */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-500 text-black font-extrabold text-xs flex items-center justify-center font-mono">৪</span>
              <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-400" />
                ভয়েস ও অডিও তৈরি করুন (Generate & Play)
              </h2>
            </div>
          </div>

          <form onSubmit={handleGenerateTTS} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="submit"
                disabled={isGeneratingTTS}
                className="w-full bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 hover:brightness-110 text-black font-black py-4 px-5 rounded-xl shadow-lg shadow-teal-950/50 transition-all active:scale-98 flex items-center justify-center gap-2 text-sm cursor-pointer font-display"
              >
                {isGeneratingTTS ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin text-black" />
                    <span>ভয়েস তৈরি হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-black stroke-[2.5]" />
                    <span>🎙️ ভয়েস ও মিউজিক তৈরি করুন</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={isGeneratingTTS}
                onClick={() => handleGenerateTTS()}
                className="w-full bg-zinc-800 hover:bg-zinc-700 disabled:opacity-60 text-cyan-300 font-bold py-4 px-5 rounded-xl border border-zinc-700 transition-all active:scale-98 flex items-center justify-center gap-2 text-sm cursor-pointer font-display"
              >
                <Volume2 className="w-5 h-5 stroke-[2.5]" />
                <span>⚡ ইনস্ট্যান্ট টেস্ট প্লে (Fast Play)</span>
              </button>
            </div>
          </form>

          {/* AUDIO PLAYER & DOWNLOAD CONTROLS PANEL */}
          <div className="bg-black p-4 sm:p-5 rounded-xl border border-zinc-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`w-3 h-3 rounded-full ${isPlayingAudio ? "bg-emerald-400 animate-ping" : generatedAudioUrl ? "bg-amber-400" : "bg-zinc-600"}`} />
                <span className="text-xs font-mono text-zinc-300 font-semibold">
                  {isPlayingAudio ? "অডিও প্লে হচ্ছে..." : generatedAudioUrl ? "অডিও প্রস্তুত আছে" : "কোন অডিও তৈরি হয়নি"}
                </span>
                {lastVoiceBadge && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-teal-950/90 border border-teal-500/40 text-teal-300">
                    🎙️ {lastVoiceBadge}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleDownloadAudio}
                disabled={!generatedAudioUrl && !textInput.trim()}
                className={`px-4 py-2 font-mono text-xs rounded-xl flex items-center gap-2 transition-all font-bold w-full sm:w-auto justify-center ${
                  generatedAudioUrl || textInput.trim()
                    ? "bg-gradient-to-r from-emerald-400 to-teal-300 hover:brightness-110 text-slate-950 shadow-md cursor-pointer active:scale-95" 
                    : "bg-zinc-900 border border-zinc-800 text-zinc-600 cursor-not-allowed"
                }`}
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span>📥 MP3 ডাউনলোড করুন</span>
              </button>
            </div>

            {/* WAVEFORM VISUALIZER GRAPHIC */}
            <div className="h-14 bg-zinc-950 rounded-xl border border-zinc-800/80 p-3 flex items-center justify-center gap-1 overflow-hidden">
              {Array.from({ length: 48 }).map((_, idx) => {
                const heightPercent = isPlayingAudio 
                  ? Math.floor(Math.sin(idx * 0.4 + Date.now() * 0.005) * 40 + 50)
                  : (idx % 3 === 0 ? 30 : idx % 2 === 0 ? 55 : 20);
                return (
                  <div
                    key={idx}
                    className={`w-1 rounded-full transition-all duration-150 ${
                      isPlayingAudio ? "bg-teal-400" : "bg-zinc-800"
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                );
              })}
            </div>

            {/* PLAYER CONTROLS */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="p-3 bg-teal-400 hover:bg-teal-300 text-black rounded-xl font-bold shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  {isPlayingAudio ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 stroke-[2.5] fill-black" />}
                </button>

                <div className="text-xs font-mono text-zinc-400">
                  <span>{formatTime(audioCurrentTime)}</span> / <span>{formatTime(audioDuration)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <select
                  value={playbackSpeed}
                  onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                  className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1 text-zinc-300 outline-none"
                >
                  <option value={0.75}>0.75x</option>
                  <option value={1.0}>1.0x Normal</option>
                  <option value={1.25}>1.25x</option>
                  <option value={1.5}>1.5x</option>
                </select>

                <button
                  type="button"
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg transition-all"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-white" />}
                </button>
              </div>
            </div>

            {/* Native HTML5 Audio Bar (guarantees reliable mobile playback & scrubbing) */}
            <audio
              ref={audioPlayerRef}
              src={generatedAudioUrl || undefined}
              controls
              preload="auto"
              className={`w-full h-10 ${generatedAudioUrl ? "block" : "hidden"}`}
            />
          </div>
        </div>

      </div>



      {/* CLONE VOICE MODAL */}
      {isCloneModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl font-sans space-y-5 animate-scale-in">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Mic className="w-5 h-5 text-white" />
                <h3 className="text-base font-bold text-white font-display">
                  Clone Your Voice Sample
                </h3>
              </div>
              <button
                onClick={() => setIsCloneModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1 text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleVoiceCloneSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-zinc-300 mb-1.5">
                  Voice Profile Name *
                </label>
                <input
                  type="text"
                  value={newVoiceName}
                  onChange={(e) => setNewVoiceName(e.target.value)}
                  placeholder="e.g. Samiul (My Custom Cloned Voice)"
                  required
                  className="w-full bg-black border border-zinc-800 focus:border-zinc-500 rounded-xl p-3 text-xs text-white placeholder:text-zinc-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-zinc-300 mb-1.5">
                  Description
                </label>
                <input
                  type="text"
                  value={newVoiceDescription}
                  onChange={(e) => setNewVoiceDescription(e.target.value)}
                  placeholder="e.g. Clean studio recording sample"
                  className="w-full bg-black border border-zinc-800 focus:border-zinc-500 rounded-xl p-3 text-xs text-white placeholder:text-zinc-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-zinc-300 mb-1.5">
                  Voice Gender & Tone Profile *
                </label>
                <select
                  value={newVoiceTimbre}
                  onChange={(e) => setNewVoiceTimbre(e.target.value as any)}
                  className="w-full bg-black border border-zinc-800 focus:border-zinc-500 rounded-xl p-3 text-xs text-white outline-none"
                >
                  <option value="female_clear">👩 মেয়েদের স্পষ্ট কণ্ঠ (Female - Clear)</option>
                  <option value="female_soft">👩 মেয়েদের কোমল কণ্ঠ (Female - Warm/Soft)</option>
                  <option value="male_deep">👨 ছেলেদের গভীর কণ্ঠ (Male - Deep)</option>
                  <option value="male_young">👦 ছেলেদের তরুণ কণ্ঠ (Male - Youthful)</option>
                  <option value="child">🧒 শিশু / কার্টুন কণ্ঠ (Child / Cartoon)</option>
                </select>
              </div>

              {/* AUDIO SAMPLE SELECTION: UPLOAD FILE OR RECORD MIC */}
              <div className="space-y-3">
                <label className="block text-xs font-mono font-semibold text-zinc-300">
                  Voice Audio Sample (Upload file or Record Microphone) *
                </label>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  {/* Option A: Upload Audio File */}
                  <label className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                    audioFile ? "bg-zinc-900 border-white text-white font-bold" : "bg-black border-zinc-800 hover:border-zinc-700 text-zinc-400"
                  }`}>
                    <Upload className="w-5 h-5 text-white" />
                    <span className="text-center text-[11px]">
                      {audioFile ? audioFile.name : "Upload .mp3 / .wav"}
                    </span>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          setAudioFile(e.target.files[0]);
                          setRecordedBlob(null);
                        }
                      }}
                      className="hidden"
                    />
                  </label>

                  {/* Option B: Record Live Microphone */}
                  <div className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                    recordedBlob ? "bg-zinc-900 border-white text-white font-bold" : "bg-black border-zinc-800 text-zinc-400"
                  }`}>
                    <button
                      type="button"
                      onClick={isRecording ? stopMicRecording : startMicRecording}
                      className={`p-2.5 rounded-full transition-all ${
                        isRecording ? "bg-rose-500 animate-pulse text-white" : "bg-zinc-800 text-white hover:bg-zinc-700"
                      }`}
                    >
                      {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                    </button>
                    <span className="text-[11px] text-center">
                      {isRecording ? `Recording (${recordingTime}s)...` : recordedBlob ? "Sample Recorded!" : "Record Voice"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCloneModalOpen(false)}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-xl text-xs font-mono"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isUploadingVoice}
                  className="px-5 py-2 bg-white hover:bg-zinc-200 text-black font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer font-display"
                >
                  {isUploadingVoice ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Cloning Voice...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 stroke-[2.5]" />
                      Clone Voice Now
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
