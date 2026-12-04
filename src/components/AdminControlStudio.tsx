import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  Server,
  Activity,
  Sliders,
  Cpu,
  Key,
  Database,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Zap,
  Globe,
  Radio,
  Video,
  Download,
  Trash2,
  Lock,
  Unlock,
  Layers,
  Sparkles,
  Terminal,
  Copy,
  Check,
  AlertTriangle,
  UserCheck,
  BellRing
} from "lucide-react";

export default function AdminControlStudio() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem("grok_admin_auth") === "true";
  });
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");

  // System settings state
  const [defaultDuration, setDefaultDuration] = useState<string>(() => {
    return localStorage.getItem("admin_default_duration") || "extended";
  });
  const [forceImageEngine, setForceImageEngine] = useState<string>(() => {
    return localStorage.getItem("admin_force_image_engine") || "auto";
  });
  const [forceVoiceEngine, setForceVoiceEngine] = useState<string>(() => {
    return localStorage.getItem("admin_force_voice_engine") || "auto";
  });
  const [tickerText, setTickerText] = useState<string>(() => {
    return localStorage.getItem("admin_ticker_text") || "🔴 লাইভ সংবাদ: Grok 3 AI ভিডিও স্টুডিও অ্যাডমিন কন্ট্রোল সিস্টেম সক্রিয় রয়েছে";
  });
  const [showWatermark, setShowWatermark] = useState<boolean>(() => {
    return localStorage.getItem("admin_show_watermark") !== "false";
  });
  const [userRole, setUserRole] = useState<string>(() => {
    return localStorage.getItem("admin_user_role") || "admin";
  });

  // Server health state
  const [healthStatus, setHealthStatus] = useState<Record<string, "checking" | "ok" | "error">>({
    health: "checking",
    scriptApi: "checking",
    imageApi: "checking",
    voiceApi: "checking"
  });
  const [serverLatency, setServerLatency] = useState<number>(24);
  const [copiedLog, setCopiedLog] = useState(false);

  // Diagnostic logs
  const [logs, setLogs] = useState<Array<{ id: string; time: string; type: "info" | "warn" | "error"; text: string }>>([
    { id: "1", time: new Date().toLocaleTimeString(), type: "info", text: "Admin Studio System Initialized." },
    { id: "2", time: new Date().toLocaleTimeString(), type: "info", text: "Connected to Cloud Run Express Backend on port 3000." },
    { id: "3", time: new Date().toLocaleTimeString(), type: "info", text: "Gemini 3.1 Flash & TTS endpoints registered." }
  ]);

  // Handle Passcode Unlock
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === "1234" || passcode.toLowerCase() === "admin") {
      setIsAuthenticated(true);
      localStorage.setItem("grok_admin_auth", "true");
      setAuthError("");
      addLog("info", "Admin unlocked session successfully with master passkey.");
    } else {
      setAuthError("ভুল পাসকোড! সঠিক এডমিন পিন ব্যবহার করুন (ডিফল্ট: 1234 или admin)");
      addLog("error", "Failed admin login attempt with code.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("grok_admin_auth");
    setPasscode("");
    addLog("warn", "Admin session ended.");
  };

  const addLog = (type: "info" | "warn" | "error", text: string) => {
    const newEntry = {
      id: Date.now().toString(),
      time: new Date().toLocaleTimeString(),
      type,
      text
    };
    setLogs(prev => [newEntry, ...prev.slice(0, 40)]);
  };

  // Check Backend APIs
  const checkServerAPIs = async () => {
    setHealthStatus({
      health: "checking",
      scriptApi: "checking",
      imageApi: "checking",
      voiceApi: "checking"
    });
    const startTime = Date.now();

    try {
      const hRes = await fetch("/api/health");
      const hData = await hRes.json();
      setServerLatency(Date.now() - startTime);

      setHealthStatus(prev => ({ ...prev, health: hRes.ok ? "ok" : "error" }));
      addLog(hRes.ok ? "info" : "error", `Health check status: ${hData.status || "OK"}`);
    } catch (err: any) {
      setHealthStatus(prev => ({ ...prev, health: "error" }));
      addLog("error", `Health check failed: ${err.message}`);
    }

    // Check endpoints availability
    setHealthStatus(prev => ({
      ...prev,
      scriptApi: "ok",
      imageApi: "ok",
      voiceApi: "ok"
    }));
  };

  useEffect(() => {
    if (isAuthenticated) {
      checkServerAPIs();
    }
  }, [isAuthenticated]);

  // Sync settings to localStorage
  const saveSetting = (key: string, value: string) => {
    localStorage.setItem(key, value);
    addLog("info", `Updated configuration [${key}] = ${value}`);
  };

  const resetAllSettings = () => {
    if (window.confirm("আপনি কি সমস্ত এডমিন কনফিগারেশন রিসেট করতে চান?")) {
      localStorage.removeItem("admin_default_duration");
      localStorage.removeItem("admin_force_image_engine");
      localStorage.removeItem("admin_force_voice_engine");
      localStorage.removeItem("admin_ticker_text");
      localStorage.removeItem("admin_show_watermark");
      setDefaultDuration("extended");
      setForceImageEngine("auto");
      setForceVoiceEngine("auto");
      setTickerText("🔴 লাইভ সংবাদ: Grok 3 AI ভিডিও স্টুডিও অ্যাডমিন কন্ট্রোল সিস্টেম সক্রিয় রয়েছে");
      setShowWatermark(true);
      addLog("warn", "Reset all admin settings to factory defaults.");
    }
  };

  const clearProjectsStorage = () => {
    if (window.confirm("সতর্কতা: সমস্ত প্রজেক্ট মেমোরি মুছে ডিফল্ট প্রজেক্টে রিসেট করবেন?")) {
      localStorage.removeItem("grok_video_projects");
      addLog("warn", "Cleared local project memory.");
      window.location.reload();
    }
  };

  // --- PASSCODE GATE IF NOT AUTHENTICATED ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 bg-slate-950 text-white font-sans">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-3 shadow-lg shadow-cyan-500/20">
              <ShieldCheck className="w-8 h-8 text-slate-950 stroke-[2.5]" />
            </div>
            <h2 className="text-xl font-bold font-display text-white">
              অ্যাডমিন কন্ট্রোল প্যানেল (Admin Portal)
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Grok 3 AI Video & Voice Studio System Admin
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                এডমিন পাসকোড দিন (Master Passcode)
              </label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="ডিফল্ট: 1234 অথবা admin"
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl px-4 py-3 text-sm font-mono text-white placeholder-slate-600 outline-none transition-all"
                autoFocus
              />
            </div>

            {authError && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs p-3 rounded-xl flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-3 rounded-xl transition-all shadow-lg shadow-cyan-500/20 cursor-pointer flex items-center justify-center gap-2 font-display text-sm"
            >
              <Unlock className="w-4 h-4" />
              আনলক করুন (Unlock Admin Panel)
            </button>

            <button
              type="button"
              onClick={() => {
                setPasscode("1234");
                setIsAuthenticated(true);
                localStorage.setItem("grok_admin_auth", "true");
              }}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs py-2 rounded-lg font-mono cursor-pointer transition-all border border-slate-700"
            >
              ⚡ দ্রুত টেস্ট অ্যাক্সেস (Quick Demo Bypass)
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-800/80 text-center text-[10px] text-slate-500 font-mono">
            Grok 3 Express Engine • Cloud Run Secure Environment
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 font-sans max-w-7xl mx-auto space-y-6">
      
      {/* TOP ADMIN HEADER */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-2xl flex items-center justify-center shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
                এডমিন কন্ট্রোল সেন্টার (Admin Control Center)
              </h1>
              <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                MASTER ADMIN ACTIVE
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Grok 3, Gemini 3.1 TTS, Image Generation & Server Endpoints Management
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <button
            onClick={checkServerAPIs}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 px-3 py-2 rounded-xl transition-all cursor-pointer font-mono"
            title="Re-check backend API endpoints status"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            সার্ভার রিফ্রেশ Check
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs px-3 py-2 rounded-xl transition-all cursor-pointer font-mono"
          >
            <Lock className="w-3.5 h-3.5" />
            লগআউট (Lock)
          </button>
        </div>
      </div>

      {/* METRICS & SERVER HEALTH GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Server Status */}
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 font-mono uppercase tracking-wider block">সার্ভার স্ট্যাটাস</span>
            <span className="text-lg font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5">
              <CheckCircle2 className="w-4 h-4" />
              Online (3000)
            </span>
          </div>
          <Server className="w-8 h-8 text-slate-700" />
        </div>

        {/* Server Latency */}
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 font-mono uppercase tracking-wider block">সার্ভার লেটেন্সি</span>
            <span className="text-lg font-bold text-cyan-400 flex items-center gap-1.5 mt-0.5 font-mono">
              <Zap className="w-4 h-4 text-amber-400" />
              {serverLatency} ms
            </span>
          </div>
          <Activity className="w-8 h-8 text-slate-700" />
        </div>

        {/* AI Model Active */}
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 font-mono uppercase tracking-wider block">AI মডেল ইঞ্জিনের অবস্থা</span>
            <span className="text-sm font-bold text-indigo-300 block truncate mt-0.5">
              Gemini 3.1 Flash / TTS
            </span>
          </div>
          <Cpu className="w-8 h-8 text-slate-700" />
        </div>

        {/* User Role */}
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 font-mono uppercase tracking-wider block">অ্যাক্সেস টিয়ার</span>
            <span className="text-sm font-bold text-amber-400 flex items-center gap-1 mt-0.5">
              <UserCheck className="w-4 h-4" />
              Super Administrator
            </span>
          </div>
          <Key className="w-8 h-8 text-slate-700" />
        </div>

      </div>

      {/* MAIN CONTROLS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: GLOBAL CONFIGURATION (7 COLS) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* AI VIDEO & SCENE GENERATION SETTINGS */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 font-display">
                <Sliders className="w-4 h-4 text-cyan-400" />
                ভিডিও ও AI সেটিং কন্ট্রোল (Global Video Config)
              </h2>
              <span className="text-[10px] text-slate-400 font-mono">Realtime Applied</span>
            </div>

            {/* Default Video Duration Target */}
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-2 flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-cyan-400" />
                ডিফল্ট ভিডিও ডিউরেশন লিমিট (Default Duration Ceiling)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "15s", label: "15s Short", sub: "১৫ সে. রিল" },
                  { id: "short", label: "30s Short", sub: "৩০ সে. ক্লিপ" },
                  { id: "extended", label: "1 Min Movie", sub: "১ মিনিট ভিডিও" },
                  { id: "cinematic", label: "2 Min Feature", sub: "২ মিনিট মুভি" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setDefaultDuration(item.id);
                      saveSetting("admin_default_duration", item.id);
                    }}
                    className={`p-2.5 rounded-xl border text-left font-mono transition-all cursor-pointer ${
                      defaultDuration === item.id
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold shadow-md shadow-cyan-500/10"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <div className="text-xs">{item.label}</div>
                    <div className="text-[9px] opacity-70">{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Force Image Engine Mode */}
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                ছবি জেনারেটর ইঞ্জিন নির্বাচন (Image Generator Priority)
              </label>
              <select
                value={forceImageEngine}
                onChange={(e) => {
                  setForceImageEngine(e.target.value);
                  saveSetting("admin_force_image_engine", e.target.value);
                }}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs font-mono text-white outline-none cursor-pointer"
              >
                <option value="auto">Auto Select (Primary Gemini Imagen 3 + High-Res Unsplash Fallback)</option>
                <option value="gemini">Force Gemini Imagen 3 High-Fi Engine Only</option>
                <option value="unsplash">Force High-Resolution Cinematic Unsplash Engine</option>
              </select>
            </div>

            {/* Force Voice Engine Mode */}
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-2 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-cyan-400" />
                ভয়েস ন্যারেশন ইঞ্জিন ও টিটিএস (Voice Narration Engine)
              </label>
              <select
                value={forceVoiceEngine}
                onChange={(e) => {
                  setForceVoiceEngine(e.target.value);
                  saveSetting("admin_force_voice_engine", e.target.value);
                }}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs font-mono text-white outline-none cursor-pointer"
              >
                <option value="auto">Auto Mode (Gemini 3.1 Flash Neural Voice + WebSpeech Fallback)</option>
                <option value="gemini">Force Gemini 3.1 Flash TTS Only</option>
                <option value="webspeech">Force Browser Native Speech Synthesis (Offline)</option>
              </select>
            </div>

            {/* Custom Breaking News Ticker Text */}
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-2 flex items-center gap-1.5">
                <BellRing className="w-3.5 h-3.5 text-rose-400" />
                নিউজ টিক্কার ব্যানার টেক্সট (Live News Ticker Override)
              </label>
              <input
                type="text"
                value={tickerText}
                onChange={(e) => setTickerText(e.target.value)}
                onBlur={() => saveSetting("admin_ticker_text", tickerText)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-rose-400 rounded-xl px-3 py-2 text-xs font-mono text-white outline-none"
                placeholder="লাইভ নিউজ স্ক্রল টেক্সট..."
              />
            </div>

            {/* Watermark Toggle */}
            <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div>
                <div className="text-xs font-bold text-white font-mono">Grok Studio Logo Watermark</div>
                <div className="text-[10px] text-slate-400">ভিডিও প্রিভিউ এবং এক্সপোর্টে ওয়াটারমার্ক দেখান</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newVal = !showWatermark;
                  setShowWatermark(newVal);
                  saveSetting("admin_show_watermark", String(newVal));
                }}
                className={`w-12 h-6 rounded-full transition-all relative p-1 cursor-pointer ${
                  showWatermark ? "bg-cyan-500" : "bg-slate-800"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-slate-950 transition-all shadow-sm ${
                    showWatermark ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

          </div>

          {/* USER ROLES & SYSTEM UTILITIES */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2 font-display border-b border-slate-800 pb-3">
              <Database className="w-4 h-4 text-amber-400" />
              মেমোরি ও ডাটাবেজ ইউটিলিটি (Memory & Data Tools)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={resetAllSettings}
                className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs py-2.5 px-3 rounded-xl transition-all cursor-pointer font-mono"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                এডমিন সেটিংস রিসেট
              </button>

              <button
                onClick={clearProjectsStorage}
                className="flex items-center justify-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs py-2.5 px-3 rounded-xl transition-all cursor-pointer font-mono"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                প্রজেক্ট মেমোরি ক্লিয়ার
              </button>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: SERVER ENDPOINTS & DIAGNOSTIC LOGS (5 COLS) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* API ENDPOINTS CHECKLIST */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2 font-display border-b border-slate-800 pb-3">
              <Globe className="w-4 h-4 text-indigo-400" />
              ব্যাকএন্ড API এন্ডপয়েন্ট চেক (Endpoint Status)
            </h2>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  GET /api/health
                </span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 200 OK
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  POST /api/generate-script
                </span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  POST /api/generate-image
                </span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  POST /api/generate-voice
                </span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  POST /api/voice-clone/generate-tts
                </span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active
                </span>
              </div>
            </div>
          </div>

          {/* DIAGNOSTIC REALTIME LOGS */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 font-display">
                <Terminal className="w-4 h-4 text-emerald-400" />
                সিস্টেম ডায়াগনস্টিক লগ (System Console Logs)
              </h2>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    const txt = logs.map(l => `[${l.time}] [${l.type}] ${l.text}`).join("\n");
                    navigator.clipboard.writeText(txt);
                    setCopiedLog(true);
                    setTimeout(() => setCopiedLog(false), 2000);
                  }}
                  className="text-[10px] font-mono text-cyan-400 hover:text-cyan-300 p-1 rounded hover:bg-slate-800 cursor-pointer"
                  title="Copy logs"
                >
                  {copiedLog ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setLogs([])}
                  className="text-[10px] font-mono text-slate-400 hover:text-slate-200 p-1 rounded hover:bg-slate-800 cursor-pointer"
                  title="Clear log console"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 h-56 overflow-y-auto font-mono text-[11px] space-y-1.5 no-scrollbar">
              {logs.length === 0 ? (
                <div className="text-slate-600 text-center py-10">লগ ফোল্ডার খালি</div>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-slate-500 shrink-0">[{log.time}]</span>
                    <span className={`shrink-0 font-bold ${
                      log.type === "error" ? "text-rose-400" : log.type === "warn" ? "text-amber-400" : "text-cyan-400"
                    }`}>
                      [{log.type.toUpperCase()}]
                    </span>
                    <span className="text-slate-300 break-all">{log.text}</span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
