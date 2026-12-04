import React, { useState, useRef, useEffect } from "react";
import {
  Mic,
  MicOff,
  Upload,
  Play,
  Pause,
  Download,
  RefreshCw,
  Volume2,
  Music,
  Image as ImageIcon,
  Languages,
  Wand2,
  AudioWaveform,
  Plus,
  Trash2,
  Sparkles
} from "lucide-react";
import { Project } from "../types";

// Tiny 0.05s silent WAV used to synchronously unlock mobile Chrome / iOS Safari audio before async fetches
const SILENT_WAV_DATA_URI =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

function unlockAudioElement(el: HTMLAudioElement | null) {
  if (!el) return;
  try {
    el.muted = true;
    el.src = SILENT_WAV_DATA_URI;
    const p = el.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        el.pause();
        el.muted = false;
      }).catch(() => {
        el.muted = false;
      });
    } else {
      el.muted = false;
    }
  } catch {
    el.muted = false;
  }
}

// Shared Float32 -> 16-bit PCM WAV Blob builder
function audioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels = 1;
  const sampleRate = buffer.sampleRate;
  const channelData = buffer.getChannelData(0);
  const dataSize = channelData.length * 2;
  const arrayBuffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(arrayBuffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < channelData.length; i++) {
    const s = Math.max(-1, Math.min(1, channelData[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([arrayBuffer], { type: "audio/wav" });
}

// Granular pitch shifter for Voice Changer
function pitchShiftBuffer(
  ctx: BaseAudioContext,
  input: AudioBuffer,
  pitchRatio: number,
  speedRatio = 1.0
): AudioBuffer {
  const sr = input.sampleRate;
  const inLen = input.length;
  const effSpeed = Math.min(1.35, Math.max(0.75, speedRatio));
  const outLen = Math.max(1, Math.floor(inLen / effSpeed));
  const outBuf = ctx.createBuffer(1, outLen, sr);
  const inData = input.getChannelData(0);
  const outData = outBuf.getChannelData(0);

  const grain = Math.floor(sr * 0.032);
  const hop = Math.floor(grain * 0.5);
  const win = new Float32Array(grain);
  for (let i = 0; i < grain; i++) {
    win[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (grain - 1)));
  }

  const effPitch = Math.min(2.0, Math.max(0.45, pitchRatio));
  let outPos = 0;
  let inPos = 0;

  while (outPos + grain < outLen && inPos + grain * effPitch < inLen) {
    for (let i = 0; i < grain; i++) {
      const idx = inPos + i * effPitch;
      const fl = Math.floor(idx);
      const cl = Math.min(inLen - 1, fl + 1);
      const frac = idx - fl;
      const sample = (1 - frac) * inData[fl] + frac * inData[cl];
      outData[outPos + i] += sample * win[i];
    }
    outPos += hop;
    inPos += hop * effSpeed;
  }

  return outBuf;
}

function downloadBlobUrl(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// Convert any SVG / data URL image to crisp 1280x720 PNG for reliable download on mobile & desktop
async function downloadImageAsPng(url: string, filename: string) {
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("Image load failed"));
      img.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth || 1280;
    canvas.height = img.naturalHeight || 720;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      downloadBlobUrl(url, filename);
      return;
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) {
        downloadBlobUrl(url, filename);
        return;
      }
      const blobUrl = URL.createObjectURL(blob);
      downloadBlobUrl(blobUrl, filename.replace(/\.\w+$/, ".png"));
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    }, "image/png");
  } catch {
    downloadBlobUrl(url, filename);
  }
}

