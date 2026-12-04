import React, { useState, useRef } from "react";
import {
  Home,
  LayoutGrid,
  Plus,
  PlusCircle,
  Film,
  Music,
  Image as ImageIcon,
  Play,
  ArrowLeft,
  Volume2,
  RefreshCw,
  Video,
  MessageSquare,
  Smartphone,
  ShieldCheck,
  Gift,
  X,
  Subtitles,
  Languages,
  ChevronRight,
  Search
} from "lucide-react";
import { Project } from "../types";
import VoiceCloningStudio, { DEFAULT_PREMADE_VOICES, ClonedVoice } from "./VoiceCloningStudio";
import {
  VoiceIsolatorTool,
  VoiceChangerTool,
  MusicGenerationTool,
  ImageGenerationTool,
  AddCaptionsTool,
  DubVideoTool
} from "./StudioToolsViews";

import bannerV4Motion from "../assets/images/banner_v4_motion_1795851229326.jpg";
import thumbVideoEditor from "../assets/images/thumb_video_editor_1795851230686.jpg";
import thumbImageCollage from "../assets/images/thumb_image_collage_1795851230808.jpg";
import thumbVideoMusic from "../assets/images/thumb_video_music_1795851232690.jpg";

export type HubTab = "home" | "creator" | "explore" | "apps" | "new";
export type ActiveTool =
  | null
  | "tts"
  | "voice-cloning"
  | "voice-isolator"
  | "voice-changer"
  | "music"
  | "image"
  | "captions"
  | "dub";

interface StudioHubShellProps {
  projects: Project[];
  currentProject: Project;
  onOpenVideoEditor: (project?: Project, initialTab?: "chatbot" | "generator") => void;
  onOpenExternalApp: (mode: "gemini" | "flutter" | "admin") => void;
}

// Custom crisp icons matching the exact reference visual language
function StarburstIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" className={className}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </svg>
  );
}

function TextToSpeechIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 6h9M8.5 6v11" />
      <path d="M13 11v5M16 9v9M19 12v3" />
    </svg>
  );
}

function VoiceIsolatorIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 8V6a2 2 0 0 1 2-2h2M20 8V6a2 2 0 0 0-2-2h-2M4 16v2a2 2 0 0 0 2 2h2M20 16v2a2 2 0 0 1-2 2h-2" />
      <path d="M9 10.5v3M12 8.5v7M15 10.5v3" />
    </svg>
  );
}

function VoiceCloningIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="8.5" strokeDasharray="2.5 3.5" />
      <path d="M13 7l-4 5.5h3.5L11 17l4-5.5h-3.5L13 7z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function VoiceChangerIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M4.5 18.5a4.5 4.5 0 0 1 9 0" />
      <path d="M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7.5a6.5 6.5 0 0 1 0 9" />
    </svg>
  );
}

function AppsTargetIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="6.5" strokeDasharray="4 3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    </svg>
  );
}

