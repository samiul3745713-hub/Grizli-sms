import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  ChevronDown,
  Sparkles,
  Plus,
  Mic,
  Send,
  Image as ImageIcon,
  Paperclip,
  Settings,
  X,
  MessageSquare,
  Search,
  Video,
  Library,
  BookOpen,
  Loader2,
  Code,
  Radio,
  Zap,
  Globe,
  Share2,
  Copy,
  Check,
  Play,
  Smartphone,
  Monitor,
  FolderPlus,
  Bookmark,
  Trash2,
  User,
  SlidersHorizontal,
  ChevronRight,
  Bell,
  Sparkle,
  Camera,
  Brain,
  MonitorUp,
  AtSign
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  isVideo?: boolean;
  videoData?: {
    title: string;
    duration: string;
    resolution: string;
    fps: string;
  } | null;
  imageData?: string | null;
  timestamp: string;
}

interface ChatSession {
  id: string;
  title: string;
  timestamp: string;
  messages: ChatMessage[];
}

interface Notebook {
  id: string;
  title: string;
  noteCount: number;
  lastEdited: string;
}

export default function GeminiInterfaceMock() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    // Set initial state
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [activeTab, setActiveTab] = useState<"chat" | "images" | "videos" | "library" | "notebooks">("chat");
  const [selectedModel, setSelectedModel] = useState("Grok 3 (xAI)");
  const [showModelMenu, setShowModelMenu] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showNewNotebookModal, setShowNewNotebookModal] = useState(false);
  const [newNotebookTitle, setNewNotebookTitle] = useState("");
  
  const [prompt, setPrompt] = useState("");
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const [showToolsMenu, setShowToolsMenu] = useState(false);

  // Notebooks state
  const [notebooks, setNotebooks] = useState<Notebook[]>([
    { id: "nb-1", title: "AI Voice Cloning Notes", noteCount: 12, lastEdited: "2 hours ago" },
    { id: "nb-2", title: "Cinematic Video Prompts", noteCount: 8, lastEdited: "Yesterday" },
    { id: "nb-3", title: "Flutter App Architecture", noteCount: 15, lastEdited: "Jul 26" }
  ]);
  const [activeNotebook, setActiveNotebook] = useState<Notebook | null>(null);

  // Chat sessions (Recents)
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([
    {
      id: "session-1",
      title: "বাংলা এআই স্টোরি ও ভয়েস ক্লোনিং",
      timestamp: "10:24 AM",
      messages: [
        {
          id: "m-1",
          role: "user",
          text: "Gemini AI এর মাধ্যমে কিভাবে প্রফেশনাল ভিডিও স্ক্রিপ্ট এবং ভয়েস ক্লোনিং বানাবো?",
          timestamp: "10:24 AM"
        },
        {
          id: "m-2",
          role: "model",
          text: `স্বাগতম! আমি **Gemini 1.5 Pro** — আপনার অল-ইন-ওয়ান AI ক্রিয়েটিভ অ্যাসিস্ট্যান্ট।

### 🌟 আমাদের প্ল্যাটফর্মের মূল সুবিধাসমূহ:
1. 🎬 **সিনেম্যাটিক ভিডিও স্ক্রিপ্ট**: 1080p HD রেজোলিউশনে দৃশ্যভিত্তিক স্টোরিবোর্ড।
2. 🎙️ **এআই ভয়েস ক্লোনিং**: আপনার নিজের গলার আওয়াজ রেকর্ড করে বাংলা/ইংরেজিতে কথা বলানো।
3. 📓 **নোটবুক ও রিসার্চ স্টুডিও**: বিষয়ভিত্তিক নোট তৈরি ও ম্যানেজমেন্ট।

নিচের যেকোনো একটি কুইক অপশন সিলেক্ট করুন অথবা সরাসরি প্রশ্ন লিখুন!`,
          timestamp: "10:25 AM"
        }
      ]
    },
    {
      id: "session-2",
      title: "Flutter Audio Player Code",
      timestamp: "Yesterday",
      messages: [
        {
          id: "m-201",
          role: "user",
          text: "Write a complete Flutter audio player with audio wave visualization.",
          timestamp: "Yesterday"
        },
        {
          id: "m-202",
          role: "model",
          text: "Here is the production-ready Flutter code using `just_audio` and custom painter for real-time waveform visualization.",
          timestamp: "Yesterday"
        }
      ]
    },
    {
      id: "session-3",
      title: "DeepSearch 2026 Tech Trends",
      timestamp: "Jul 27",
      messages: [
        {
          id: "m-301",
          role: "user",
          text: "What are the top AI trends in 2026?",
          timestamp: "Jul 27"
        }
      ]
    }
  ]);

  const [activeSessionId, setActiveSessionId] = useState<string>("session-1");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Active session messages
  const activeSession = chatSessions.find(s => s.id === activeSessionId) || chatSessions[0];
  const messages = activeSession ? activeSession.messages : [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  // Create new chat
  const handleNewChat = () => {
    const newId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: newId,
      title: "New Conversation",
      timestamp: "Just now",
      messages: [
        {
          id: `m-${Date.now()}`,
          role: "model",
          text: "Hello! I am **Gemini 1.5 Pro**. How can I assist you with code, media, or research today?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };

    setChatSessions([newSession, ...chatSessions]);
    setActiveSessionId(newId);
    setActiveTab("chat");
  };

  // Send message
  const handleSendMessage = async (userPromptText?: string) => {
    const textToSend = userPromptText || prompt;
    if (!textToSend.trim() || isThinking) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Update active session
    const updatedMessages = [...messages, userMsg];
    
    // Auto-update title if it's new conversation
    let updatedTitle = activeSession.title;
    if (activeSession.title === "New Conversation" || activeSession.messages.length <= 1) {
      updatedTitle = textToSend.slice(0, 28) + (textToSend.length > 28 ? "..." : "");
    }

    setChatSessions(prev => prev.map(s => {
      if (s.id === activeSessionId) {
        return {
          ...s,
          title: updatedTitle,
          messages: updatedMessages
        };
      }
      return s;
    }));

    if (!userPromptText) setPrompt("");
    setIsThinking(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend.trim(),
          messages: updatedMessages.map(m => ({ role: m.role, text: m.text })),
          modelName: "gemini-4-hydrogen",
          isVideoRequest: /ভিডিও|video|reel|short|script/i.test(textToSend)
        })
      });

      if (!response.ok) throw new Error("Chat request failed");

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `gemini-${Date.now()}`,
        role: "model",
        text: data.text || "ধন্যবাদ! আপনার অনুরোধ সম্পন্ন হয়েছে।",
        isVideo: data.isVideo,
        videoData: data.videoData,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatSessions(prev => prev.map(s => {
        if (s.id === activeSessionId) {
          return {
            ...s,
            messages: [...s.messages, aiMsg]
          };
        }
        return s;
      }));
    } catch (err) {
      console.error("Gemini chat error:", err);
      const isBengali = /[\u0980-\u09FF]/.test(textToSend);

      const fallbackReply = isBengali
        ? `⚡ **Gemini 1.5 Pro রেসপন্স**:

আমি আপনার বার্তাটি পেয়েছি ("${textToSend}")।

- 🎬 **ভিডিও ও স্ক্রিপ্ট**: সিনেমাটিক 1080p ক্লিপ জেনারেট করতে প্রস্তুত।
- 🎙️ **ভয়েস ক্লোনিং**: Voice Clone Studio দিয়ে আপনার স্বর রেকর্ড করুন।
- 📓 **নোটবুক সেভ**: বাম পাশের Notebooks অপশনে তথ্যটি সেভ রাখতে পারেন।`
        : `⚡ **Gemini 1.5 Pro Response**:

Received your prompt: "${textToSend}"

- 🎬 **Video Generation**: Ready to turn storyboards into HD video clips.
- 🎙️ **Voice Synthesis**: Visit the Voice Studio to clone realistic speech.
- 📓 **Notebook**: Save research notes directly to your personal workspace.`;

      const fallbackMsg: ChatMessage = {
        id: `gemini-fallback-${Date.now()}`,
        role: "model",
        text: fallbackReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatSessions(prev => prev.map(s => {
        if (s.id === activeSessionId) {
          return {
            ...s,
            messages: [...s.messages, fallbackMsg]
          };
        }
        return s;
      }));
    } finally {
      setIsThinking(false);
    }
  };

  const copyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCreateNotebook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotebookTitle.trim()) return;
    const newNb: Notebook = {
      id: `nb-${Date.now()}`,
      title: newNotebookTitle.trim(),
      noteCount: 0,
      lastEdited: "Just now"
    };
    setNotebooks([newNb, ...notebooks]);
    setNewNotebookTitle("");
    setShowNewNotebookModal(false);
  };

  const filteredSessions = chatSessions.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.messages.some(m => m.text.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const QUICK_SUGGESTIONS = [
    { title: "🎬 ১৫ সেকেন্ডের ভিডিও তৈরি (15s)", prompt: "১৫ সেকেন্ডের জন্য একটি অ্যাকশন প্যাকড সিনেমাটিক ভিডিও স্ক্রিপ্ট ও দৃশ্য তৈরি কর।" },
    { title: "🎥 ১ মিনিটের ফুল ভিডিও (1 Min)", prompt: "১ মিনিটের একটি ডীপ সাই-ফাই সিনেমাটিক ভিডিও স্ক্রিপ্ট ও দৃশ্য তৈরি কর।" },
    { title: "🎙️ এআই ভয়েস ক্লোনিং গাইড", prompt: "ভয়েস স্টুডিও ব্যবহার করে কিভাবে নিজের গলায় বাংলায় ভিডিও ন্যারেশন করাবো?" },
    { title: "💻 Flutter App Audio Widget", prompt: "Generate dark themed Flutter dart code for a video player studio dashboard." }
  ];

  return (
    <div className="w-full h-full bg-[#121212] text-[#e3e3e3] flex flex-col font-sans selection:bg-white selection:text-black">
      
      {/* TOP BAR */}
      <header className="h-14 bg-[#181818] border-b border-[#2a2a2a] px-4 flex items-center justify-between shrink-0 z-30">
        
        {/* Left: Menu toggle & App Branding */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-[#282828] text-[#a8a8a8] hover:text-white rounded-xl transition-all cursor-pointer"
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-white text-black font-extrabold flex items-center justify-center rounded-lg font-mono text-xs shadow-md">
              X
            </div>
            <span className="font-semibold text-sm tracking-tight text-white flex items-center gap-2 font-display">
              Grok
              <span className="text-[10px] font-mono bg-[#282828] text-white border border-[#444444] px-2 py-0.5 rounded-full font-medium">
                3 Studio
              </span>
            </span>
          </div>
        </div>

        {/* Center: Model Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowModelMenu(!showModelMenu)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#222222] border border-[#333333] text-white text-xs font-medium hover:border-[#444444] transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{selectedModel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#a8a8a8]" />
          </button>

          {showModelMenu && (
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-64 bg-[#1e1e1e] border border-[#333333] rounded-2xl p-2 shadow-2xl z-50 text-xs font-mono space-y-1">
              {[
                { name: "Gemini 1.5 Pro", desc: "Best for complex reasoning & code" },
                { name: "Gemini 1.5 Flash", desc: "Ultra fast multimodal model" },
                { name: "Grok 3 (xAI)", desc: "Deep reasoning engine" },
                { name: "DeepResearch Agent", desc: "Autonomous web research" }
              ].map((m) => (
                <button
                  key={m.name}
                  onClick={() => {
                    setSelectedModel(m.name);
                    setShowModelMenu(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer ${
                    selectedModel === m.name ? "bg-white text-black font-bold" : "text-[#c5c5c5] hover:bg-[#2a2a2a]"
                  }`}
                >
                  <div className="font-bold">{m.name}</div>
                  <div className="text-[10px] opacity-70">{m.desc}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Actions & User options */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSearchModal(true)}
            className="p-2 text-[#a8a8a8] hover:text-white hover:bg-[#282828] rounded-xl transition-all cursor-pointer md:hidden"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleNewChat()}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-white text-black font-bold text-xs rounded-xl shadow-sm hover:bg-[#e0e0e0] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Chat</span>
          </button>

          <div className="w-8 h-8 rounded-full bg-[#2a2a2a] border border-[#3a3a3a] text-white font-bold text-xs flex items-center justify-center cursor-pointer hover:border-[#555555]">
            SR
          </div>
        </div>

      </header>

      {/* MAIN CONTAINER (SIDEBAR + CONTENT) */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* SIDEBAR NAVIGATION */}
        {sidebarOpen && (
          <div 
            className="md:hidden absolute inset-0 bg-black/50 z-30"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <aside
          className={`${
            sidebarOpen ? "w-[280px] md:w-[22%] md:min-w-[220px]" : "w-0 md:w-16"
          } bg-[#181818] border-r border-[#2a2a2a] flex flex-col justify-between transition-all duration-300 overflow-hidden shrink-0 absolute md:relative h-full z-40`}
        >
          {/* Top Section */}
          <div className="p-3 space-y-4 flex-1 overflow-y-auto">
            
            {/* New Chat Button */}
            <button
              onClick={handleNewChat}
              className={`w-full bg-white hover:bg-[#e5e5e5] text-black font-bold py-2.5 px-3 rounded-xl text-xs flex items-center ${
                sidebarOpen ? "justify-start gap-3" : "justify-center"
              } shadow-md transition-all active:scale-98 cursor-pointer font-display`}
            >
              <Plus className="w-4 h-4 stroke-[3] shrink-0" />
              {sidebarOpen && <span>New Chat</span>}
            </button>

            {/* Navigation Options */}
            <nav className="space-y-1 text-xs">
              <button
                onClick={() => setShowSearchModal(true)}
                className={`w-full flex items-center ${
                  sidebarOpen ? "gap-3 px-3" : "justify-center px-0"
                } py-2 rounded-xl text-[#a8a8a8] hover:text-white hover:bg-[#252525] transition-all cursor-pointer`}
              >
                <Search className="w-4 h-4 shrink-0 text-[#a8a8a8]" />
                {sidebarOpen && <span>Search Chats</span>}
              </button>

              <button
                onClick={() => {
                  setActiveTab("images");
                }}
                className={`w-full flex items-center ${
                  sidebarOpen ? "gap-3 px-3" : "justify-center px-0"
                } py-2 rounded-xl transition-all cursor-pointer ${
                  activeTab === "images" ? "bg-[#282828] text-white font-semibold" : "text-[#a8a8a8] hover:text-white hover:bg-[#252525]"
                }`}
              >
                <ImageIcon className="w-4 h-4 shrink-0 text-cyan-400" />
                {sidebarOpen && <span>Images</span>}
              </button>

              <button
                onClick={() => {
                  setActiveTab("videos");
                }}
                className={`w-full flex items-center ${
                  sidebarOpen ? "gap-3 px-3" : "justify-center px-0"
                } py-2 rounded-xl transition-all cursor-pointer ${
                  activeTab === "videos" ? "bg-[#282828] text-white font-semibold" : "text-[#a8a8a8] hover:text-white hover:bg-[#252525]"
                }`}
              >
                <Video className="w-4 h-4 shrink-0 text-purple-400" />
                {sidebarOpen && <span>Videos</span>}
              </button>

              <button
                onClick={() => {
                  setActiveTab("library");
                }}
                className={`w-full flex items-center ${
                  sidebarOpen ? "gap-3 px-3" : "justify-center px-0"
                } py-2 rounded-xl transition-all cursor-pointer ${
                  activeTab === "library" ? "bg-[#282828] text-white font-semibold" : "text-[#a8a8a8] hover:text-white hover:bg-[#252525]"
                }`}
              >
                <Library className="w-4 h-4 shrink-0 text-amber-400" />
                {sidebarOpen && <span>Library</span>}
              </button>
            </nav>

            {/* NOTEBOOKS SECTION */}
            {sidebarOpen && (
              <div className="pt-3 border-t border-[#2a2a2a] space-y-2">
                <div className="flex items-center justify-between px-2">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#717171] font-bold">
                    Notebooks
                  </span>
                  <button
                    onClick={() => setShowNewNotebookModal(true)}
                    className="p-1 text-[#a8a8a8] hover:text-white hover:bg-[#282828] rounded-lg transition-all cursor-pointer"
                    title="New Notebook"
                  >
                    <FolderPlus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-1">
                  {notebooks.map((nb) => (
                    <button
                      key={nb.id}
                      onClick={() => {
                        setActiveNotebook(nb);
                        setActiveTab("notebooks");
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all cursor-pointer ${
                        activeNotebook?.id === nb.id && activeTab === "notebooks"
                          ? "bg-[#282828] text-white font-medium border border-[#383838]"
                          : "text-[#a8a8a8] hover:text-white hover:bg-[#222222]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <BookOpen className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{nb.title}</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#717171]">{nb.noteCount}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* RECENTS SECTION */}
            {sidebarOpen && (
              <div className="pt-3 border-t border-[#2a2a2a] space-y-2">
                <div className="text-[10px] uppercase font-mono tracking-wider text-[#717171] font-bold px-2">
                  Recents
                </div>

                <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                  {chatSessions.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => {
                        setActiveSessionId(s.id);
                        setActiveTab("chat");
                      }}
                      className={`group w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all cursor-pointer ${
                        activeSessionId === s.id && activeTab === "chat"
                          ? "bg-[#282828] text-white font-medium"
                          : "text-[#a8a8a8] hover:text-white hover:bg-[#222222]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <MessageSquare className="w-3.5 h-3.5 text-[#717171] group-hover:text-white shrink-0" />
                        <span className="truncate">{s.title}</span>
                      </div>
                      <span className="text-[9px] font-mono text-[#666666] group-hover:text-[#a8a8a8]">
                        {s.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* FOOTER: USER PROFILE SECTION */}
          <div className="p-3 bg-[#1e1e1e] border-t border-[#2a2a2a] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5 truncate">
              <div className="w-8 h-8 rounded-full bg-white text-black font-extrabold flex items-center justify-center text-xs shrink-0 shadow-sm">
                S
              </div>
              {sidebarOpen && (
                <div className="truncate">
                  <div className="font-bold text-white text-xs truncate">Samiul Rahman</div>
                  <div className="flex items-center gap-1.5 text-[10px]">
                    <span className="px-1.5 py-0.2 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-extrabold rounded uppercase tracking-wider font-mono">
                      PRO
                    </span>
                    <span className="text-[#a8a8a8] font-mono">Advanced</span>
                  </div>
                </div>
              )}
            </div>

            {sidebarOpen && (
              <button
                onClick={() => setShowSettingsModal(true)}
                className="p-2 text-[#a8a8a8] hover:text-white hover:bg-[#2e2e2e] rounded-xl transition-all cursor-pointer"
                title="Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
            )}
          </div>

        </aside>

        {/* MAIN WORKSPACE CANVAS */}
        <main className="flex-1 flex flex-col justify-between overflow-hidden relative bg-[#121212]">
          
          {/* TAB 1: CHAT WORKSPACE */}
          {activeTab === "chat" && (
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              
              {/* MESSAGES SCROLL AREA */}
              <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-6 max-w-2xl mx-auto">
                    <div className="w-16 h-16 bg-[#1f1f1f] border border-[#333333] text-white font-extrabold text-2xl flex items-center justify-center rounded-2xl shadow-2xl font-mono">
                      X
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white font-display">Hello, Samiul</h2>
                      <p className="text-xs text-[#a8a8a8] max-w-md mt-1 font-mono">
                        How can Grok assist with your video scripts, voice cloning, or coding today?
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-left pt-4">
                      {QUICK_SUGGESTIONS.map((qs, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(qs.prompt)}
                          className="p-4 rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#444444] text-[#d4d4d4] hover:text-white transition-all text-xs cursor-pointer group"
                        >
                          <div className="font-bold text-white mb-1 group-hover:text-emerald-400 flex items-center justify-between">
                            <span>{qs.title}</span>
                            <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all" />
                          </div>
                          <div className="text-[11px] text-[#717171] line-clamp-2">{qs.prompt}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="max-w-3xl mx-auto space-y-6">
                    {messages.map((msg, idx) => (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                      >
                        <div className="flex items-center gap-2 mb-1.5 text-[11px] font-mono text-[#717171]">
                          {msg.role === "model" ? (
                            <>
                              <span className="font-bold text-white flex items-center gap-1.5">
                                <span className="w-4 h-4 bg-white text-black text-[9px] font-black rounded flex items-center justify-center">
                                  X
                                </span>
                                {selectedModel}
                              </span>
                              <span>•</span>
                              <span>{msg.timestamp}</span>
                            </>
                          ) : (
                            <>
                              <span>Samiul</span>
                              <span>•</span>
                              <span>{msg.timestamp}</span>
                            </>
                          )}
                        </div>

                        <div
                          className={`p-4 md:p-5 rounded-2xl text-xs md:text-sm leading-relaxed max-w-[90%] shadow-lg ${
                            msg.role === "user"
                              ? "bg-[#252525] border border-[#333333] text-white rounded-br-none"
                              : "bg-[#181818] border border-[#282828] text-[#e3e3e3] rounded-bl-none"
                          }`}
                        >
                          <div className="whitespace-pre-wrap">{msg.text}</div>

                          {/* Video Card Preview */}
                          {msg.isVideo && msg.videoData && (
                            <div className="mt-4 p-4 rounded-xl bg-[#121212] border border-[#2d2d2d] space-y-3">
                              <div className="flex items-center justify-between text-xs font-mono text-[#a8a8a8]">
                                <span className="text-white font-bold flex items-center gap-1.5">
                                  <Video className="w-4 h-4 text-purple-400" />
                                  {msg.videoData.title}
                                </span>
                                <span className="bg-[#282828] px-2 py-0.5 rounded text-[10px] text-[#e3e3e3]">
                                  {msg.videoData.resolution}
                                </span>
                              </div>

                              <div className="relative h-44 bg-[#1f1f1f] rounded-lg overflow-hidden flex items-center justify-center group border border-[#333333]">
                                <img
                                  src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=800&auto=format&fit=crop"
                                  alt="Video render preview"
                                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-500"
                                />
                                <button className="absolute p-3 bg-white text-black rounded-full shadow-2xl transform group-hover:scale-110 transition-all cursor-pointer">
                                  <Play className="w-5 h-5 fill-black" />
                                </button>
                              </div>

                              <div className="flex items-center justify-between text-[11px] font-mono text-[#717171] pt-1">
                                <span>Duration: {msg.videoData.duration}</span>
                                <span>FPS: {msg.videoData.fps}</span>
                              </div>
                            </div>
                          )}

                          <div className="mt-3 pt-2 border-t border-[#282828] flex items-center justify-between text-[10px] font-mono text-[#717171]">
                            <span>Gemini Multimodal Intelligence</span>
                            <button
                              onClick={() => copyText(msg.text, idx)}
                              className="hover:text-white flex items-center gap-1 cursor-pointer"
                            >
                              {copiedIndex === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              {copiedIndex === idx ? "Copied" : "Copy"}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {isThinking && (
                      <div className="flex items-center gap-2.5 text-xs font-mono text-[#a8a8a8] bg-[#181818] p-3.5 rounded-2xl border border-[#282828] w-fit">
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Gemini 1.5 Pro is processing your request...</span>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              {/* BOTTOM FLOATING INPUT */}
              <div className="p-4 bg-[#121212] border-t border-[#222222] shrink-0">
                <div className="max-w-3xl mx-auto space-y-2">

                  {/* QUICK VIDEO GENERATE PRESET BUTTONS */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-mono no-scrollbar">
                    <span className="text-cyan-400 font-bold flex items-center gap-1 shrink-0 bg-[#1e1e1e] px-2 py-1 rounded-xl border border-[#2d2d2d] text-[10px]">
                      <Video className="w-3.5 h-3.5 text-cyan-400" />
                      ভিডিও জেনারেট:
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSendMessage("১৫ সেকেন্ডের শর্ট ভিডিও স্ক্রিপ্ট এবং দৃশ্য তৈরি কর: " + (prompt || "একটি রূপকথার জাদুকরী ট্রেনের রিল"))}
                      className="shrink-0 bg-[#1e1e1e] hover:bg-[#282828] text-cyan-300 border border-cyan-500/30 px-2.5 py-1 rounded-xl transition-all flex items-center gap-1 cursor-pointer hover:border-cyan-400 text-[10px]"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      <span>🎬 ১৫ সেকেন্ড ভিডিও</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendMessage("১ মিনিটের ফিচার মুভি স্ক্রিপ্ট ও ভিজ্যুয়াল তৈরি কর: " + (prompt || "একটি মহাকাশ অনুসন্ধানের সিনেমাটিক ট্রেইলার"))}
                      className="shrink-0 bg-[#1e1e1e] hover:bg-[#282828] text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded-xl transition-all flex items-center gap-1 cursor-pointer hover:border-indigo-400 text-[10px]"
                    >
                      <Sparkles className="w-3 h-3 text-indigo-400" />
                      <span>🎥 ১ মিনিটের ভিডিও (1 min)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendMessage("৩০ সেকেন্ডের ভাইরাল সোশ্যাল রিল তৈরি কর: " + (prompt || "ভবিষ্যতের সুপারকার টেকনোলজি"))}
                      className="shrink-0 bg-[#1e1e1e] hover:bg-[#282828] text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-xl transition-all flex items-center gap-1 cursor-pointer hover:border-emerald-400 text-[10px]"
                    >
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                      <span>⚡ ৩০ সেকেন্ড রিল</span>
                    </button>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage();
                    }}
                    className="relative flex items-center bg-[#1a1a1a] border border-[#2a2a2a] focus-within:border-[#555555] rounded-3xl p-2 shadow-2xl transition-all"
                  >
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowToolsMenu(!showToolsMenu)}
                        className={`p-2 rounded-full transition-all cursor-pointer ${showToolsMenu ? 'text-white bg-[#303030]' : 'text-[#a8a8a8] hover:text-white hover:bg-[#2a2a2a]'}`}
                        title="Tools"
                      >
                        <Plus className={`w-6 h-6 transition-transform duration-300 ${showToolsMenu ? 'rotate-45' : ''}`} />
                      </button>

                      {showToolsMenu && (
                        <div className="absolute bottom-full left-0 mb-4 w-[280px] bg-[#1e1e1e] rounded-3xl border border-[#333333] shadow-2xl p-3 z-50">
                          <div className="grid grid-cols-2 gap-2">
                            <button type="button" onClick={() => setShowToolsMenu(false)} className="flex flex-col items-center justify-center gap-2 p-3 hover:bg-[#2a2a2a] rounded-2xl transition-colors cursor-pointer group">
                              <div className="w-12 h-12 rounded-full bg-[#303030] group-hover:bg-[#3a3a3a] flex items-center justify-center shrink-0 transition-colors">
                                <Camera className="w-5 h-5 text-white" />
                              </div>
                              <span className="text-white text-xs font-medium">Camera</span>
                            </button>
                            
                            <button type="button" onClick={() => setShowToolsMenu(false)} className="flex flex-col items-center justify-center gap-2 p-3 hover:bg-[#2a2a2a] rounded-2xl transition-colors cursor-pointer group">
                              <div className="w-12 h-12 rounded-full bg-[#303030] group-hover:bg-[#3a3a3a] flex items-center justify-center shrink-0 transition-colors">
                                <ImageIcon className="w-5 h-5 text-white" />
                              </div>
                              <span className="text-white text-xs font-medium">Photos</span>
                            </button>
                            
                            <button type="button" onClick={() => setShowToolsMenu(false)} className="flex flex-col items-center justify-center gap-2 p-3 hover:bg-[#2a2a2a] rounded-2xl transition-colors cursor-pointer group">
                              <div className="w-12 h-12 rounded-full bg-[#303030] group-hover:bg-[#3a3a3a] flex items-center justify-center shrink-0 transition-colors">
                                <Paperclip className="w-5 h-5 text-white" />
                              </div>
                              <span className="text-white text-xs font-medium">Files</span>
                            </button>
                            
                            <button type="button" onClick={() => setShowToolsMenu(false)} className="flex flex-col items-center justify-center gap-2 p-3 hover:bg-[#2a2a2a] rounded-2xl transition-colors cursor-pointer group">
                              <div className="w-12 h-12 rounded-full bg-[#303030] group-hover:bg-[#3a3a3a] flex items-center justify-center shrink-0 transition-colors">
                                <AtSign className="w-5 h-5 text-white" />
                              </div>
                              <span className="text-white text-xs font-medium">Plugins</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <input
                      type="text"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Ask Gemini anything..."
                      className="flex-1 bg-transparent border-none outline-none text-white placeholder-[#666666] text-xs md:text-sm px-3"
                    />

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsRecordingVoice(!isRecordingVoice)}
                        className={`p-2 rounded-xl transition-all cursor-pointer ${
                          isRecordingVoice ? "bg-red-500/20 text-red-400 animate-pulse" : "text-[#a8a8a8] hover:text-white"
                        }`}
                        title="Voice Input"
                      >
                        <Mic className="w-5 h-5" />
                      </button>

                      <button
                        type="submit"
                        disabled={!prompt.trim() || isThinking}
                        className="p-2.5 bg-white disabled:opacity-30 text-black font-bold rounded-xl transition-all cursor-pointer active:scale-95 shadow-md"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>

                  <div className="flex items-center justify-between text-[10px] font-mono text-[#666666] px-2">
                    <span>Gemini 1.5 Pro • Fast Multimodal Reasoning</span>
                    <span>Press Enter to send</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: IMAGES GENERATOR */}
          {activeTab === "images" && (
            <div className="flex-1 p-6 overflow-y-auto space-y-6 max-w-4xl mx-auto w-full">
              <div className="flex items-center justify-between border-b border-[#282828] pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-cyan-400" /> Image Studio
                  </h2>
                  <p className="text-xs text-[#a8a8a8] font-mono">Generative photorealistic images powered by Imagen 3</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {["Cinematic Portrait", "Sci-Fi Cyberpunk City", "Abstract Cyber Wave"].map((title, i) => (
                  <div key={i} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl overflow-hidden group">
                    <div className="h-48 bg-[#252525] relative">
                      <img
                        src={`https://images.unsplash.com/photo-${1500000000000 + i * 100000}?q=80&w=600&auto=format&fit=crop`}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                        onError={(e) => {
                          // Fallback placeholder image
                          e.currentTarget.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop";
                        }}
                      />
                    </div>
                    <div className="p-3">
                      <div className="font-bold text-xs text-white mb-1">{title}</div>
                      <button
                        onClick={() => {
                          setActiveTab("chat");
                          handleSendMessage(`Generate a high quality image of ${title}`);
                        }}
                        className="w-full py-1.5 bg-[#282828] hover:bg-white hover:text-black text-xs font-mono rounded-lg transition-all text-center cursor-pointer mt-2"
                      >
                        Generate Similar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: VIDEOS STUDIO */}
          {activeTab === "videos" && (
            <div className="flex-1 p-6 overflow-y-auto space-y-6 max-w-4xl mx-auto w-full">
              <div className="flex items-center justify-between border-b border-[#282828] pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                    <Video className="w-5 h-5 text-purple-400" /> Video & Animation Creator
                  </h2>
                  <p className="text-xs text-[#a8a8a8] font-mono">Text-to-Video generation and camera motion storyboard</p>
                </div>
              </div>

              <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl space-y-4">
                <h3 className="text-sm font-bold text-white">Create New Video Clip</h3>
                <textarea
                  rows={3}
                  placeholder="Describe your scene (e.g. Drone camera orbiting over futuristic skyscraper sunset)..."
                  className="w-full bg-[#121212] border border-[#333333] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-purple-500"
                />
                <button
                  onClick={() => {
                    setActiveTab("chat");
                    handleSendMessage("Generate 1080p video clip script with camera motion prompt.");
                  }}
                  className="px-5 py-2.5 bg-white text-black font-bold text-xs rounded-xl shadow-md hover:bg-[#e0e0e0] transition-all cursor-pointer font-display"
                >
                  Generate Video Render
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: NOTEBOOKS VIEW */}
          {activeTab === "notebooks" && (
            <div className="flex-1 p-6 overflow-y-auto space-y-6 max-w-4xl mx-auto w-full">
              <div className="flex items-center justify-between border-b border-[#282828] pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                    {activeNotebook ? activeNotebook.title : "Research Notebooks"}
                  </h2>
                  <p className="text-xs text-[#a8a8a8] font-mono">Organize your prompts, voice models, and study notes</p>
                </div>

                <button
                  onClick={() => setShowNewNotebookModal(true)}
                  className="px-3.5 py-2 bg-white text-black font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> New Notebook
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {notebooks.map((nb) => (
                  <div key={nb.id} className="p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">{nb.title}</span>
                      <span className="text-[10px] font-mono bg-[#282828] px-2 py-0.5 rounded text-[#a8a8a8]">
                        {nb.noteCount} notes
                      </span>
                    </div>
                    <p className="text-xs text-[#717171] font-mono">Last edited: {nb.lastEdited}</p>
                    <button
                      onClick={() => {
                        setActiveNotebook(nb);
                      }}
                      className="mt-2 text-xs font-mono text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      Open Notebook <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: LIBRARY */}
          {activeTab === "library" && (
            <div className="flex-1 p-6 overflow-y-auto space-y-6 max-w-4xl mx-auto w-full">
              <div className="flex items-center justify-between border-b border-[#282828] pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                    <Library className="w-5 h-5 text-amber-400" /> Saved Library
                  </h2>
                  <p className="text-xs text-[#a8a8a8] font-mono">Bookmarked prompts, scripts, and media artifacts</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { title: "Voice Cloning Pipeline Script", type: "Code", date: "Jul 28" },
                  { title: "Bangla Viral Short Reel Prompt", type: "Prompt", date: "Jul 26" },
                  { title: "Flutter Waveform Audio Player", type: "Code", date: "Jul 25" }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <Bookmark className="w-4 h-4 text-amber-400" />
                      <div>
                        <div className="font-bold text-white">{item.title}</div>
                        <div className="text-[10px] font-mono text-[#717171]">{item.type} • {item.date}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSendMessage(`Load library prompt: ${item.title}`)}
                      className="px-3 py-1.5 bg-[#282828] hover:bg-white hover:text-black font-bold text-xs rounded-xl transition-all cursor-pointer"
                    >
                      Use
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* SEARCH CHATS MODAL */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-start justify-center pt-20 p-4">
          <div className="bg-[#1a1a1a] border border-[#333333] rounded-2xl max-w-md w-full p-4 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#282828] pb-2">
              <span className="font-bold text-sm text-white flex items-center gap-2">
                <Search className="w-4 h-4 text-white" /> Search Chat History
              </span>
              <button onClick={() => setShowSearchModal(false)} className="text-[#a8a8a8] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chats by keyword..."
              className="w-full bg-[#121212] border border-[#333333] rounded-xl p-3 text-xs text-white outline-none focus:border-white"
              autoFocus
            />

            <div className="max-h-60 overflow-y-auto space-y-2">
              {filteredSessions.map((s) => (
                <div
                  key={s.id}
                  onClick={() => {
                    setActiveSessionId(s.id);
                    setActiveTab("chat");
                    setShowSearchModal(false);
                  }}
                  className="p-3 bg-[#222222] hover:bg-[#2e2e2e] rounded-xl cursor-pointer text-xs space-y-1 transition-all"
                >
                  <div className="font-bold text-white">{s.title}</div>
                  <div className="text-[10px] text-[#888888] truncate">{s.messages[s.messages.length - 1]?.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* NEW NOTEBOOK MODAL */}
      {showNewNotebookModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateNotebook} className="bg-[#1a1a1a] border border-[#333333] rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-2">
              <span className="font-bold text-sm text-white flex items-center gap-2">
                <FolderPlus className="w-4 h-4 text-emerald-400" /> Create New Notebook
              </span>
              <button type="button" onClick={() => setShowNewNotebookModal(false)} className="text-[#a8a8a8] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#a8a8a8] mb-1">Notebook Title</label>
              <input
                type="text"
                value={newNotebookTitle}
                onChange={(e) => setNewNotebookTitle(e.target.value)}
                placeholder="e.g. AI Script Ideas"
                className="w-full bg-[#121212] border border-[#333333] rounded-xl p-3 text-xs text-white outline-none focus:border-emerald-400"
                autoFocus
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewNotebookModal(false)}
                className="px-4 py-2 bg-[#282828] text-[#a8a8a8] hover:text-white rounded-xl text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-white text-black font-bold rounded-xl text-xs cursor-pointer"
              >
                Create Notebook
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SETTINGS MODAL */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-[#333333] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 font-sans">
            <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-white" />
                <h3 className="font-bold text-base text-white font-display">User & Model Settings</h3>
              </div>
              <button onClick={() => setShowSettingsModal(false)} className="text-[#a8a8a8] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 bg-[#121212] rounded-xl border border-[#2a2a2a] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white text-black font-extrabold flex items-center justify-center text-sm">
                  SR
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Samiul Rahman</div>
                  <div className="text-[10px] text-emerald-400 font-bold">GEMINI ADVANCED PRO MEMBER</div>
                </div>
              </div>

              <div>
                <label className="block text-[#a8a8a8] mb-1">Default Gemini Model</label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full bg-[#121212] border border-[#3a3a3a] rounded-xl p-2.5 text-white outline-none"
                >
                  <option value="Gemini 1.5 Pro">Gemini 1.5 Pro</option>
                  <option value="Gemini 1.5 Flash">Gemini 1.5 Flash</option>
                  <option value="Grok 3">Grok 3 (Reasoning)</option>
                </select>
              </div>

              <div>
                <label className="block text-[#a8a8a8] mb-1">Custom System Persona</label>
                <textarea
                  rows={2}
                  defaultValue="You are an expert AI assistant specialized in Bengali voice cloning, video scriptwriting, and Flutter software development."
                  className="w-full bg-[#121212] border border-[#3a3a3a] rounded-xl p-2.5 text-white outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowSettingsModal(false)}
                className="px-5 py-2 bg-white text-black font-bold text-xs rounded-xl cursor-pointer"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