// ==========================================
// 1. VOICE ISOLATOR TOOL
// ==========================================
export function VoiceIsolatorTool() {
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [sourceName, setSourceName] = useState<string>("");
  const [isolatedUrl, setIsolatedUrl] = useState<string | null>(null);
  const [noiseGateLevel, setNoiseGateLevel] = useState<number>(0.025);
  const [vocalBoost, setVocalBoost] = useState<number>(5);
  const [isRecording, setIsRecording] = useState(false);
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const isolatedAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrl?.startsWith("blob:")) URL.revokeObjectURL(sourceUrl);
      if (isolatedUrl?.startsWith("blob:")) URL.revokeObjectURL(isolatedUrl);
    };
  }, [sourceUrl, isolatedUrl]);

  const handleFileChange = (file?: File) => {
    if (!file) return;
    if (sourceUrl?.startsWith("blob:")) URL.revokeObjectURL(sourceUrl);
    setSourceUrl(URL.createObjectURL(file));
    setSourceName(file.name);
    setIsolatedUrl(null);
    setNotice("অডিও ফাইল লোড হয়েছে। এখন 'Isolate Voice' বাটনে ট্যাপ করুন।");
  };

  // 1-Tap Demo Noisy Audio loader (works without mic or uploaded files!)
  const handleLoadDemoNoisyVoice = async () => {
    setIsLoadingDemo(true);
    setNotice("ডেমো নয়েজি ভয়েস তৈরি হচ্ছে...");
    let ctx: AudioContext | null = null;
    try {
      const res = await fetch("/api/generate-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voiceId: "kore-news-anchor-female",
          geminiVoice: "Kore",
          gender: "female",
          text: "নমস্কার! এই অডিওতে ব্যাকগ্রাউন্ড নয়েজ আছে। ভয়েস আইসোলেটর দিয়ে এক ক্লিকে শব্দ পরিষ্কার করুন।",
          language: "bn"
        })
      });
      const data = await res.json();
      const rawUrl = data.audioUrl || (data.base64Audio ? `data:${data.mimeType || "audio/wav"};base64,${data.base64Audio}` : null);
      if (!rawUrl) throw new Error("Demo audio failed");

      const ab = await (await fetch(rawUrl)).arrayBuffer();
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      ctx = new AudioCtx();
      const decoded = await ctx.decodeAudioData(ab.slice(0));

      // Mix synthetic 60Hz hum + room hiss so the before/after cleanup is unmistakably audible
      const noisyBuf = ctx.createBuffer(1, decoded.length, decoded.sampleRate);
      const inData = decoded.getChannelData(0);
      const outData = noisyBuf.getChannelData(0);
      for (let i = 0; i < decoded.length; i++) {
        const t = i / decoded.sampleRate;
        const hum = 0.045 * Math.sin(2 * Math.PI * 60 * t) + 0.025 * Math.sin(2 * Math.PI * 120 * t);
        const hiss = (Math.random() * 2 - 1) * 0.032;
        outData[i] = Math.max(-0.98, Math.min(0.98, inData[i] * 0.85 + hum + hiss));
      }

      const wavBlob = audioBufferToWavBlob(noisyBuf);
      if (sourceUrl?.startsWith("blob:")) URL.revokeObjectURL(sourceUrl);
      setSourceUrl(URL.createObjectURL(wavBlob));
      setSourceName("Demo Noisy Recording (With Room Hum).wav");
      setIsolatedUrl(null);
      setNotice("ডেমো নয়েজি অডিও লোড হয়েছে! এখন 'Isolate Voice' বাটনে ক্লিক করে নয়েজ রিমুভ করুন।");
    } catch {
      setNotice("ডেমো অডিও লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করুন অথবা ফাইল আপলোড করুন।");
    } finally {
      if (ctx && ctx.state !== "closed") ctx.close().catch(() => {});
      setIsLoadingDemo(false);
    }
  };

  const toggleRecord = async () => {
    if (isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        if (sourceUrl?.startsWith("blob:")) URL.revokeObjectURL(sourceUrl);
        setSourceUrl(URL.createObjectURL(blob));
        setSourceName("Recorded Voice Clip.webm");
        setIsolatedUrl(null);
        setNotice("রেকর্ডিং সম্পন্ন হয়েছে! এখন 'Isolate Voice' বাটনে ট্যাপ করুন।");
        stream.getTracks().forEach(t => t.stop());
      };
      mr.start();
      mediaRecorderRef.current = mr;
      setIsRecording(true);
      setNotice("রেকর্ডিং চলছে... কথা শেষ হলে আবার ট্যাপ করুন।");
    } catch {
      setNotice("মাইক্রোফোন অনুমতি পাওয়া যায়নি। 'ডেমো নয়েজি অডিও লোড করুন' অথবা ফাইল আপলোড করুন।");
    }
  };

  const handleIsolate = async () => {
    if (!sourceUrl) {
      setNotice("প্রথমে 'ডেমো নয়েজি অডিও লোড করুন' বাটনে ট্যাপ করুন অথবা একটি অডিও ফাইল আপলোড করুন।");
      return;
    }
    unlockAudioElement(isolatedAudioRef.current);
    setIsProcessing(true);
    setNotice("ব্যাকগ্রাউন্ড নয়েজ রিমুভ হচ্ছে...");
    let ctx: AudioContext | null = null;
    try {
      const res = await fetch(sourceUrl);
      const ab = await res.arrayBuffer();
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      ctx = new AudioCtx();
      const decoded = await ctx.decodeAudioData(ab.slice(0));

      const offline = new OfflineAudioContext(1, decoded.length, decoded.sampleRate);
      const src = offline.createBufferSource();
      src.buffer = decoded;

      // Remove low rumble (<145Hz), 60Hz/120Hz hum, and harsh hiss (>4800Hz); boost vocal presence
      const hp = offline.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 145;

      const notch60 = offline.createBiquadFilter();
      notch60.type = "notch";
      notch60.frequency.value = 60;
      notch60.Q.value = 4;

      const notch120 = offline.createBiquadFilter();
      notch120.type = "notch";
      notch120.frequency.value = 120;
      notch120.Q.value = 4;

      const lp = offline.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 4800;

      const clarity = offline.createBiquadFilter();
      clarity.type = "peaking";
      clarity.frequency.value = 1900;
      clarity.gain.value = vocalBoost;
      clarity.Q.value = 1.1;

      const comp = offline.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 4;

      src.connect(hp);
      hp.connect(notch60);
      notch60.connect(notch120);
      notch120.connect(lp);
      lp.connect(clarity);
      clarity.connect(comp);
      comp.connect(offline.destination);
      src.start(0);

      const rendered = await offline.startRendering();
      const data = rendered.getChannelData(0);
      const gate = noiseGateLevel;
      let env = 0;
      for (let i = 0; i < data.length; i++) {
        const abs = Math.abs(data[i]);
        env = abs > env ? env * 0.8 + abs * 0.2 : env * 0.996 + abs * 0.004;
        if (env < gate) {
          data[i] *= Math.max(0.02, env / Math.max(0.001, gate));
        }
      }

      const wavBlob = audioBufferToWavBlob(rendered);
      const nextUrl = URL.createObjectURL(wavBlob);
      if (isolatedUrl?.startsWith("blob:")) URL.revokeObjectURL(isolatedUrl);
      setIsolatedUrl(nextUrl);
      setNotice("✅ ব্যাকগ্রাউন্ড নয়েজ সরিয়ে ক্লিয়ার ভয়েস আলাদা করা হয়েছে! নিচে প্লে করে তুলনা করুন।");
      setTimeout(() => {
        if (isolatedAudioRef.current) {
          isolatedAudioRef.current.src = nextUrl;
          isolatedAudioRef.current.play().catch(() => {});
        }
      }, 80);
    } catch {
      setNotice("অডিও প্রসেস করা যায়নি। ডেমো অডিও অথবা বৈধ MP3/WAV ফাইল চেষ্টা করুন।");
    } finally {
      if (ctx && ctx.state !== "closed") ctx.close().catch(() => {});
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-bold font-display text-white">Voice Isolator</h2>
        <p className="text-sm text-zinc-400">যেকোনো অডিও বা রেকর্ডিং থেকে ব্যাকগ্রাউন্ড নয়েজ কমিয়ে স্পষ্ট মানুষের কণ্ঠ আলাদা করুন।</p>
      </div>

      {/* 1-Tap Instant Demo Button */}
      <button
        type="button"
        disabled={isLoadingDemo}
        onClick={handleLoadDemoNoisyVoice}
        className="w-full min-h-[48px] rounded-2xl bg-[#A964A9] hover:bg-[#b873b8] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
      >
        {isLoadingDemo ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
        <span>{isLoadingDemo ? "ডেমো নয়েজি অডিও তৈরি হচ্ছে..." : "🎙️ ডেমো নয়েজি অডিও লোড করুন (১ ক্লিকে টেস্ট)"}</span>
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="min-h-[100px] rounded-2xl bg-[#1A1A1D] border border-white/[0.08] hover:border-white/20 p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors">
          <Upload className="w-5 h-5 text-[#C07DC0]" />
          <span className="text-sm font-semibold text-white text-center truncate max-w-full">{sourceName || "অডিও ফাইল আপলোড করুন"}</span>
          <span className="text-xs text-zinc-400">MP3, WAV, M4A, WebM</span>
          <input type="file" accept="audio/*" className="hidden" onChange={(e) => handleFileChange(e.target.files?.[0])} />
        </label>

        <button
          type="button"
          onClick={toggleRecord}
          className={`min-h-[100px] rounded-2xl border p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            isRecording
              ? "bg-rose-950/50 border-rose-500 text-white"
              : "bg-[#1A1A1D] border-white/[0.08] hover:border-white/20 text-white"
          }`}
        >
          {isRecording ? <MicOff className="w-5 h-5 text-rose-400" /> : <Mic className="w-5 h-5 text-[#C07DC0]" />}
          <span className="text-sm font-semibold">{isRecording ? "রেকর্ডিং বন্ধ করুন" : "মাইক্রোফোনে রেকর্ড করুন"}</span>
          <span className="text-xs text-zinc-400">{isRecording ? "কথা বলুন..." : "তাৎক্ষণিক ভয়েস ক্লিনআপ"}</span>
        </button>
      </div>

      <div className="rounded-2xl bg-[#1A1A1D] border border-white/[0.06] p-5 space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-zinc-300">
            <span>Noise Suppression Gate</span>
            <span className="font-mono tabular-nums">{Math.round(noiseGateLevel * 1000)}%</span>
          </div>
          <input
            type="range"
            min="0.005"
            max="0.08"
            step="0.005"
            value={noiseGateLevel}
            onChange={(e) => setNoiseGateLevel(parseFloat(e.target.value))}
            className="w-full accent-[#A964A9] cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-zinc-300">
            <span>Vocal Clarity Boost</span>
            <span className="font-mono tabular-nums">+{vocalBoost} dB</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="1"
            value={vocalBoost}
            onChange={(e) => setVocalBoost(parseInt(e.target.value, 10))}
            className="w-full accent-[#A964A9] cursor-pointer"
          />
        </div>

        <button
          type="button"
          disabled={isProcessing}
          onClick={handleIsolate}
          className="w-full min-h-[48px] rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-200 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          {isProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <AudioWaveform className="w-4 h-4" />}
          <span>{isProcessing ? "নয়েজ রিমুভ হচ্ছে..." : "Isolate Voice (ভয়েস আলাদা করুন)"}</span>
        </button>
      </div>

      {notice && (
        <div className="text-xs text-zinc-200 bg-[#1A1A1D] border border-white/15 rounded-xl px-4 py-3">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sourceUrl && (
          <div className="rounded-2xl bg-[#1A1A1D] border border-white/[0.06] p-4 space-y-2.5">
            <div className="text-xs font-semibold text-zinc-400">Original Noisy Audio</div>
            <audio src={sourceUrl} controls className="w-full h-10" />
          </div>
        )}
        <div className={`rounded-2xl bg-[#1A1A1D] border border-[#A964A9]/60 p-4 space-y-2.5 ${isolatedUrl ? "block" : "hidden"}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white">Isolated Clean Voice</span>
            {isolatedUrl && (
              <button
                type="button"
                onClick={() => downloadBlobUrl(isolatedUrl, `isolated_voice_${Date.now()}.wav`)}
                className="text-xs font-semibold text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> WAV
              </button>
            )}
          </div>
          <audio ref={isolatedAudioRef} src={isolatedUrl || undefined} controls className="w-full h-10" />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. VOICE CHANGER TOOL
// ==========================================
const CHANGER_PRESETS = [
  { id: "deep_bass", label: "Deep Cinematic Bass", bn: "গভীর সিনেমাটিক পুরুষ", pitch: 0.72, speed: 0.94, robot: false, bass: 7, geminiVoice: "Alnilam", gender: "male" },
  { id: "child", label: "Playful Child", bn: "শিশু কণ্ঠ", pitch: 1.38, speed: 1.06, robot: false, bass: -4, geminiVoice: "Leda", gender: "female" },
  { id: "grandfather", label: "Wise Grandfather", bn: "প্রবীণ দাদু", pitch: 0.78, speed: 0.86, robot: false, bass: 5, geminiVoice: "Algenib", gender: "male" },
  { id: "anime", label: "Cute Anime", bn: "অ্যানিমে ক্যারেক্টার", pitch: 1.28, speed: 1.1, robot: false, bass: -3, geminiVoice: "Leda", gender: "female" },
  { id: "robot", label: "Cyberpunk AI Robot", bn: "এআই রোবট", pitch: 0.92, speed: 0.98, robot: true, bass: 0, geminiVoice: "Iapetus", gender: "male" },
  { id: "female_bright", label: "Bright Female Host", bn: "উজ্জ্বল নারী কণ্ঠ", pitch: 1.18, speed: 1.02, robot: false, bass: -2, geminiVoice: "Zephyr", gender: "female" },
  { id: "radio_dj", label: "FM Radio Host", bn: "রেডিও জকি", pitch: 0.88, speed: 1.04, robot: false, bass: 4, geminiVoice: "Achird", gender: "male" },
  { id: "villain", label: "Dark Thriller Villain", bn: "থ্রিলার ভিলেন", pitch: 0.65, speed: 0.9, robot: false, bass: 8, geminiVoice: "Charon", gender: "male" }
];

export function VoiceChangerTool() {
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [sourceName, setSourceName] = useState("");
  const [quickText, setQuickText] = useState("নমস্কার! দেখুন ভয়েস চেঞ্জার দিয়ে আমার কণ্ঠ কতটা বদলে গেছে।");
  const [selectedPreset, setSelectedPreset] = useState(CHANGER_PRESETS[0].id);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isTransforming, setIsTransforming] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const mrRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const outputAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrl?.startsWith("blob:")) URL.revokeObjectURL(sourceUrl);
      if (outputUrl?.startsWith("blob:")) URL.revokeObjectURL(outputUrl);
    };
  }, [sourceUrl, outputUrl]);

  const toggleRecord = async () => {
    if (isRecording && mrRef.current) {
      mrRef.current.stop();
      setIsRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        if (sourceUrl?.startsWith("blob:")) URL.revokeObjectURL(sourceUrl);
        setSourceUrl(URL.createObjectURL(blob));
        setSourceName("My Recording.webm");
        setOutputUrl(null);
        setNotice("রেকর্ডিং সম্পন্ন! এখন নিচে ক্যারেক্টার বেছে 'Transform Voice' ক্লিক করুন।");
        stream.getTracks().forEach(t => t.stop());
      };
      mr.start();
      mrRef.current = mr;
      setIsRecording(true);
      setNotice("রেকর্ডিং চলছে... কথা শেষ হলে আবার ট্যাপ করুন।");
    } catch {
      setNotice("মাইক্রোফোন অনুমতি পাওয়া যায়নি। চিন্তা নেই — নিচের টেক্সট লিখেই সরাসরি Transform Voice ক্লিক করুন!");
    }
  };

  const handleTransform = async () => {
    const preset = CHANGER_PRESETS.find(p => p.id === selectedPreset) || CHANGER_PRESETS[0];
    unlockAudioElement(outputAudioRef.current);
    setIsTransforming(true);
    setNotice(`"${preset.bn}" স্টাইলে ভয়েস রূপান্তর হচ্ছে...`);

    let ctx: AudioContext | null = null;
    try {
      let audioFetchUrl = sourceUrl;

      // If no uploaded/recorded clip, synthesize from quickText so Voice Changer ALWAYS works in 1 click!
      if (!audioFetchUrl) {
        const textToUse = quickText.trim() || "নমস্কার! দেখুন ভয়েস চেঞ্জার দিয়ে আমার কণ্ঠ কতটা বদলে গেছে।";
        const ttsRes = await fetch("/api/generate-voice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            voiceId: preset.id,
            geminiVoice: preset.geminiVoice,
            gender: preset.gender,
            voiceName: preset.label,
            text: textToUse,
            language: /[\u0980-\u09FF]/.test(textToUse) ? "bn" : "en"
          })
        });
        const ttsData = await ttsRes.json();
        audioFetchUrl = ttsData.audioUrl || (ttsData.base64Audio ? `data:${ttsData.mimeType || "audio/wav"};base64,${ttsData.base64Audio}` : null);
        if (!audioFetchUrl) throw new Error("Voice synthesis failed");
      }

      const ab = await (await fetch(audioFetchUrl)).arrayBuffer();
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      ctx = new AudioCtx();
      const decoded = await ctx.decodeAudioData(ab.slice(0));
      const shifted = pitchShiftBuffer(ctx, decoded, preset.pitch, preset.speed);

      if (preset.robot) {
        const ch = shifted.getChannelData(0);
        for (let i = 0; i < ch.length; i++) {
          ch[i] *= 0.55 + 0.45 * Math.sin((2 * Math.PI * 58 * i) / shifted.sampleRate);
        }
      }

      const offline = new OfflineAudioContext(1, shifted.length, shifted.sampleRate);
      const src = offline.createBufferSource();
      src.buffer = shifted;

      const ls = offline.createBiquadFilter();
      ls.type = "lowshelf";
      ls.frequency.value = 140;
      ls.gain.value = preset.bass;

      const comp = offline.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.ratio.value = 4;

      src.connect(ls);
      ls.connect(comp);
      comp.connect(offline.destination);
      src.start(0);

      const rendered = await offline.startRendering();
      const wavBlob = audioBufferToWavBlob(rendered);
      const nextUrl = URL.createObjectURL(wavBlob);
      if (outputUrl?.startsWith("blob:")) URL.revokeObjectURL(outputUrl);
      setOutputUrl(nextUrl);
      setNotice(`✅ "${preset.label}" (${preset.bn}) স্টাইলে ভয়েস রূপান্তর সম্পন্ন!`);
      setTimeout(() => {
        if (outputAudioRef.current) {
          outputAudioRef.current.src = nextUrl;
          outputAudioRef.current.play().catch(() => {});
        }
      }, 80);
    } catch {
      setNotice("ভয়েস পরিবর্তন করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      if (ctx && ctx.state !== "closed") ctx.close().catch(() => {});
      setIsTransforming(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-bold font-display text-white">Voice Changer</h2>
        <p className="text-sm text-zinc-400">নিজের ভয়েস রেকর্ড/আপলোড করুন অথবা সরাসরি টেক্সট লিখে ভিন্ন ক্যারেক্টারের কণ্ঠে রূপান্তর করুন।</p>
      </div>

      {/* Quick Text Input so Voice Changer works immediately without mic/file */}
      <div className="rounded-2xl bg-[#1A1A1D] border border-white/[0.06] p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-semibold text-zinc-300">ডায়ালগ লিখুন (অথবা নিচে অডিও রেকর্ড/আপলোড করুন)</label>
          {sourceUrl && (
            <button
              type="button"
              onClick={() => {
                if (sourceUrl.startsWith("blob:")) URL.revokeObjectURL(sourceUrl);
                setSourceUrl(null);
                setSourceName("");
              }}
              className="text-[11px] text-rose-400 hover:underline cursor-pointer"
            >
              আপলোড করা ফাইল সরান
            </button>
          )}
        </div>
        <textarea
          rows={2}
          value={quickText}
          onChange={(e) => setQuickText(e.target.value)}
          placeholder="এখানে বাংলা বা ইংরেজি কথা লিখুন..."
          className="w-full rounded-xl bg-[#0E0E10] border border-white/[0.08] p-3 text-sm text-white outline-none focus:border-white/30 resize-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={toggleRecord}
          className={`min-h-[88px] rounded-2xl border p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            isRecording ? "bg-rose-950/50 border-rose-500 text-white" : "bg-[#1A1A1D] border-white/[0.08] hover:border-white/20 text-white"
          }`}
        >
          {isRecording ? <MicOff className="w-5 h-5 text-rose-400" /> : <Mic className="w-5 h-5 text-[#82B694]" />}
          <span className="text-sm font-semibold">{isRecording ? "রেকর্ডিং বন্ধ করুন" : "মাইকে রেকর্ড করুন"}</span>
          <span className="text-xs text-zinc-400 truncate max-w-full">{sourceName || "ঐচ্ছিক (অথবা উপরের টেক্সট ব্যবহার হবে)"}</span>
        </button>

        <label className="min-h-[88px] rounded-2xl bg-[#1A1A1D] border border-white/[0.08] hover:border-white/20 p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors">
          <Upload className="w-5 h-5 text-[#82B694]" />
          <span className="text-sm font-semibold text-white">অডিও আপলোড করুন</span>
          <span className="text-xs text-zinc-400">MP3 / WAV / M4A</span>
          <input
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              if (sourceUrl?.startsWith("blob:")) URL.revokeObjectURL(sourceUrl);
              setSourceUrl(URL.createObjectURL(f));
              setSourceName(f.name);
              setOutputUrl(null);
              setNotice(`"${f.name}" লোড হয়েছে। এখন Transform Voice ক্লিক করুন।`);
            }}
          />
        </label>
      </div>

      <div className="space-y-3">
        <div className="text-xs font-semibold text-zinc-400">Target Voice Character (কণ্ঠের ধরন)</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {CHANGER_PRESETS.map(p => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPreset(p.id)}
              className={`min-h-[64px] rounded-2xl border p-3 text-left transition-colors cursor-pointer ${
                selectedPreset === p.id
                  ? "bg-white text-black border-white font-semibold"
                  : "bg-[#1A1A1D] text-zinc-200 border-white/[0.06] hover:border-white/20"
              }`}
            >
              <div className="text-xs font-semibold leading-snug">{p.label}</div>
              <div className={`text-[11px] mt-0.5 ${selectedPreset === p.id ? "text-zinc-700" : "text-zinc-400"}`}>{p.bn}</div>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        disabled={isTransforming}
        onClick={handleTransform}
        className="w-full min-h-[48px] rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-200 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
      >
        {isTransforming ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
        <span>{isTransforming ? "রূপান্তর হচ্ছে..." : "Transform Voice (ভয়েস পরিবর্তন করুন)"}</span>
      </button>

      {notice && <div className="text-xs text-zinc-200 bg-[#1A1A1D] border border-white/15 rounded-xl px-4 py-3">{notice}</div>}

      <div className={`rounded-2xl bg-[#1A1A1D] border border-[#82B694]/60 p-4 space-y-3 ${outputUrl ? "block" : "hidden"}`}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-white">Transformed Voice Ready</span>
          {outputUrl && (
            <button
              type="button"
              onClick={() => downloadBlobUrl(outputUrl, `voice_changer_${selectedPreset}_${Date.now()}.wav`)}
              className="px-3.5 py-2 rounded-xl bg-white text-black text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Download WAV
            </button>
          )}
        </div>
        <audio ref={outputAudioRef} src={outputUrl || undefined} controls className="w-full h-10" />
      </div>
    </div>
  );
}

// ==========================================
// 3. MUSIC GENERATION TOOL
// ==========================================
const MUSIC_STYLES = [
  { id: "cinematic", label: "Cinematic Orchestra", bn: "সিনেমাটিক আবহ", bpm: 90 },
  { id: "lofi", label: "Lo-Fi Chill Piano", bn: "সফট পিয়ানো লফাই", bpm: 78 },
  { id: "news", label: "News Broadcast Pulse", bn: "নিউজ বুলেটিন থিম", bpm: 120 },
  { id: "meditation", label: "Ambient Meditation", bn: "শান্ত মেডিটেশন", bpm: 64 },
  { id: "vlog", label: "Upbeat Acoustic Vlog", bn: "ভ্লগ ও রিলস বিট", bpm: 112 },
  { id: "synthwave", label: "Midnight Synthwave", bn: "সিন্থওয়েভ নাইট", bpm: 105 }
] as const;

export function MusicGenerationTool() {
  const [prompt, setPrompt] = useState("Warm cinematic background score for storytelling");
  const [styleId, setStyleId] = useState<(typeof MUSIC_STYLES)[number]["id"]>("lofi");
  const [durationSec, setDurationSec] = useState<number>(15);
  const [bpm, setBpm] = useState<number>(84);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const musicAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioUrl?.startsWith("blob:")) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const handleGenerateMusic = async () => {
    unlockAudioElement(musicAudioRef.current);
    setIsGenerating(true);
    setNotice("ব্যাকগ্রাউন্ড মিউজিক রেন্ডার হচ্ছে...");
    try {
      const sampleRate = 24000;
      const numSamples = sampleRate * durationSec;
      const offline = new OfflineAudioContext(1, numSamples, sampleRate);
      const buf = offline.createBuffer(1, numSamples, sampleRate);
      const ch = buf.getChannelData(0);

      const beatDur = 60 / bpm;
      const chords: Record<string, number[][]> = {
        cinematic: [[130.81, 196.0, 261.63, 329.63], [110.0, 164.81, 220.0, 261.63], [174.61, 220.0, 261.63, 349.23], [146.83, 220.0, 293.66, 349.23]],
        lofi: [[261.63, 329.63, 392.0, 493.88], [220.0, 261.63, 329.63, 392.0], [174.61, 220.0, 261.63, 329.63], [196.0, 246.94, 293.66, 392.0]],
        news: [[146.83, 220.0, 293.66], [164.81, 246.94, 329.63], [130.81, 196.0, 261.63], [146.83, 220.0, 293.66]],
        meditation: [[110.0, 164.81, 220.0, 329.63], [98.0, 146.83, 196.0, 293.66]],
        vlog: [[293.66, 369.99, 440.0], [246.94, 293.66, 369.99], [196.0, 246.94, 293.66], [220.0, 277.18, 329.63]],
        synthwave: [[110.0, 220.0, 261.63, 329.63], [87.31, 174.61, 220.0, 261.63], [130.81, 261.63, 329.63, 392.0], [98.0, 196.0, 246.94, 293.66]]
      };
      const prog = chords[styleId] || chords.lofi;

      for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        const barIdx = Math.floor(t / (beatDur * 4)) % prog.length;
        const chord = prog[barIdx];
        const beatPhase = (t % beatDur) / beatDur;
        const barPhase = (t % (beatDur * 4)) / (beatDur * 4);

        let pad = 0;
        for (let k = 0; k < chord.length; k++) {
          const f = chord[k];
          const env = styleId === "meditation" ? 0.65 + 0.35 * Math.sin(2 * Math.PI * 0.15 * t) : Math.exp(-1.1 * barPhase);
          pad += Math.sin(2 * Math.PI * f * t) * env * (0.22 / chord.length);
        }

        const arpNote = chord[Math.floor((t / (beatDur / 2)) % chord.length)] * 2;
        const arpEnv = Math.exp(-5 * ((t % (beatDur / 2)) / (beatDur / 2)));
        const arp = styleId === "meditation" ? 0 : Math.sin(2 * Math.PI * arpNote * t) * arpEnv * 0.12;

        const kick = (styleId === "news" || styleId === "vlog" || styleId === "synthwave")
          ? Math.sin(2 * Math.PI * (55 + 65 * Math.exp(-14 * beatPhase)) * beatPhase) * Math.exp(-9 * beatPhase) * 0.25
          : 0;

        const fadeIn = Math.min(1, t / 0.8);
        const fadeOut = Math.min(1, (durationSec - t) / 1.2);
        ch[i] = Math.max(-0.95, Math.min(0.95, (pad + arp + kick) * fadeIn * fadeOut * 1.4));
      }

      const wavBlob = audioBufferToWavBlob(buf);
      const nextUrl = URL.createObjectURL(wavBlob);
      if (audioUrl?.startsWith("blob:")) URL.revokeObjectURL(audioUrl);
      setAudioUrl(nextUrl);
      setNotice(`✅ ${durationSec} সেকেন্ডের মিউজিক ট্র্যাক তৈরি হয়ে গেছে!`);
      setTimeout(() => {
        if (musicAudioRef.current) {
          musicAudioRef.current.src = nextUrl;
          musicAudioRef.current.play().catch(() => {});
        }
      }, 60);
    } catch {
      setNotice("মিউজিক তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-bold font-display text-white">Music Generation</h2>
        <p className="text-sm text-zinc-400">ভিডিও, পডকাস্ট ও ভয়েসওভারের জন্য রয়্যালটি-ফ্রি ব্যাকগ্রাউন্ড মিউজিক তৈরি করুন।</p>
      </div>

      <div className="rounded-2xl bg-[#1A1A1D] border border-white/[0.06] p-5 space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-400">Music Prompt / Mood</label>
          <textarea
            rows={2}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the mood, instruments, or scene..."
            className="w-full rounded-xl bg-[#0E0E10] border border-white/[0.08] p-3 text-sm text-white outline-none focus:border-white/30 resize-none"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {MUSIC_STYLES.map(st => (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                setStyleId(st.id);
                setBpm(st.bpm);
              }}
              className={`min-h-[56px] rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                styleId === st.id
                  ? "bg-white text-black border-white"
                  : "bg-[#111113] text-zinc-200 border-white/[0.06] hover:border-white/20"
              }`}
            >
              <div className="text-xs font-semibold">{st.label}</div>
              <div className={`text-[11px] ${styleId === st.id ? "text-zinc-600" : "text-zinc-400"}`}>{st.bn}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-zinc-300">
              <span>Duration</span>
              <span className="font-mono tabular-nums">{durationSec}s</span>
            </div>
            <div className="flex gap-2">
              {[10, 15, 25].map(sec => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setDurationSec(sec)}
                  className={`flex-1 min-h-[40px] rounded-xl text-xs font-semibold cursor-pointer ${
                    durationSec === sec ? "bg-[#F46A56] text-white" : "bg-[#111113] text-zinc-400 hover:text-white"
                  }`}
                >
                  {sec}s
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-zinc-300">
              <span>Tempo (BPM)</span>
              <span className="font-mono tabular-nums">{bpm} BPM</span>
            </div>
            <input
              type="range"
              min="60"
              max="140"
              value={bpm}
              onChange={(e) => setBpm(parseInt(e.target.value, 10))}
              className="w-full accent-[#F46A56] cursor-pointer mt-2"
            />
          </div>
        </div>

        <button
          type="button"
          disabled={isGenerating}
          onClick={handleGenerateMusic}
          className="w-full min-h-[48px] rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Music className="w-4 h-4" />}
          <span>{isGenerating ? "মিউজিক তৈরি হচ্ছে..." : "Generate Music Track (মিউজিক তৈরি করুন)"}</span>
        </button>
      </div>

      {notice && <div className="text-xs text-zinc-200 bg-[#1A1A1D] border border-white/15 rounded-xl px-4 py-3">{notice}</div>}

      <div className={`rounded-2xl bg-[#1A1A1D] border border-[#F46A56]/60 p-4 space-y-3 ${audioUrl ? "block" : "hidden"}`}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-white">Generated Music Ready ({durationSec}s)</span>
          {audioUrl && (
            <button
              type="button"
              onClick={() => downloadBlobUrl(audioUrl, `music_${styleId}_${Date.now()}.wav`)}
              className="px-3.5 py-2 rounded-xl bg-white text-black text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Download WAV
            </button>
          )}
        </div>
        <audio ref={musicAudioRef} src={audioUrl || undefined} controls className="w-full h-10" />
      </div>
    </div>
  );
}

// ==========================================
// 4. IMAGE GENERATION TOOL
// ==========================================
const IMAGE_STYLES = ["Cinematic", "Photorealistic", "3D Render", "Anime Art", "Editorial", "Minimalist"];

export function ImageGenerationTool() {
  const [prompt, setPrompt] = useState("সোনালী বিকেলে ঢাকার বুড়িগঙ্গা নদীতে পালতোলা নৌকা ও সূর্যাস্তের আলো");
  const [preset, setPreset] = useState("Cinematic");
  const [isGenerating, setIsGenerating] = useState(false);
  const [images, setImages] = useState<Array<{ url: string; prompt: string; style: string }>>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim(), preset })
      });
      const data = await res.json();
      if (!res.ok || !data.imageUrl) throw new Error(data.error || "Failed to generate image");
      setImages(prev => [{ url: data.imageUrl, prompt: prompt.trim(), style: preset }, ...prev]);
    } catch (err: any) {
      setError(err.message || "ছবি তৈরি করা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-bold font-display text-white">Image Generation</h2>
        <p className="text-sm text-zinc-400">যেকোনো বাংলা বা ইংরেজি বর্ণনা লিখে মুহূর্তেই কাস্টম হাই-রেজোলিউশন আর্টওয়ার্ক তৈরি ও PNG ডাউনলোড করুন।</p>
      </div>

      <form onSubmit={handleGenerate} className="rounded-2xl bg-[#1A1A1D] border border-white/[0.06] p-5 space-y-4">
        <textarea
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="আপনি কী ধরনের ছবি তৈরি করতে চান তা লিখুন..."
          className="w-full rounded-xl bg-[#0E0E10] border border-white/[0.08] p-3.5 text-sm text-white outline-none focus:border-white/30 resize-none"
        />

        <div className="flex flex-wrap gap-2">
          {IMAGE_STYLES.map(st => (
            <button
              key={st}
              type="button"
              onClick={() => setPreset(st)}
              className={`min-h-[36px] px-3.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                preset === st ? "bg-[#89BFC9] text-black" : "bg-[#111113] text-zinc-300 hover:text-white"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={isGenerating || !prompt.trim()}
          className="w-full min-h-[48px] rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-200 disabled:opacity-40 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
          <span>{isGenerating ? "ছবি তৈরি হচ্ছে..." : "Generate Image (ছবি তৈরি করুন)"}</span>
        </button>
      </form>

      {error && <div className="text-xs text-rose-300 bg-rose-950/40 border border-rose-500/30 rounded-xl px-4 py-3">{error}</div>}

      {images.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {images.map((img, i) => (
            <div key={i} className="rounded-2xl bg-[#1A1A1D] border border-white/[0.06] overflow-hidden">
              <div className="aspect-video bg-[#111113]">
                <img src={img.url} alt={img.prompt} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#89BFC9]">{img.style}</div>
                  <p className="text-xs text-zinc-300 truncate">{img.prompt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => downloadImageAsPng(img.url, `studio_image_${Date.now()}.png`)}
                  className="shrink-0 px-3 py-2 rounded-lg bg-white text-black text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Save PNG
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ==========================================
// 5. ADD CAPTIONS TO VIDEO TOOL
// ==========================================
export function AddCaptionsTool({ project }: { project?: Project }) {
  const [captions, setCaptions] = useState<Array<{ id: number; start: string; end: string; text: string }>>(() => {
    if (project?.scenes?.length) {
      let t = 0;
      return project.scenes.slice(0, 6).map((sc, idx) => {
        const s = t;
        const e = t + (sc.duration || 5);
        t = e;
        const fmt = (sec: number) => `00:00:${String(sec % 60).padStart(2, "0")},000`;
        return { id: idx + 1, start: fmt(s), end: fmt(e), text: sc.subtitle || sc.voiceoverText };
      });
    }
    return [
      { id: 1, start: "00:00:00,000", end: "00:00:04,000", text: "স্বাগতম! আপনার ভিডিওতে স্মার্ট অটো ক্যাপশন যুক্ত করুন।" },
      { id: 2, start: "00:00:04,000", end: "00:00:08,000", text: "যেকোনো বাংলা ও ইংরেজি সাবটাইটেল এক ক্লিকে SRT ফরমেটে ডাউনলোড করুন।" }
    ];
  });
  const [captionStyle, setCaptionStyle] = useState<"social" | "classic" | "cinema">("social");
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const captionAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!isPlayingPreview || captions.length === 0) return;
    const timer = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % captions.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [isPlayingPreview, captions.length]);

  const handleReadCaption = async () => {
    const active = captions[activeIdx];
    if (!active?.text?.trim()) return;
    unlockAudioElement(captionAudioRef.current);
    setIsSpeaking(true);
    try {
      const res = await fetch("/api/generate-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voiceId: "kore-news-anchor-female",
          geminiVoice: "Kore",
          gender: "female",
          text: active.text,
          language: /[\u0980-\u09FF]/.test(active.text) ? "bn" : "en"
        })
      });
      const data = await res.json();
      const url = data.audioUrl || (data.base64Audio ? `data:${data.mimeType || "audio/wav"};base64,${data.base64Audio}` : null);
      if (url && captionAudioRef.current) {
        captionAudioRef.current.src = url;
        await captionAudioRef.current.play().catch(() => {});
      }
    } finally {
      setIsSpeaking(false);
    }
  };

  const exportSrt = () => {
    const content = captions
      .map((c, idx) => `${idx + 1}\n${c.start} --> ${c.end}\n${c.text}\n`)
      .join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    downloadBlobUrl(url, `captions_${Date.now()}.srt`);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      <audio ref={captionAudioRef} className="hidden" />
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold font-display text-white">Add Captions to Video</h2>
          <p className="text-sm text-zinc-400">ভিডিও সাবটাইটেল এডিট করুন, প্রিভিউ প্লে করুন এবং .SRT ফাইল এক্সপোর্ট করুন।</p>
        </div>
        <button
          type="button"
          onClick={exportSrt}
          className="min-h-[44px] px-4 rounded-xl bg-white text-black text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" /> Export SRT
        </button>
      </div>

      {/* Live Preview Frame */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-zinc-900 via-[#16161a] to-black border border-white/[0.08] flex flex-col justify-between p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono text-zinc-400 bg-black/50 px-2.5 py-1 rounded-lg">
            Line {activeIdx + 1} / {captions.length} · {captions[activeIdx]?.start || "00:00:00"}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlayingPreview(prev => !prev)}
              className="min-h-[36px] px-3 rounded-lg bg-white text-black text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {isPlayingPreview ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlayingPreview ? "Pause" : "Play Preview"}</span>
            </button>
            <button
              type="button"
              disabled={isSpeaking}
              onClick={handleReadCaption}
              className="min-h-[36px] px-3 rounded-lg bg-[#27272B] hover:bg-[#323238] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {isSpeaking ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>শুনুন</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center pb-1">
          <div
            className={`max-w-[92%] text-center transition-all ${
              captionStyle === "social"
                ? "bg-amber-400 text-black font-extrabold px-4 py-2 rounded-xl text-base sm:text-lg shadow-lg"
                : captionStyle === "cinema"
                ? "text-white font-medium tracking-wide text-base sm:text-lg drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
                : "bg-black/80 text-white px-4 py-2 rounded-lg text-sm sm:text-base"
            }`}
          >
            {captions[activeIdx]?.text || "Caption preview"}
          </div>
        </div>
      </div>

      {/* Caption Style Selector */}
      <div className="flex gap-2">
        {[
          { id: "social", label: "Bold Social" },
          { id: "classic", label: "Classic Box" },
          { id: "cinema", label: "Cinema Clean" }
        ].map(st => (
          <button
            key={st.id}
            type="button"
            onClick={() => setCaptionStyle(st.id as any)}
            className={`flex-1 min-h-[42px] rounded-xl text-xs font-semibold cursor-pointer ${
              captionStyle === st.id ? "bg-white text-black" : "bg-[#1A1A1D] text-zinc-300 border border-white/[0.06]"
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>

      {/* Caption Rows */}
      <div className="space-y-3">
        {captions.map((cap, idx) => (
          <div
            key={cap.id}
            onClick={() => setActiveIdx(idx)}
            className={`rounded-2xl bg-[#1A1A1D] border p-4 space-y-2.5 cursor-pointer ${
              activeIdx === idx ? "border-white/40" : "border-white/[0.06]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400">
              <span>#{idx + 1} · {cap.start} → {cap.end}</span>
              {captions.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCaptions(prev => prev.filter(c => c.id !== cap.id));
                    setActiveIdx(0);
                  }}
                  className="text-zinc-500 hover:text-rose-400 p-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <input
              type="text"
              value={cap.text}
              onChange={(e) => setCaptions(prev => prev.map(c => c.id === cap.id ? { ...c, text: e.target.value } : c))}
              className="w-full rounded-xl bg-[#0E0E10] border border-white/[0.08] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={() => {
            const nextSec = captions.length * 4;
            const fmt = (sec: number) => `00:00:${String(sec % 60).padStart(2, "0")},000`;
            setCaptions(prev => [...prev, { id: Date.now(), start: fmt(nextSec), end: fmt(nextSec + 4), text: "নতুন সাবটাইটেল লাইন..." }]);
          }}
          className="w-full min-h-[44px] rounded-xl bg-[#1A1A1D] border border-dashed border-white/20 text-xs font-semibold text-zinc-300 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Caption Line
        </button>
      </div>
    </div>
  );
}

// ==========================================
// 6. DUB VIDEO TOOL (Translation + Gemini 3.8 Multi-Voice TTS)
// ==========================================
const DUB_VOICES = [
  { id: "kore-news-anchor-female", geminiVoice: "Kore", gender: "female", label: "Kore — Female Anchor" },
  { id: "adam-cinematic-male", geminiVoice: "Alnilam", gender: "male", label: "Adam — Deep Cinematic Male" },
  { id: "puck-child-ad", geminiVoice: "Leda", gender: "female", label: "Leda — Child / Cartoon" },
  { id: "zephyr-wise-grandfather", geminiVoice: "Algenib", gender: "male", label: "Algenib — Wise Senior" },
  { id: "aoede-bedtime-storyteller", geminiVoice: "Aoede", gender: "female", label: "Aoede — Warm Storyteller" },
  { id: "fenrir-sports-commentator", geminiVoice: "Fenrir", gender: "male", label: "Fenrir — Energetic Host" }
];

export function DubVideoTool() {
  const [targetLang, setTargetLang] = useState<"bn" | "en">("bn");
  const [voiceId, setVoiceId] = useState(DUB_VOICES[0].id);
  const [script, setScript] = useState("Welcome to our AI creative studio! Now you can dub any video into realistic Bengali or English voices.");
  const [translatedPreview, setTranslatedPreview] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [usedSpeaker, setUsedSpeaker] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dubAudioRef = useRef<HTMLAudioElement | null>(null);

  const handleDub = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!script.trim()) return;
    unlockAudioElement(dubAudioRef.current);
    setIsGenerating(true);
    setError(null);
    setTranslatedPreview(null);
    try {
      const voice = DUB_VOICES.find(v => v.id === voiceId) || DUB_VOICES[0];
      let textToSpeak = script.trim();

      // Auto-translate if script language differs from selected targetLang
      const hasBengali = /[\u0980-\u09FF]/.test(textToSpeak);
      const needsTranslation = (targetLang === "bn" && !hasBengali) || (targetLang === "en" && hasBengali);
      if (needsTranslation) {
        const tRes = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: textToSpeak, targetLang })
        });
        if (tRes.ok) {
          const tData = await tRes.json();
          if (tData.translatedText) {
            textToSpeak = tData.translatedText;
            setTranslatedPreview(textToSpeak);
          }
        }
      }

      const res = await fetch("/api/generate-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voiceId: voice.id,
          geminiVoice: voice.geminiVoice,
          voiceName: voice.label,
          gender: voice.gender,
          text: textToSpeak,
          language: targetLang
        })
      });
      const data = await res.json();
      const url = data.audioUrl || (data.base64Audio ? `data:${data.mimeType || "audio/wav"};base64,${data.base64Audio}` : null);
      if (!url) throw new Error(data.error || "ডাবিং অডিও তৈরি করা যায়নি।");
      setAudioUrl(url);
      setUsedSpeaker(data.voiceUsed || voice.geminiVoice);
      setTimeout(() => {
        if (dubAudioRef.current) {
          dubAudioRef.current.src = url;
          dubAudioRef.current.play().catch(() => {});
        }
      }, 60);
    } catch (err: any) {
      setError(err.message || "ডাবিং তৈরি করতে সমস্যা হয়েছে।");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-bold font-display text-white">Dub Video</h2>
        <p className="text-sm text-zinc-400">ইংরেজি বা বাংলা ডায়ালগ স্বয়ংক্রিয়ভাবে অনুবাদ করে ভিন্ন চরিত্রের রিয়েলিস্টিক কণ্ঠে ডাবিং অডিও তৈরি করুন।</p>
      </div>

      <form onSubmit={handleDub} className="rounded-2xl bg-[#1A1A1D] border border-white/[0.06] p-5 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTargetLang("bn")}
            className={`min-h-[42px] rounded-xl text-xs font-semibold cursor-pointer ${
              targetLang === "bn" ? "bg-white text-black" : "bg-[#111113] text-zinc-300"
            }`}
          >
            Target: বাংলা (Bengali)
          </button>
          <button
            type="button"
            onClick={() => setTargetLang("en")}
            className={`min-h-[42px] rounded-xl text-xs font-semibold cursor-pointer ${
              targetLang === "en" ? "bg-white text-black" : "bg-[#111113] text-zinc-300"
            }`}
          >
            Target: English
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-400">Dubbing Voice Actor</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {DUB_VOICES.map(v => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVoiceId(v.id)}
                className={`min-h-[44px] px-3.5 rounded-xl border text-left text-xs font-semibold cursor-pointer transition-colors ${
                  voiceId === v.id ? "bg-white text-black border-white" : "bg-[#111113] text-zinc-200 border-white/[0.06] hover:border-white/20"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={3}
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder="যেকোনো বাংলা বা ইংরেজি ডায়ালগ লিখুন..."
          className="w-full rounded-xl bg-[#0E0E10] border border-white/[0.08] p-3.5 text-sm text-white outline-none focus:border-white/30 resize-none"
        />

        <button
          type="submit"
          disabled={isGenerating || !script.trim()}
          className="w-full min-h-[48px] rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-200 disabled:opacity-40 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Languages className="w-4 h-4" />}
          <span>{isGenerating ? "অনুবাদ ও ডাবিং তৈরি হচ্ছে..." : "Generate Dubbed Audio (ডাবিং তৈরি করুন)"}</span>
        </button>
      </form>

      {translatedPreview && (
        <div className="rounded-2xl bg-[#1A1A1D] border border-white/10 p-4 space-y-1.5">
          <div className="text-[11px] font-mono text-zinc-400">Translated Dubbing Script ({targetLang === "bn" ? "বাংলা" : "English"})</div>
          <p className="text-sm text-white leading-relaxed">{translatedPreview}</p>
        </div>
      )}

      {error && <div className="text-xs text-rose-300 bg-rose-950/40 border border-rose-500/30 rounded-xl px-4 py-3">{error}</div>}

      <div className={`rounded-2xl bg-[#1A1A1D] border border-white/20 p-4 space-y-3 ${audioUrl ? "block" : "hidden"}`}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-white">Dubbed Track Ready {usedSpeaker ? `· ${usedSpeaker}` : ""}</span>
          {audioUrl && (
            <button
              type="button"
              onClick={() => downloadBlobUrl(audioUrl, `dubbed_audio_${Date.now()}.wav`)}
              className="px-3.5 py-2 rounded-xl bg-white text-black text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Download
            </button>
          )}
        </div>
        <audio ref={dubAudioRef} src={audioUrl || undefined} controls className="w-full h-10" />
      </div>
    </div>
  );
}