export default function StudioHubShell({
  projects,
  currentProject,
  onOpenVideoEditor,
  onOpenExternalApp
}: StudioHubShellProps) {
  const [activeTab, setActiveTab] = useState<HubTab>("home");
  const [activeTool, setActiveTool] = useState<ActiveTool>(null);
  const [selectedExploreVoiceId, setSelectedExploreVoiceId] = useState<string | undefined>(undefined);
  const [bannerSlide, setBannerSlide] = useState<number>(0);
  const [showGiftCard, setShowGiftCard] = useState<boolean>(false);
  const [credits] = useState<number>(10000);

  // Explore screen filter & quick sample preview state
  const [exploreGender, setExploreGender] = useState<"all" | "female" | "male">("all");
  const [exploreAge, setExploreAge] = useState<"all" | "child" | "youth" | "adult" | "elderly">("all");
  const [exploreSearch, setExploreSearch] = useState("");
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [exploreAudioUrl, setExploreAudioUrl] = useState<string | null>(null);
  const [explorePlayingVoice, setExplorePlayingVoice] = useState<string | null>(null);
  const [exploreStatus, setExploreStatus] = useState<string | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  const openTool = (tool: ActiveTool, voiceId?: string) => {
    setSelectedExploreVoiceId(voiceId);
    setActiveTool(tool);
  };

  const handleTabChange = (tab: HubTab) => {
    setActiveTool(null);
    setActiveTab(tab);
  };

  const playExploreSample = async (voice: ClonedVoice) => {
    // Synchronously unlock mobile audio element inside tap gesture before async fetch
    const audioEl = previewAudioRef.current;
    if (audioEl) {
      try {
        audioEl.muted = true;
        audioEl.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
        const unlockP = audioEl.play();
        if (unlockP && typeof unlockP.then === "function") {
          unlockP.then(() => {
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

    const shortName = voice.name.replace(/^\d+\.\s*/, "").split("-")[0].trim();
    setPreviewingId(voice.id);
    setExplorePlayingVoice(shortName);
    setExploreStatus(`"${shortName}" কণ্ঠ তৈরি হচ্ছে...`);

    try {
      const res = await fetch("/api/generate-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voiceId: voice.id,
          geminiVoice: voice.geminiVoice,
          voiceName: voice.name,
          gender: voice.gender,
          description: voice.description,
          promptStyle: voice.promptStyle,
          text: `নমস্কার! আমি ${shortName}। এটি আমার নিজস্ব কণ্ঠস্বরের প্রিভিউ।`,
          language: "bn"
        })
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      const url = data.audioUrl || (data.base64Audio ? `data:${data.mimeType || "audio/wav"};base64,${data.base64Audio}` : null);
      if (!url) throw new Error("No audio data returned");

      setExploreAudioUrl(url);
      setExploreStatus(`🔊 প্লে হচ্ছে: ${shortName}`);

      if (previewAudioRef.current) {
        previewAudioRef.current.muted = false;
        previewAudioRef.current.src = url;
        previewAudioRef.current.currentTime = 0;
        previewAudioRef.current.play().catch(() => {
          setExploreStatus(`✅ "${shortName}" প্রস্তুত! শুনতে নিচের প্লেয়ারে ▶ Play ট্যাপ করুন।`);
        });
      }
    } catch {
      setExploreStatus("অডিও লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setPreviewingId(null);
    }
  };

  const homeShortcuts = [
    {
      id: "tts",
      label: "Text To\nSpeech",
      bg: "#F7B245",
      icon: <TextToSpeechIcon className="w-6 h-6 text-white" />,
      onClick: () => openTool("tts")
    },
    {
      id: "video-editor",
      label: "Video\nEditor",
      bg: "#1098F7",
      icon: <Film className="w-6 h-6 text-white" />,
      onClick: () => onOpenVideoEditor(currentProject)
    },
    {
      id: "voice-isolator",
      label: "Voice\nIsolator",
      bg: "#A964A9",
      icon: <VoiceIsolatorIcon className="w-6 h-6 text-white" />,
      onClick: () => openTool("voice-isolator")
    },
    {
      id: "voice-cloning",
      label: "Voice\nCloning",
      bg: "#5D6B15",
      icon: <VoiceCloningIcon className="w-6 h-6 text-white" />,
      onClick: () => openTool("voice-cloning")
    },
    {
      id: "voice-changer",
      label: "Voice\nChanger",
      bg: "#82B694",
      icon: <VoiceChangerIcon className="w-6 h-6 text-white" />,
      onClick: () => openTool("voice-changer")
    },
    {
      id: "music-gen",
      label: "Music\nGeneration",
      bg: "#F46A56",
      icon: <Music className="w-6 h-6 text-white" />,
      onClick: () => openTool("music")
    },
    {
      id: "video-gen",
      label: "Video\nGeneration",
      bg: "#007685",
      icon: <Video className="w-6 h-6 text-white" />,
      onClick: () => onOpenVideoEditor(currentProject, "generator")
    },
    {
      id: "image-gen",
      label: "Image\nGeneration",
      bg: "#89BFC9",
      icon: <ImageIcon className="w-6 h-6 text-white" />,
      onClick: () => openTool("image")
    }
  ];

  const startFromScratchItems = [
    {
      id: "tts",
      label: "Text To Speech",
      icon: <TextToSpeechIcon className="w-5 h-5 text-white" />,
      isNew: false,
      onClick: () => openTool("tts"),
      art: (
        <div className="relative w-32 sm:w-40 h-full overflow-hidden rounded-r-[24px] bg-[#222226] flex items-center justify-center">
          <svg viewBox="0 0 140 72" className="w-full h-full">
            <rect x="44" y="14" width="42" height="10" rx="5" fill="#3a3a42" transform="rotate(-10 44 14)" />
            <rect x="52" y="32" width="54" height="10" rx="5" fill="#32323a" transform="rotate(-10 52 32)" />
            <rect x="64" y="49" width="46" height="10" rx="5" fill="#2c2c34" transform="rotate(-10 64 49)" />
            <circle cx="32" cy="24" r="6" fill="#d977d4" />
            <circle cx="98" cy="40" r="6" fill="#38bdf8" />
            <circle cx="48" cy="58" r="5" fill="#f59e0b" />
          </svg>
        </div>
      )
    },
    {
      id: "video-editor",
      label: "Video Editor",
      icon: <Film className="w-5 h-5 text-white" />,
      isNew: false,
      onClick: () => onOpenVideoEditor(currentProject),
      art: (
        <div className="relative w-32 sm:w-40 h-full overflow-hidden rounded-r-[24px] bg-[#222226]">
          <img
            src={thumbVideoEditor}
            alt="Video Editor preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover -rotate-6 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B1B1E] via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-lg">
              <Play className="w-4 h-4 text-black fill-black ml-0.5" />
            </div>
          </div>
        </div>
      )
    },
    {
      id: "captions",
      label: "Add Captions to Video",
      icon: <Subtitles className="w-5 h-5 text-white" />,
      isNew: true,
      onClick: () => openTool("captions"),
      art: (
        <div className="relative w-32 sm:w-40 h-full overflow-hidden rounded-r-[24px] bg-[#222226]">
          <img
            src={thumbImageCollage}
            alt="Add Captions preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover -rotate-6 scale-115"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B1B1E] via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-lg">
              <Play className="w-4 h-4 text-black fill-black ml-0.5" />
            </div>
          </div>
        </div>
      )
    },
    {
      id: "dub",
      label: "Dub Video",
      icon: <Languages className="w-5 h-5 text-white" />,
      isNew: true,
      onClick: () => openTool("dub"),
      art: (
        <div className="relative w-32 sm:w-40 h-full overflow-hidden rounded-r-[24px] bg-[#222226] flex items-center justify-center">
          <svg viewBox="0 0 120 72" className="w-24 h-14">
            <circle cx="60" cy="18" r="6" fill="#f97316" />
            <circle cx="76" cy="27" r="6" fill="#ec4899" />
            <circle cx="76" cy="45" r="6" fill="#a855f7" />
            <circle cx="60" cy="54" r="6" fill="#38bdf8" />
            <circle cx="44" cy="45" r="6" fill="#34d399" />
            <circle cx="44" cy="27" r="6" fill="#facc15" />
          </svg>
        </div>
      )
    },
    {
      id: "image",
      label: "Image",
      icon: <ImageIcon className="w-5 h-5 text-white" />,
      isNew: false,
      onClick: () => openTool("image"),
      art: (
        <div className="relative w-32 sm:w-40 h-full overflow-hidden rounded-r-[24px] bg-[#222226]">
          <img
            src={thumbImageCollage}
            alt="Image generation preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover -rotate-6 scale-115"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B1B1E] via-transparent to-transparent" />
        </div>
      )
    },
    {
      id: "video",
      label: "Video",
      icon: <Video className="w-5 h-5 text-white" />,
      isNew: false,
      onClick: () => onOpenVideoEditor(currentProject, "generator"),
      art: (
        <div className="relative w-32 sm:w-40 h-full overflow-hidden rounded-r-[24px] bg-[#222226]">
          <img
            src={thumbVideoMusic}
            alt="Video generation preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover -rotate-6 scale-115"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B1B1E] via-transparent to-transparent" />
        </div>
      )
    },
    {
      id: "music",
      label: "Music",
      icon: <Music className="w-5 h-5 text-white" />,
      isNew: false,
      onClick: () => openTool("music"),
      art: (
        <div className="relative w-32 sm:w-40 h-full overflow-hidden rounded-r-[24px] bg-[#222226]">
          <img
            src={thumbVideoMusic}
            alt="Music generation preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rotate-6 scale-120 brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B1B1E] via-transparent to-transparent" />
        </div>
      )
    },
    {
      id: "voice-isolator",
      label: "Voice Isolator",
      icon: <VoiceIsolatorIcon className="w-5 h-5 text-white" />,
      isNew: false,
      onClick: () => openTool("voice-isolator"),
      art: (
        <div className="relative w-32 sm:w-40 h-full overflow-hidden rounded-r-[24px] bg-[#222226] flex items-center justify-center">
          <svg viewBox="0 0 120 72" className="w-20 h-14">
            <defs>
              <linearGradient id="isoGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="36" r="22" fill="none" stroke="#52525b" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="60" cy="36" r="13" fill="url(#isoGrad)" />
          </svg>
        </div>
      )
    },
    {
      id: "voice-changer",
      label: "Voice Changer",
      icon: <VoiceChangerIcon className="w-5 h-5 text-white" />,
      isNew: false,
      onClick: () => openTool("voice-changer"),
      art: (
        <div className="relative w-32 sm:w-40 h-full overflow-hidden rounded-r-[24px] bg-[#222226] flex items-center justify-center">
          <svg viewBox="0 0 120 72" className="w-20 h-14">
            <defs>
              <linearGradient id="chgL" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#86efac" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>
              <linearGradient id="chgR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <path d="M55 21 A15 15 0 0 0 55 51 Z" fill="url(#chgL)" />
            <path d="M65 21 A15 15 0 0 1 65 51 Z" fill="url(#chgR)" />
            <line x1="60" y1="14" x2="60" y2="58" stroke="#71717a" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        </div>
      )
    }
  ];

  const filteredExploreVoices = DEFAULT_PREMADE_VOICES.filter(v => {
    if (exploreGender !== "all" && v.gender !== exploreGender) return false;
    if (exploreAge !== "all") {
      if (exploreAge === "adult" && v.ageGroup !== "adult" && v.ageGroup !== "mature") return false;
      if (exploreAge !== "adult" && v.ageGroup !== exploreAge) return false;
    }
    if (exploreSearch.trim()) {
      const q = exploreSearch.toLowerCase();
      return (
        v.name.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        (v.geminiVoice || "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  const renderTopBar = (title: string) => (
    <header className="sticky top-0 z-30 bg-[#0D0D0F]/92 backdrop-blur-xl px-4 sm:px-6 pt-4 pb-3">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
        <h1 className="text-[28px] sm:text-3xl font-bold font-display tracking-tight text-white leading-none">
          {title}
        </h1>

        <button
          type="button"
          onClick={() => setShowGiftCard(prev => !prev)}
          className="min-h-[44px] pl-3.5 pr-1.5 py-1 rounded-full bg-[#1C1C1F] border border-white/[0.1] hover:border-white/25 transition-colors flex items-center gap-2.5 cursor-pointer shrink-0"
          title="View Free Credits"
        >
          <StarburstIcon className="w-4 h-4 text-white" />
          <span className="text-xs sm:text-sm font-medium text-white whitespace-nowrap">Try Starter</span>
          <span className="w-8 h-8 rounded-full bg-[#64748B] border-2 border-[#27272A] text-white text-sm font-semibold flex items-center justify-center">
            S
          </span>
        </button>
      </div>
    </header>
  );

  const renderSubToolHeader = (title: string) => (
    <header className="sticky top-0 z-30 bg-[#0D0D0F]/92 backdrop-blur-xl border-b border-white/[0.06] px-4 sm:px-6 h-14 flex items-center justify-between">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setActiveTool(null)}
          className="min-h-[44px] px-2.5 -ml-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors flex items-center gap-2 text-sm font-medium cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <span className="text-sm font-semibold font-display text-white truncate">{title}</span>
        <div className="w-16" />
      </div>
    </header>
  );

  const toolTitleMap: Record<Exclude<ActiveTool, null>, string> = {
    tts: "Text To Speech",
    "voice-cloning": "Voice Cloning",
    "voice-isolator": "Voice Isolator",
    "voice-changer": "Voice Changer",
    music: "Music Generation",
    image: "Image Generation",
    captions: "Add Captions to Video",
    dub: "Dub Video"
  };

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#F5F5F7] flex flex-col font-sans selection:bg-white selection:text-black">
      {/* Credits Gift Card Popover (Triggered by clicking "Try Starter" pill) */}
      {showGiftCard && (
        <div className="fixed inset-x-0 top-16 z-50 px-4 pointer-events-none">
          <div className="max-w-md mx-auto bg-white text-[#111113] rounded-[24px] p-5 shadow-2xl pointer-events-auto border border-black/10">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-[#111113]" />
                  <h3 className="text-base font-bold font-display">Our gift to you</h3>
                </div>
                <p className="text-sm text-zinc-700 leading-snug">
                  Your first <span className="font-semibold tabular-nums">{credits.toLocaleString()}</span> free credits are ready to use across Voice, Music, Image, and Video studios.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGiftCard(false)}
                className="min-w-[36px] min-h-[36px] rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-500 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT VIEWPORT */}
      <main className="flex-1 pb-24">
        {activeTool ? (
          <div>
            {renderSubToolHeader(toolTitleMap[activeTool])}
            {activeTool === "tts" && (
              <VoiceCloningStudio initialSelectedVoiceId={selectedExploreVoiceId} />
            )}
            {activeTool === "voice-cloning" && (
              <VoiceCloningStudio initialOpenCloneModal={true} />
            )}
            {activeTool === "voice-isolator" && <VoiceIsolatorTool />}
            {activeTool === "voice-changer" && <VoiceChangerTool />}
            {activeTool === "music" && <MusicGenerationTool />}
            {activeTool === "image" && <ImageGenerationTool />}
            {activeTool === "captions" && <AddCaptionsTool project={currentProject} />}
            {activeTool === "dub" && <DubVideoTool />}
          </div>
        ) : activeTab === "home" ? (
          <div>
            {renderTopBar("Home")}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-3 pb-8 space-y-7">
              {/* 8 COLORFUL CIRCULAR TOOL SHORTCUTS (Exact 4x2 mobile / 8-across desktop grid) */}
              <section aria-label="Studio tools">
                <div className="grid grid-cols-4 lg:grid-cols-8 gap-x-3 gap-y-5 sm:gap-x-5">
                  {homeShortcuts.map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onClick}
                      className="group flex flex-col items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-2xl py-1 cursor-pointer"
                    >
                      <div
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-md transition-transform duration-150 group-hover:scale-105 group-active:scale-95"
                        style={{ backgroundColor: item.bg }}
                      >
                        {item.icon}
                      </div>
                      <span className="text-[12px] sm:text-[13px] font-medium text-[#E5E5EA] text-center leading-tight whitespace-pre-line">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* FEATURED V4 VOICE MODEL BANNER CARD */}
              <section aria-label="Featured model" className="space-y-3">
                <button
                  type="button"
                  onClick={() => (bannerSlide === 0 ? openTool("tts") : onOpenVideoEditor(currentProject, "generator"))}
                  className="w-full text-left rounded-[22px] bg-[#1B1B1E] border border-white/[0.06] hover:border-white/15 overflow-hidden grid grid-cols-12 min-h-[144px] sm:min-h-[168px] transition-colors cursor-pointer group"
                >
                  <div className="col-span-5 sm:col-span-4 relative overflow-hidden bg-[#242428]">
                    <img
                      src={bannerSlide === 0 ? bannerV4Motion : thumbVideoMusic}
                      alt={bannerSlide === 0 ? "Voice v4 motion art" : "Cinema Video Studio"}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <span className="px-5 py-1.5 rounded-full border-[3px] border-white text-white font-display font-bold text-2xl sm:text-3xl tracking-tight shadow-lg">
                        {bannerSlide === 0 ? "V4" : "HD"}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-7 sm:col-span-8 p-4 sm:p-6 flex flex-col justify-center gap-1.5">
                    <span className="text-xs sm:text-sm text-[#8E8E93] font-medium">
                      {bannerSlide === 0 ? "Introducing Studio Voice v4" : "Introducing Cinema Video Engine"}
                    </span>
                    <h2 className="text-[17px] sm:text-xl font-semibold font-display text-white leading-snug text-balance">
                      {bannerSlide === 0
                        ? "Our fastest and most emotive multi-voice model."
                        : "Turn any Bengali or English prompt into narrated video scenes."}
                    </h2>
                  </div>
                </button>

                {/* Carousel indicator */}
                <div className="flex items-center justify-center gap-2">
                  {[0, 1].map(idx => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setBannerSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        bannerSlide === idx ? "w-5 bg-white" : "w-1.5 bg-zinc-700 hover:bg-zinc-500"
                      }`}
                    />
                  ))}
                </div>
              </section>

              {/* CREATE VIDEO SECTION */}
              <section aria-label="Create video" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg sm:text-xl font-semibold font-display text-white">
                    Create video
                  </h2>
                  <button
                    type="button"
                    onClick={() => onOpenVideoEditor(currentProject)}
                    className="text-xs font-medium text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <span>Open Editor</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex gap-3.5 overflow-x-auto pb-2 scrollbar-none sm:grid sm:grid-cols-3 lg:grid-cols-5">
                  {/* Signature "+ Create new" Portrait Card */}
                  <button
                    type="button"
                    onClick={() => onOpenVideoEditor(currentProject, "generator")}
                    className="shrink-0 w-[132px] sm:w-auto aspect-[3/4] rounded-[20px] bg-[#141416] border border-white/[0.08] hover:border-white/25 hover:bg-[#1B1B1E] transition-colors flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <Plus className="w-6 h-6 stroke-[1.75]" />
                    <span className="text-sm font-medium">Create new</span>
                  </button>

                  {/* Saved Video Projects */}
                  {projects.slice(0, 4).map((proj, idx) => {
                    const thumb = proj.scenes?.[0]?.imageUrl || (idx % 2 === 0 ? thumbVideoEditor : thumbVideoMusic);
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onOpenVideoEditor(proj)}
                        className="shrink-0 w-[132px] sm:w-auto aspect-[3/4] rounded-[20px] bg-[#1A1A1D] border border-white/[0.07] hover:border-white/25 overflow-hidden relative group text-left cursor-pointer"
                      >
                        <img
                          src={thumb}
                          alt={proj.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                        <div className="absolute bottom-3 inset-x-3 space-y-0.5">
                          <div className="text-xs font-semibold text-white line-clamp-2 leading-snug">
                            {proj.title}
                          </div>
                          <div className="text-[11px] text-zinc-300 font-mono tabular-nums">
                            {proj.scenes.length} scenes
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        ) : activeTab === "creator" ? (
          <div>
            {renderTopBar("Creator")}
            <VoiceCloningStudio initialSelectedVoiceId={selectedExploreVoiceId} />
          </div>
        ) : activeTab === "explore" ? (
          <div>
            {renderTopBar("Explore")}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-8 space-y-5">
              {/* Search & Clean Interactive Filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={exploreSearch}
                    onChange={(e) => setExploreSearch(e.target.value)}
                    placeholder="Search 40 distinct voices (e.g. Child, Grandfather, News, Robot)..."
                    className="w-full min-h-[44px] rounded-xl bg-[#1A1A1D] border border-white/[0.08] pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white/25"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#1A1A1D] rounded-xl border border-white/[0.06] shrink-0">
                  {(["all", "female", "male"] as const).map(g => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setExploreGender(g)}
                      className={`min-h-[36px] px-3 rounded-lg text-xs font-medium capitalize cursor-pointer transition-colors ${
                        exploreGender === g ? "bg-white text-black font-semibold" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {g === "all" ? "All" : g === "female" ? "Female" : "Male"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {[
                  { id: "all", label: "All Ages" },
                  { id: "child", label: "Child" },
                  { id: "youth", label: "Youth" },
                  { id: "adult", label: "Adult" },
                  { id: "elderly", label: "Senior" }
                ].map(a => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setExploreAge(a.id as any)}
                    className={`min-h-[36px] px-3.5 rounded-xl text-xs font-medium shrink-0 cursor-pointer transition-colors ${
                      exploreAge === a.id
                        ? "bg-white text-black font-semibold"
                        : "bg-[#1A1A1D] text-zinc-400 hover:text-white border border-white/[0.06]"
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>

              {/* Voice Library Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredExploreVoices.map(voice => (
                  <div
                    key={voice.id}
                    className="rounded-2xl bg-[#1A1A1D] border border-white/[0.06] p-4 flex flex-col justify-between gap-3 hover:border-white/15 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-semibold text-white truncate">
                        {voice.name.replace(/^\d+\.\s*/, "")}
                      </h3>
                      <div className="text-xs text-zinc-400 flex items-center gap-1.5 flex-wrap">
                        <span className="capitalize">{voice.gender || "neutral"}</span>
                        <span aria-hidden="true">·</span>
                        <span>{voice.ageLabel || "Adult"}</span>
                        {voice.geminiVoice && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-zinc-300">{voice.geminiVoice}</span>
                          </>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                        {voice.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        disabled={previewingId === voice.id}
                        onClick={() => playExploreSample(voice)}
                        className="flex-1 min-h-[40px] rounded-xl bg-[#27272B] hover:bg-[#323238] text-white text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        {previewingId === voice.id ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                        <span>{previewingId === voice.id ? "Playing..." : "Preview"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openTool("tts", voice.id)}
                        className="flex-1 min-h-[40px] rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-semibold flex items-center justify-center cursor-pointer"
                      >
                        Use Voice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : activeTab === "apps" ? (
          <div>
            {renderTopBar("Apps")}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {[
                  {
                    title: "Movie & News Video Studio",
                    desc: "Multi-scene storyboard editor, camera effects, subtitles, and movie export.",
                    color: "#1098F7",
                    icon: <Film className="w-5 h-5 text-white" />,
                    onClick: () => onOpenVideoEditor(currentProject)
                  },
                  {
                    title: "Text To Speech & Cloning",
                    desc: "40 distinct Bengali & English voices with custom audio cloning and background music.",
                    color: "#F7B245",
                    icon: <TextToSpeechIcon className="w-5 h-5 text-white" />,
                    onClick: () => openTool("tts")
                  },
                  {
                    title: "AI Script & Chat Director",
                    desc: "Interactive Bengali & English AI assistant for scripts, hooks, and content planning.",
                    color: "#007685",
                    icon: <MessageSquare className="w-5 h-5 text-white" />,
                    onClick: () => onOpenExternalApp("gemini")
                  },
                  {
                    title: "Voice Isolator",
                    desc: "Remove background noise and isolate clean studio vocals from any recording.",
                    color: "#A964A9",
                    icon: <VoiceIsolatorIcon className="w-5 h-5 text-white" />,
                    onClick: () => openTool("voice-isolator")
                  },
                  {
                    title: "Voice Changer",
                    desc: "Transform your recorded voice into child, deep bass, elder, anime, or robot.",
                    color: "#82B694",
                    icon: <VoiceChangerIcon className="w-5 h-5 text-white" />,
                    onClick: () => openTool("voice-changer")
                  },
                  {
                    title: "Music Generation",
                    desc: "Create royalty-free cinematic, lo-fi, news, and vlog background tracks.",
                    color: "#F46A56",
                    icon: <Music className="w-5 h-5 text-white" />,
                    onClick: () => openTool("music")
                  },
                  {
                    title: "Flutter Mobile Studio",
                    desc: "Mobile app builder & Flutter UI preview workspace.",
                    color: "#3B82F6",
                    icon: <Smartphone className="w-5 h-5 text-white" />,
                    onClick: () => onOpenExternalApp("flutter")
                  },
                  {
                    title: "Admin Control Portal",
                    desc: "Manage studio settings, presets, and workspace administration.",
                    color: "#52525B",
                    icon: <ShieldCheck className="w-5 h-5 text-white" />,
                    onClick: () => onOpenExternalApp("admin")
                  }
                ].map(app => (
                  <button
                    key={app.title}
                    type="button"
                    onClick={app.onClick}
                    className="rounded-2xl bg-[#1A1A1D] border border-white/[0.06] hover:border-white/20 p-5 text-left flex items-start gap-4 transition-colors cursor-pointer group"
                  >
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                      style={{ backgroundColor: app.color }}
                    >
                      {app.icon}
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h3 className="text-sm font-semibold font-display text-white">{app.title}</h3>
                      <p className="text-xs text-zinc-400 leading-relaxed">{app.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* NEW TAB — Exact "Start from scratch" Screen from Screenshot 3 */
          <div>
            {renderTopBar("New")}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-8 space-y-4">
              <p className="text-sm font-medium text-[#8E8E93]">Start from scratch</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                {startFromScratchItems.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    className="relative w-full h-[76px] rounded-[24px] bg-[#1B1B1E] border border-white/[0.05] hover:border-white/15 hover:bg-[#212125] transition-colors flex items-center justify-between pl-5 pr-0 overflow-visible cursor-pointer group text-left"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 pr-3">
                      <span className="shrink-0 opacity-95">{item.icon}</span>
                      <span className="text-[16px] font-medium text-[#F5F5F7] truncate">
                        {item.label}
                      </span>
                    </div>

                    <div className="h-full shrink-0 overflow-hidden rounded-r-[24px]">
                      {item.art}
                    </div>

                    {item.isNew && (
                      <span className="absolute -top-2 right-2 px-2.5 py-0.5 rounded-full bg-[#F27449] text-white text-[10px] font-bold tracking-wide shadow">
                        NEW
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* STICKY EXPLORE AUDIO PREVIEW BAR (Visible whenever a sample is loading or ready) */}
      <div
        className={`fixed bottom-[72px] inset-x-0 z-30 px-3 transition-all ${
          exploreAudioUrl || exploreStatus ? "block" : "hidden"
        }`}
      >
        <div className="max-w-xl mx-auto rounded-2xl bg-[#1C1C20]/95 backdrop-blur-xl border border-white/15 p-3 shadow-2xl space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-medium text-white truncate">
              {exploreStatus || (explorePlayingVoice ? `🎙️ ${explorePlayingVoice}` : "Voice Preview")}
            </div>
            <button
              type="button"
              onClick={() => {
                if (previewAudioRef.current) previewAudioRef.current.pause();
                setExploreAudioUrl(null);
                setExploreStatus(null);
                setExplorePlayingVoice(null);
              }}
              className="p-1 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
              aria-label="Close player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <audio
            ref={previewAudioRef}
            src={exploreAudioUrl || undefined}
            controls
            className={`w-full h-9 ${exploreAudioUrl ? "block" : "hidden"}`}
          />
        </div>
      </div>

      {/* FIXED 5-TAB BOTTOM NAVIGATION BAR (Exact match to Screenshots 1-3, compact height <= 68px) */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-0 inset-x-0 z-40 bg-[#141416]/95 backdrop-blur-xl border-t border-white/[0.07]"
      >
        <div className="max-w-xl mx-auto grid grid-cols-5 items-center h-[68px] px-2">
          {[
            { id: "home" as HubTab, label: "Home", icon: <Home className="w-5 h-5" /> },
            { id: "creator" as HubTab, label: "Creator", icon: <StarburstIcon className="w-5 h-5" /> },
            { id: "explore" as HubTab, label: "Explore", icon: <LayoutGrid className="w-5 h-5" /> },
            { id: "apps" as HubTab, label: "Apps", icon: <AppsTargetIcon className="w-5 h-5" /> },
            { id: "new" as HubTab, label: "New", icon: <PlusCircle className="w-5 h-5" /> }
          ].map(tab => {
            const isActive = !activeTool && activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className="min-h-[52px] flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <span
                  className={`px-4 py-1 rounded-full transition-colors flex items-center justify-center ${
                    isActive ? "bg-white/[0.14] text-white" : "text-[#8E8E93] hover:text-zinc-200"
                  }`}
                >
                  {tab.icon}
                </span>
                <span className={`text-[11px] font-medium leading-none ${isActive ? "text-white" : "text-[#8E8E93]"}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
