import { Project, AudioTrackPreset } from "./types";

export const SAMPLE_PROJECTS: Project[] = [
  {
    id: "mars-exploration",
    title: "The Mars Mission Odyssey (মঙ্গল অভিযান)",
    description: "An epic space exploration documentary describing humanity's first historic touchdown and permanent research habitat on the crimson plains of Mars.",
    genre: "Sci-Fi Documentary",
    themeColor: "#f97316", // Amber Orange
    bgMusicTheme: "cinematic",
    aspectRatio: "16:9",
    durationOption: "extended",
    stylePreset: "Photorealistic Cinematic",
    language: "Bengali (বাংলা)",
    visualEffect: "warm",
    createdAt: new Date().toISOString(),
    scenes: [
      {
        id: 1,
        title: "The Red Planet Awaits",
        duration: 8,
        visualPrompt: "An epic wide-angle panoramic shot of Planet Mars from its high orbit, showcasing the gorgeous dusty orange atmosphere, glowing thin red halo, and dark canyons below.",
        voiceoverText: "অসীম মহাকাশের বুকে লাল গ্রহ মঙ্গল আমাদের ডাকছে। দীর্ঘ যাত্রা শেষে অবশেষে মানবতার স্বপ্ন সত্য হতে চলেছে।",
        subtitle: "লাল গ্রহ মঙ্গল আমাদের ডাকছে। Humanity is about to land on Mars.",
        cameraStyle: "Zoom In Cinematic",
        imageUrl: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=1200&auto=format&fit=crop",
        voiceName: "Charon",
        voiceGender: "male",
      },
      {
        id: 2,
        title: "Touchdown on Crimson Sands",
        duration: 7,
        visualPrompt: "A futuristic heavy lander spacecraft touchdown on the rusty orange soil of Mars, kicking up fine red dust particles with volumetric thruster glows under the pale blue sun.",
        voiceoverText: "ধুলো বাড়িয়ে মঙ্গলের মাটিতে নেমে এলো আমাদের ল্যান্ডার। এই স্পর্শ নতুন এক ইতিহাসের সূচনা করে।",
        subtitle: "ধুলো বাড়িয়ে মঙ্গলের মাটিতে আমাদের ল্যান্ডার। Landing on the martian soil.",
        cameraStyle: "Tilt Up Majestic",
        imageUrl: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=1200&auto=format&fit=crop",
        voiceName: "Kore",
        voiceGender: "female",
      },
      {
        id: 3,
        title: "The First Footsteps",
        duration: 8,
        visualPrompt: "An astronaut in a highly detailed sleek white and gold spacesuit standing next to the lander, looking towards a vast valley of red dunes with dry mountains in the horizon.",
        voiceoverText: "চারপাশে নিস্তব্ধ মরুভূমি। মানব সন্তানের প্রথম পদক্ষেপ এই দূরবর্তী জগতে নতুন জীবনের বীজ বপন করলো।",
        subtitle: "মানব সন্তানের প্রথম পদক্ষেপ দূরবর্তী জগতে। The first steps of humanity.",
        cameraStyle: "Pan Right Slow",
        imageUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1200&auto=format&fit=crop",
        voiceName: "Fenrir",
        voiceGender: "male",
      },
      {
        id: 4,
        title: "Advanced Biosphere Colony",
        duration: 9,
        visualPrompt: "A futuristic martian base with multiple glowing biodomes interconnected by solar panels and habitat tubes, with soft greenhouse plant lights reflecting through the glass domes.",
        voiceoverText: "তৈরি হলো আমাদের প্রথম বায়োডোম কলোনি। প্রতিকূল পরিবেশ জয় করে কাঁচের নিচে জেগে উঠছে সবুজ প্রাণ।",
        subtitle: "তৈরি হলো আমাদের প্রথম বায়োডোম কলোনি। Establishing our dome habitat.",
        cameraStyle: "Orbit Right Cinematic",
        imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
        voiceName: "Aoede",
        voiceGender: "female",
      },
      {
        id: 5,
        title: "Looking at Earth",
        duration: 8,
        visualPrompt: "An astronaut standing at the peak of a rust canyon looking up at the dark sky where Earth glows as a tiny, beautiful blue star in the vast cosmic void.",
        voiceoverText: "বহুদূরে মহাকাশের অতলে জ্বলজ্বল করছে আমাদের নীল পৃথিবী। আমরা আজ আর শুধু পৃথিবীর বাসিন্দা নই, আমরা মহাবিশ্বের পথিক। ",
        subtitle: "মহাবিশ্বের অতলে আমাদের নীল পৃথিবী। Gazing at Earth from Mars.",
        cameraStyle: "Zoom In Cinematic",
        imageUrl: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=1200&auto=format&fit=crop",
      }
    ]
  },
  {
    id: "cyberpunk-dhaka",
    title: "Cyberpunk Dhaka 2088 (ভবিষ্যতের ঢাকা)",
    description: "An immersive look into a hyper-technological Dhaka in the year 2088. High-speed magnetic rickshaws, towering neon skyscrapers, holographic water lilies in the river.",
    genre: "Sci-Fi Cyberpunk Mood",
    themeColor: "#ec4899", // Neon Hot Pink
    bgMusicTheme: "tech",
    aspectRatio: "16:9",
    durationOption: "short",
    stylePreset: "Futuristic Cyberpunk",
    language: "Bengali (বাংলা)",
    visualEffect: "cyberpunk",
    createdAt: new Date().toISOString(),
    scenes: [
      {
        id: 1,
        title: "Neon City Skyline",
        duration: 7,
        visualPrompt: "A towering skyscraper cityscape of Dhaka in 2088. Giant holographic neon pink water lilies floating over massive skyscrapers, high-speed flying traffic flowing between dense high-rises under a rainy night.",
        voiceoverText: "স্বাগতম ২০৮৮ সালের মেগা-সিটি ঢাকায়। নিয়ন আলোর মহাসমুদ্রে ভাসছে আমাদের আধুনিক এই চিরচেনা শহর।",
        subtitle: "স্বাগতম ২০৮৮ সালের মেগা-সিটি ঢাকায়। Welcome to Dhaka 2088.",
        cameraStyle: "Pan Left Slow",
        imageUrl: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1200&auto=format&fit=crop",
      },
      {
        id: 2,
        title: "Flying Magnetic Rickshaws",
        duration: 7,
        visualPrompt: "A flying magnetic three-wheeler rickshaw styled with chrome, neon-cyan rims and glowing tech lights, hovering swiftly above an illuminated magnetic monorail bridge.",
        voiceoverText: "চিরচেনা রিকশা আজ চুম্বকীয় ডানায় ভর করে উড়ছে শহরের আকাশপথে, আধুনিক প্রযুক্তির এক অনন্য রূপ।",
        subtitle: "চিরচেনা রিকশা আজ চুম্বকীয় ডানায় ভর করে উড়ছে। Flying futuristic Rickshaws.",
        cameraStyle: "Zoom In Cinematic",
        imageUrl: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop",
      },
      {
        id: 3,
        title: "The Holographic Buriganga",
        duration: 8,
        visualPrompt: "The Buriganga river restored with hyper-clean glowing bioluminescent organic water filters, holographic giant merchant boats cruising through digital water ripples with purple glow reflecting off the banks.",
        voiceoverText: "বুড়িগঙ্গা নদী আজ বায়ো-লুমিনেসেন্ট প্রযুক্তির ছোঁয়ায় প্রানবন্ত। ডিজিটাল জলযান নিয়ে চলেছে নতুন এক বাণিজ্য ধারা।",
        subtitle: "বুড়িগঙ্গা নদী আজ বায়ো-লুমিনেসেন্ট প্রযুক্তির ছোঁয়ায় প্রানবন্ত। Holographic riverways.",
        cameraStyle: "Orbit Right Cinematic",
        imageUrl: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=1200&auto=format&fit=crop",
      }
    ]
  },
  {
    id: "deep-ocean-mysteries",
    title: "Deep Sea Abyss (গভীর সমুদ্রের রহস্য)",
    description: "Journey to the Mariana Trench. Experience the glowing bioluminescent fauna, ancient submerged ruins, and professional research submarines navigating the pitch-black abyss.",
    genre: "Underwater Science Epic",
    themeColor: "#0ea5e9", // Electric Blue
    bgMusicTheme: "lofi",
    aspectRatio: "16:9",
    durationOption: "short",
    stylePreset: "Cinematic Photorealistic",
    language: "English",
    visualEffect: "cool",
    createdAt: new Date().toISOString(),
    scenes: [
      {
        id: 1,
        title: "Journey to the Deep",
        duration: 8,
        visualPrompt: "A yellow sleek deep-sea research submarine descending into the absolute pitch-black ocean twilight zone, turning on strong searchlights showing millions of sparkling planktons in the water.",
        voiceoverText: "Entering the deep twilight zone of our ocean. Below us lies a pitch-black abyss containing secrets older than our mountains.",
        subtitle: "Entering the deep twilight zone of the Mariana Trench.",
        cameraStyle: "Tilt Up Majestic",
        imageUrl: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=1200&auto=format&fit=crop",
      },
      {
        id: 2,
        title: "Bioluminescent Sanctuary",
        duration: 9,
        visualPrompt: "A giant ethereal deep-sea jellyfish glowing with electric neon-blue and pink internal light fields, swimming gracefully around glowing yellow soft sea corals on an underwater hydrothermal vent.",
        voiceoverText: "In this crushing darkness, nature generates its own magnificent light show. Bioluminescent creatures dance in the silent waters.",
        subtitle: "Bioluminescent sea creatures generate a vibrant light show.",
        cameraStyle: "Zoom In Cinematic",
        imageUrl: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?q=80&w=1200&auto=format&fit=crop",
      },
      {
        id: 3,
        title: "The Submerged Ruins",
        duration: 8,
        visualPrompt: "A vast underwater forgotten ancient stone palace with massive monolithic arches, partially covered in glowing deep-sea moss, illuminated magnificently by the submarine's dual search beams.",
        voiceoverText: "We discover remnants of an ancient world, swallowed by water millennia ago, standing as cold statues of time.",
        subtitle: "Discovering massive ancient ruins forgotten by history.",
        cameraStyle: "Pan Left Slow",
        imageUrl: "https://images.unsplash.com/photo-1461696114087-3972713f9cc5?q=80&w=1200&auto=format&fit=crop",
      }
    ]
  }
];

export const AUDIO_TRACKS: AudioTrackPreset[] = [
  { id: "cinematic", name: "Cinematic Orchestra", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", genre: "Epic" },
  { id: "lofi", name: "Deep Retro Lofi Beats", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", genre: "Chill" },
  { id: "tech", name: "Cyberpunk Tech Drive", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", genre: "Tech" },
  { id: "sci-fi", name: "Ambient Space Cosmos", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", genre: "Sci-Fi" },
  { id: "emotional", name: "Melancholic Piano Story", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", genre: "Emotional" }
];
