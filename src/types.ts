export interface Scene {
  id: number;
  title: string;
  duration: number; // in seconds
  visualPrompt: string;
  voiceoverText: string;
  subtitle: string;
  cameraStyle: string;
  imageUrl?: string;
  voiceAudioUrl?: string; // Base64 Audio data or Blob URL if generated
  voiceName?: string; // Voice override for scene (e.g. Charon, Kore, Fenrir, Aoede, Puck)
  voiceGender?: "male" | "female";
  emotion?: string; // Emotional tone for voiceover (e.g. energetic, calm, dramatic, happy, sad, etc.)
  isGeneratingImage?: boolean;
  isGeneratingVoice?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  genre: string;
  themeColor: string; // Hex aesthetic color
  bgMusicTheme: string; // lofi, cinematic, etc
  scenes: Scene[];
  aspectRatio: "16:9" | "9:16";
  durationOption: "short" | "extended" | "cinematic";
  stylePreset: string;
  language: string;
  voiceName?: string; // Default project news anchor voice
  voiceGender?: "male" | "female";
  visualEffect?: string;
  createdAt: string;
}

export interface AudioTrackPreset {
  id: string;
  name: string;
  url: string;
  genre: string;
}
