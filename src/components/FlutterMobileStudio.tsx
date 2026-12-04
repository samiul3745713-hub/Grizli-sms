import React, { useState } from "react";
import { 
  Mic, 
  Upload, 
  Sparkles, 
  Wand2, 
  Video, 
  Download, 
  Check, 
  Copy, 
  Play, 
  RotateCcw, 
  Smartphone, 
  Code2, 
  CheckCircle2, 
  Sliders, 
  Volume2, 
  FileText, 
  Sparkle
} from "lucide-react";

export const FLUTTER_DART_CODE = `import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

void main() {
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
    ),
  );
  runApp(const VideoCreatorApp());
}

/// Main Application Entry Point with Dark Minimalist Theme
class VideoCreatorApp extends StatelessWidget {
  const VideoCreatorApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Aura Studio Video AI',
      debugShowCheckedModeBanner: false,
      themeMode: ThemeMode.dark,
      darkTheme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0B0F17),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFF06B6D4), // Cyan accent
          secondary: Color(0xFF6366F1), // Indigo accent
          surface: Color(0xFF131B2A),
          background: Color(0xFF0B0F17),
        ),
        fontFamily: 'Inter',
      ),
      home: const VideoCreatorHomePage(),
    );
  }
}

/// Home Screen featuring modern, minimalist cards and dynamic controls
class VideoCreatorHomePage extends StatefulWidget {
  const VideoCreatorHomePage({Key? key}) : super(key: key);

  @override
  State<VideoCreatorHomePage> createState() => _VideoCreatorHomePageState();
}

class _VideoCreatorHomePageState extends State<VideoCreatorHomePage> {
  // Interactive State
  bool _isRecordingAudio = false;
  bool _isAudioUploaded = false;
  String? _uploadedAudioName;

  double _noiseReductionLevel = 0.85;
  bool _clarityEnhancer = true;
  bool _isVoiceCleaned = false;

  final TextEditingController _scriptPromptController = TextEditingController(
    text: "A cinematic documentary exploring futuristic ocean colonies with ambient voiceover.",
  );
  String _selectedGenre = "Cinematic";
  bool _isGeneratingScript = false;
  String? _generatedScriptResult;

  bool _isExporting = false;
  double _exportProgress = 0.0;
  String _selectedResolution = "1080p • 60 FPS";

  @override
  void dispose() {
    _scriptPromptController.dispose();
    super.dispose();
  }

  void _handleRecordAudio() {
    setState(() {
      _isRecordingAudio = !_isRecordingAudio;
      if (!_isRecordingAudio) {
        _isAudioUploaded = true;
        _uploadedAudioName = "Voice_Note_01.wav (1m 15s)";
      }
    });
  }

  void _handleCleanVoice() async {
    setState(() {
      _isVoiceCleaned = false;
    });
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text("✨ AI Studio Voice Cleaner processing..."),
        duration: Duration(milliseconds: 1200),
        backgroundColor: Color(0xFF1E293B),
      ),
    );
    await Future.delayed(const Duration(milliseconds: 1500));
    setState(() {
      _isVoiceCleaned = true;
    });
  }

  void _handleGenerateScript() async {
    if (_scriptPromptController.text.trim().isEmpty) return;
    setState(() {
      _isGeneratingScript = true;
    });
    await Future.delayed(const Duration(seconds: 2));
    setState(() {
      _isGeneratingScript = false;
      _generatedScriptResult =
          "Scene 1: Beneath the azure tides, bioluminescent domes ignite.\\n"
          "Scene 2: Submarines glide effortlessly through ancient coral ruins.\\n"
          "Scene 3: Humanity establishes a quiet, eternal sanctuary.";
    });
  }

  void _handleExportVideo() {
    setState(() {
      _isExporting = true;
      _exportProgress = 0.0;
    });

    Future.doWhile(() async {
      await Future.delayed(const Duration(milliseconds: 300));
      if (_exportProgress >= 1.0) {
        setState(() {
          _isExporting = false;
        });
        _showExportSuccessDialog();
        return false;
      }
      setState(() {
        _exportProgress += 0.2;
      });
      return true;
    });
  }

  void _showExportSuccessDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: const Color(0xFF131B2A),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
          side: BorderSide(color: Colors.cyan.withOpacity(0.3)),
        ),
        title: const Row(
          children: [
            Icon(Icons.check_circle, color: Colors.cyan),
            SizedBox(width: 10),
            Text('Export Complete!'),
          ],
        ),
        content: const Text(
          'Your ultra-high definition video with AI-cleaned audio has been rendered and saved to your gallery.',
          style: TextStyle(color: Colors.white70, fontSize: 13),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: const Text('Great!', style: TextStyle(color: Colors.cyan)),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Color(0xFF0F172A),
              Color(0xFF0B0F17),
              Color(0xFF05080E),
            ],
          ),
        ),
        child: SafeArea(
          child: SingleChildScrollView(
            physics: const BouncingScrollPhysics(),
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Top App Header
                _buildHeader(),
                const SizedBox(height: 24),

                // Section 1: Record / Upload Audio Card
                _buildRecordAudioCard(),
                const SizedBox(height: 18),

                // Section 2: AI Studio Voice Cleaner Card
                _buildVoiceCleanerCard(),
                const SizedBox(height: 18),

                // Section 3: AI Video Script Generator Card
                _buildScriptGeneratorCard(),
                const SizedBox(height: 28),

                // Section 4: Export Final Video Button & Resolution Options
                _buildExportButtonSection(),
                const SizedBox(height: 20),
              ],
            ),
          ),
        ),
      ),
    );
  }

  /// App Header Widget
  Widget _buildHeader() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(
                      colors: [Color(0xFF06B6D4), Color(0xFF6366F1)],
                    ),
                    borderRadius: BorderRadius.circular(12),
                    boxShadow: [
                      BoxShadow(
                        color: const Color(0xFF06B6D4).withOpacity(0.3),
                        blurRadius: 12,
                        offset: const Offset(0, 4),
                      ),
                    ],
                  ),
                  child: const Icon(
                    Icons.videocam_rounded,
                    color: Colors.black,
                    size: 20,
                  ),
                ),
                const SizedBox(width: 12),
                const Text(
                  'Aura Studio',
                  style: TextStyle(
                    fontSize: 22,
                    fontWeight: FontWeight.bold,
                    letterSpacing: -0.5,
                    color: Colors.white,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              'AI Video & Voice Creation Engine',
              style: TextStyle(
                fontSize: 12,
                color: Colors.white.withOpacity(0.5),
                letterSpacing: 0.2,
              ),
            ),
          ],
        ),
        Container(
          padding: const EdgeInsets.all(10),
          decoration: BoxDecoration(
            color: const Color(0xFF1E293B).withOpacity(0.6),
            shape: BoxShape.circle,
            border: Border.all(color: Colors.white.withOpacity(0.08)),
          ),
          child: const Icon(
            Icons.auto_awesome,
            color: Color(0xFF06B6D4),
            size: 18,
          ),
        ),
      ],
    );
  }

  /// 1. Record / Upload Audio Card
  Widget _buildRecordAudioCard() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: const Color(0xFF131B2A).withOpacity(0.8),
        borderRadius: BorderRadius.circular(24),
        border: Border.all(
          color: _isRecordingAudio
              ? Colors.redAccent.withOpacity(0.6)
              : Colors.white.withOpacity(0.08),
          width: 1.5,
        ),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.3),
            blurRadius: 16,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: const Color(0xFF06B6D4).withOpacity(0.15),
                      borderRadius: BorderRadius.circular(14),
                    ),
                    child: const Icon(
                      Icons.mic_rounded,
                      color: Color(0xFF06B6D4),
                      size: 22,
                    ),
                  ),
                  const SizedBox(width: 12),
                  const Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Record / Upload Audio',
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                          color: Colors.white,
                        ),
                      ),
                      Text(
                        'Vocals, Narration & Voiceovers',
                        style: TextStyle(fontSize: 11, color: Colors.white54),
                      ),
                    ],
                  ),
                ],
              ),
              if (_isAudioUploaded)
                Container(
                  padding:
                      const EdgeInsets.horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: Colors.emerald.withOpacity(0.15),
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: Colors.emerald.withOpacity(0.3)),
                  ),
                  child: const Row(
                    children: [
                      Icon(Icons.check, color: Colors.emerald, size: 12),
                      SizedBox(width: 4),
                      Text(
                        'Ready',
                        style: TextStyle(
                          fontSize: 10,
                          color: Colors.emerald,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ],
                  ),
                ),
            ],
          ),
          const SizedBox(height: 18),

          // Waveform Graphic / File Status Box
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: const Color(0xFF0B0F17),
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: Colors.white.withOpacity(0.05)),
            ),
            child: Row(
              children: [
                Icon(
                  _isRecordingAudio
                      ? Icons.graphic_eq
                      : Icons.audio_file_rounded,
                  color: _isRecordingAudio ? Colors.redAccent : Colors.cyan,
                  size: 24,
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    _isRecordingAudio
                        ? 'Recording live audio...'
                        : (_uploadedAudioName ??
                            'Tap button to record or select audio file'),
                    style: TextStyle(
                      fontSize: 12,
                      color: _isRecordingAudio ? Colors.redAccent : Colors.white70,
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),

          // Action Buttons
          Row(
            children: [
              Expanded(
                child: ElevatedButton.icon(
                  onPressed: _handleRecordAudio,
                  icon: Icon(
                    _isRecordingAudio
                        ? Icons.stop_rounded
                        : Icons.fiber_manual_record_rounded,
                    size: 18,
                    color: Colors.white,
                  ),
                  label: Text(
                    _isRecordingAudio ? 'Stop Recording' : 'Record Voice',
                    style: const TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: Colors.white,
                    ),
                  ),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: _isRecordingAudio
                        ? Colors.redAccent
                        : const Color(0xFF1E293B),
                    padding: const EdgeInsets.vertical(12),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(14),
                      side: BorderSide(
                        color: _isRecordingAudio
                            ? Colors.red
                            : Colors.white.withOpacity(0.1),
                      ),
                    ),
                    elevation: 0,
                  ),
                ),
              ),
              const SizedBox(width: 12),
              OutlinedButton.icon(
                onPressed: () {
                  setState(() {
                    _isAudioUploaded = true;
                    _uploadedAudioName = "Imported_Track_02.mp3";
                  });
                },
                icon: const Icon(Icons.file_upload_outlined,
                    size: 18, color: Colors.cyan),
                label: const Text(
                  'Browse',
                  style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: Colors.cyan),
                ),
                style: OutlinedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(
                      horizontal: 16, vertical: 12),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(14),
                  ),
                  side: BorderSide(color: Colors.cyan.withOpacity(0.4)),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  /// 2. AI Studio Voice Cleaner Card
  Widget _buildVoiceCleanerCard() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: const Color(0xFF131B2A).withOpacity(0.8),
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: Colors.white.withOpacity(0.08)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.3),
            blurRadius: 16,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: const Color(0xFF818CF8).withOpacity(0.15),
                  borderRadius: BorderRadius.circular(14),
                ),
                child: const Icon(
                  Icons.cleaning_services_rounded,
                  color: Color(0xFF818CF8),
                  size: 22,
                ),
              ),
              const SizedBox(width: 12),
              const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'AI Studio Voice Cleaner',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w700,
                      color: Colors.white,
                    ),
                  ),
                  Text(
                    'Background Noise & Echo Isolation',
                    style: TextStyle(fontSize: 11, color: Colors.white54),
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 18),

          // Noise Reduction Slider
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text(
                'Noise Suppression Level',
                style: TextStyle(fontSize: 12, color: Colors.white70),
              ),
              Text(
                '\${(_noiseReductionLevel * 100).toInt()}%',
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFF818CF8),
                ),
              ),
            ],
          ),
          SliderTheme(
            data: SliderThemeData(
              activeTrackColor: const Color(0xFF818CF8),
              inactiveTrackColor: Colors.white.withOpacity(0.1),
              thumbColor: const Color(0xFF818CF8),
              overlayColor: const Color(0xFF818CF8).withOpacity(0.2),
              trackHeight: 4,
            ),
            child: Slider(
              value: _noiseReductionLevel,
              onChanged: (val) {
                setState(() => _noiseReductionLevel = val);
              },
            ),
          ),

          // Clarity Booster Toggle
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            dense: true,
            title: const Text(
              'Acoustic Clarity Enhancer',
              style: TextStyle(fontSize: 13, color: Colors.white),
            ),
            subtitle: const Text(
              'Boost vocal presence and crispness',
              style: TextStyle(fontSize: 11, color: Colors.white38),
            ),
            value: _clarityEnhancer,
            activeColor: const Color(0xFF818CF8),
            onChanged: (val) {
              setState(() => _clarityEnhancer = val);
            },
          ),
          const SizedBox(height: 10),

          // Action Button
          SizedBox(
            width: double.infinity,
            child: ElevatedButton.icon(
              onPressed: _handleCleanVoice,
              icon: Icon(
                _isVoiceCleaned ? Icons.check_circle : Icons.auto_fix_high,
                size: 18,
                color: _isVoiceCleaned ? Colors.black : Colors.white,
              ),
              label: Text(
                _isVoiceCleaned ? 'Voice Cleaned Successfully' : 'Isolate & Clean Audio',
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: _isVoiceCleaned ? Colors.black : Colors.white,
                ),
              ),
              style: ElevatedButton.styleFrom(
                backgroundColor: _isVoiceCleaned
                    ? Colors.emerald
                    : const Color(0xFF6366F1),
                padding: const EdgeInsets.vertical(14),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(14),
                ),
                elevation: 0,
              ),
            ),
          ),
        ],
      ),
    );
  }

  /// 3. AI Video Script Generator Card
  Widget _buildScriptGeneratorCard() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: const Color(0xFF131B2A).withOpacity(0.8),
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: Colors.white.withOpacity(0.08)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.3),
            blurRadius: 16,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: const Color(0xFF06B6D4).withOpacity(0.15),
                  borderRadius: BorderRadius.circular(14),
                ),
                child: const Icon(
                  Icons.movie_creation_rounded,
                  color: Color(0xFF06B6D4),
                  size: 22,
                ),
              ),
              const SizedBox(width: 12),
              const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'AI Video Script Generator',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w700,
                      color: Colors.white,
                    ),
                  ),
                  Text(
                    'Automated Multi-Scene Scripting',
                    style: TextStyle(fontSize: 11, color: Colors.white54),
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 16),

          // Topic Input Field
          TextField(
            controller: _scriptPromptController,
            maxLines: 3,
            style: const TextStyle(fontSize: 13, color: Colors.white),
            decoration: InputDecoration(
              hintText: 'Enter topic or scene prompt...',
              hintStyle: const TextStyle(color: Colors.white30, fontSize: 13),
              filled: true,
              fillColor: const Color(0xFF0B0F17),
              contentPadding: const EdgeInsets.all(14),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(16),
                borderSide: BorderSide(color: Colors.white.withOpacity(0.08)),
              ),
              focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(16),
                borderSide: const BorderSide(color: Color(0xFF06B6D4)),
              ),
            ),
          ),
          const SizedBox(height: 14),

          // Genre selector chips
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: ['Cinematic', 'Educational', 'Cyberpunk', 'Travel Vlog']
                  .map((genre) {
                final isSelected = _selectedGenre == genre;
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: FilterChip(
                    label: Text(genre),
                    selected: isSelected,
                    onSelected: (val) {
                      setState(() => _selectedGenre = genre);
                    },
                    selectedColor: const Color(0xFF06B6D4).withOpacity(0.2),
                    backgroundColor: const Color(0xFF0B0F17),
                    labelStyle: TextStyle(
                      fontSize: 11,
                      color: isSelected ? const Color(0xFF06B6D4) : Colors.white54,
                      fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                    ),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(20),
                      side: BorderSide(
                        color: isSelected
                            ? const Color(0xFF06B6D4)
                            : Colors.white.withOpacity(0.08),
                      ),
                    ),
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 14),

          // Script Result Box if generated
          if (_generatedScriptResult != null) ...[
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: const Color(0xFF0B0F17),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: Colors.cyan.withOpacity(0.2)),
              ),
              child: Text(
                _generatedScriptResult!,
                style: const TextStyle(
                  fontSize: 12,
                  height: 1.5,
                  color: Colors.white70,
                  fontFamily: 'monospace',
                ),
              ),
            ),
            const SizedBox(height: 14),
          ],

          // Generate CTA Button
          SizedBox(
            width: double.infinity,
            child: OutlinedButton.icon(
              onPressed: _isGeneratingScript ? null : _handleGenerateScript,
              icon: _isGeneratingScript
                  ? const SizedBox(
                      width: 16,
                      height: 16,
                      child: CircularProgressIndicator(
                          strokeWidth: 2, color: Colors.cyan),
                    )
                  : const Icon(Icons.auto_awesome, size: 18, color: Colors.cyan),
              label: Text(
                _isGeneratingScript ? 'Generating Script...' : 'Generate Script Scenes',
                style: const TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: Colors.cyan,
                ),
              ),
              style: OutlinedButton.styleFrom(
                padding: const EdgeInsets.vertical(14),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(14),
                ),
                side: BorderSide(color: Colors.cyan.withOpacity(0.5)),
              ),
            ),
          ),
        ],
      ),
    );
  }

  /// 4. Export Final Video Button & Settings
  Widget _buildExportButtonSection() {
    return Column(
      children: [
        // Resolution & FPS selector
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            const Text(
              'Output Quality:',
              style: TextStyle(fontSize: 12, color: Colors.white54),
            ),
            DropdownButton<String>(
              value: _selectedResolution,
              dropdownColor: const Color(0xFF131B2A),
              underline: const SizedBox(),
              style: const TextStyle(
                fontSize: 12,
                color: Colors.cyan,
                fontWeight: FontWeight.bold,
              ),
              icon: const Icon(Icons.arrow_drop_down, color: Colors.cyan),
              items: ['1080p • 60 FPS', '4K UHD • 60 FPS', '720p • 30 FPS']
                  .map((res) => DropdownMenuItem(
                        value: res,
                        child: Text(res),
                      ))
                  .toList(),
              onChanged: (val) {
                if (val != null) setState(() => _selectedResolution = val);
              },
            ),
          ],
        ),
        const SizedBox(height: 12),

        // Progress indicator if exporting
        if (_isExporting) ...[
          LinearProgressIndicator(
            value: _exportProgress,
            backgroundColor: Colors.white10,
            valueColor: const AlwaysStoppedAnimation<Color>(Color(0xFF06B6D4)),
            borderRadius: BorderRadius.circular(10),
            minHeight: 6,
          ),
          const SizedBox(height: 8),
          Text(
            'Rendering video & merging cleaned audio... \${(_exportProgress * 100).toInt()}%',
            style: const TextStyle(fontSize: 11, color: Colors.white54),
          ),
          const SizedBox(height: 12),
        ],

        // Prominent Export Gradient CTA Button
        Container(
          width: double.infinity,
          height: 56,
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [Color(0xFF06B6D4), Color(0xFF6366F1)],
            ),
            borderRadius: BorderRadius.circular(18),
            boxShadow: [
              BoxShadow(
                color: const Color(0xFF06B6D4).withOpacity(0.35),
                blurRadius: 20,
                offset: const Offset(0, 8),
              ),
            ],
          ),
          child: Material(
            color: Colors.transparent,
            child: InkWell(
              onTap: _isExporting ? null : _handleExportVideo,
              borderRadius: BorderRadius.circular(18),
              child: Center(
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(
                      _isExporting
                          ? Icons.sync_rounded
                          : Icons.download_done_rounded,
                      color: Colors.black,
                      size: 22,
                    ),
                    const SizedBox(width: 10),
                    Text(
                      _isExporting ? 'Exporting Video...' : 'Export Final Video',
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                        color: Colors.black,
                        letterSpacing: -0.2,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}
`;

export default function FlutterMobileStudio() {
  const [viewMode, setViewMode] = useState<"interactive" | "code">("interactive");
  const [copied, setCopied] = useState(false);

  // Simulated mobile state
  const [isRecording, setIsRecording] = useState(false);
  const [audioUploaded, setAudioUploaded] = useState(false);
  const [noiseSuppression, setNoiseSuppression] = useState(85);
  const [clarityEnhancer, setClarityEnhancer] = useState(true);
  const [isVoiceCleaned, setIsVoiceCleaned] = useState(false);
  
  const [scriptTopic, setScriptTopic] = useState(
    "A cinematic documentary exploring futuristic ocean colonies with ambient voiceover."
  );
  const [selectedGenre, setSelectedGenre] = useState("Cinematic");
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);

  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [selectedQuality, setSelectedQuality] = useState("1080p • 60 FPS");

  const handleCopyCode = () => {
    navigator.clipboard.writeText(FLUTTER_DART_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCode = () => {
    const blob = new Blob([FLUTTER_DART_CODE], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "main.dart";
    a.click();
  };

  const handleSimulatedScriptGen = () => {
    if (!scriptTopic.trim()) return;
    setIsGeneratingScript(true);
    setTimeout(() => {
      setIsGeneratingScript(false);
      setGeneratedScript(
        "Scene 1: Beneath azure tides, bioluminescent domes ignite.\nScene 2: Submarines glide through ancient coral ruins.\nScene 3: Humanity establishes a quiet, eternal ocean sanctuary."
      );
    }, 1200);
  };

  const handleSimulatedExport = () => {
    setIsExporting(true);
    setExportProgress(10);
    setExportSuccess(false);

    const intv = setInterval(() => {
      setExportProgress((curr) => {
        if (curr >= 100) {
          clearInterval(intv);
          setIsExporting(false);
          setExportSuccess(true);
          return 100;
        }
        return curr + 20;
      });
    }, 300);
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top Controller Ribbon */}
      <div className="bg-slate-900/80 border-b border-slate-800 px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-lg">
            <Smartphone className="w-4 h-4 text-slate-950" />
          </div>
          <div>
            <h2 className="text-sm font-bold font-display text-white">Flutter Mobile App Homepage</h2>
            <p className="text-[11px] text-slate-400 font-mono">Modern Minimalist Dark Theme • Production Ready Dart Code</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono">
            <button
              onClick={() => setViewMode("interactive")}
              className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all ${
                viewMode === "interactive" ? "bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30" : "text-slate-400 hover:text-white"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Live Phone UI
            </button>
            <button
              onClick={() => setViewMode("code")}
              className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all ${
                viewMode === "code" ? "bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30" : "text-slate-400 hover:text-white"
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              Flutter Dart Code
            </button>
          </div>

          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-mono py-1.5 px-3 rounded-lg border border-slate-700 transition-all text-slate-200"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
            {copied ? "Copied!" : "Copy main.dart"}
          </button>

          <button
            onClick={handleDownloadCode}
            className="flex items-center gap-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs py-1.5 px-3 rounded-lg transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            Download .dart
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 flex justify-center items-start bg-slate-950/60">
        {viewMode === "interactive" ? (
          /* Phone Frame Container */
          <div className="w-full max-w-[410px] bg-slate-950 rounded-[40px] border-[10px] border-slate-900 shadow-2xl overflow-hidden relative my-2 border-slate-800/80">
            {/* Phone Notch / Dynamic Island Header */}
            <div className="bg-slate-950 px-6 pt-3 pb-2 flex justify-between items-center text-[11px] font-mono text-slate-400 border-b border-slate-900">
              <span>9:41</span>
              <div className="w-20 h-4 bg-slate-900 rounded-full mx-auto" />
              <div className="flex items-center gap-1">
                <span className="text-[10px]">5G</span>
                <div className="w-4 h-2 bg-slate-400 rounded-sm" />
              </div>
            </div>

            {/* Simulated Phone Screen Content */}
            <div className="p-5 space-y-4 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 text-slate-100 font-sans text-left">
              {/* Header */}
              <div className="flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-xl shadow-lg shadow-cyan-500/20">
                      <Video className="w-4 h-4 text-slate-950 font-bold" />
                    </div>
                    <h3 className="text-lg font-bold text-white font-display">Aura Studio</h3>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">AI Video & Voice Creation Engine</p>
                </div>
                <div className="p-2 bg-slate-800/60 rounded-full border border-slate-700/50">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
              </div>

              {/* CARD 1: Record / Upload Audio */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-cyan-500/10 rounded-xl text-cyan-400">
                      <Mic className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Record / Upload Audio</h4>
                      <p className="text-[10px] text-slate-400">Vocals, Narration & Voiceovers</p>
                    </div>
                  </div>
                  {audioUploaded && (
                    <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Check className="w-3 h-3" /> Ready
                    </span>
                  )}
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2.5">
                  <Volume2 className={`w-4 h-4 ${isRecording ? "text-red-400 animate-pulse" : "text-cyan-400"}`} />
                  <span className={`text-xs ${isRecording ? "text-red-400 font-medium" : "text-slate-300"}`}>
                    {isRecording ? "Recording live audio..." : audioUploaded ? "Voice_Note_01.wav (1m 15s)" : "Tap to record or browse file"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsRecording(!isRecording);
                      if (isRecording) setAudioUploaded(true);
                    }}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      isRecording ? "bg-red-500 text-white" : "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    {isRecording ? "Stop Recording" : "Record Voice"}
                  </button>
                  <button
                    onClick={() => setAudioUploaded(true)}
                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 flex items-center gap-1"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Browse
                  </button>
                </div>
              </div>

              {/* CARD 2: AI Studio Voice Cleaner */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400">
                    <Wand2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">AI Studio Voice Cleaner</h4>
                    <p className="text-[10px] text-slate-400">Background Noise & Echo Isolation</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-slate-300">
                    <span>Noise Suppression</span>
                    <span className="font-bold text-indigo-400">{noiseSuppression}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={noiseSuppression}
                    onChange={(e) => setNoiseSuppression(Number(e.target.value))}
                    className="w-full accent-indigo-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <p className="text-xs text-white">Acoustic Clarity Enhancer</p>
                    <p className="text-[10px] text-slate-400">Boost vocal presence and crispness</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={clarityEnhancer}
                    onChange={(e) => setClarityEnhancer(e.target.checked)}
                    className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                  />
                </div>

                <button
                  onClick={() => {
                    setIsVoiceCleaned(true);
                    setTimeout(() => setIsVoiceCleaned(false), 2500);
                  }}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    isVoiceCleaned ? "bg-emerald-500 text-slate-950" : "bg-indigo-600 hover:bg-indigo-500 text-white"
                  }`}
                >
                  {isVoiceCleaned ? <CheckCircle2 className="w-4 h-4" /> : <Wand2 className="w-4 h-4" />}
                  {isVoiceCleaned ? "Voice Cleaned & Enhanced" : "Isolate & Clean Audio"}
                </button>
              </div>

              {/* CARD 3: AI Video Script Generator */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-cyan-500/10 rounded-xl text-cyan-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">AI Video Script Generator</h4>
                    <p className="text-[10px] text-slate-400">Automated Multi-Scene Scripting</p>
                  </div>
                </div>

                <textarea
                  value={scriptTopic}
                  onChange={(e) => setScriptTopic(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none"
                  placeholder="Enter video prompt or topic..."
                />

                <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px]">
                  {["Cinematic", "Educational", "Cyberpunk", "Travel Vlog"].map((g) => (
                    <button
                      key={g}
                      onClick={() => setSelectedGenre(g)}
                      className={`px-2.5 py-1 rounded-full border whitespace-nowrap ${
                        selectedGenre === g ? "bg-cyan-500/20 border-cyan-500 text-cyan-400 font-bold" : "bg-slate-950 border-slate-800 text-slate-400"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>

                {generatedScript && (
                  <div className="p-2.5 bg-slate-950 rounded-xl border border-cyan-500/30 text-[11px] font-mono text-slate-300 leading-relaxed whitespace-pre-line">
                    {generatedScript}
                  </div>
                )}

                <button
                  onClick={handleSimulatedScriptGen}
                  disabled={isGeneratingScript}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-950 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isGeneratingScript ? "Generating Script..." : "Generate Script Scenes"}
                </button>
              </div>

              {/* CARD 4: Export Final Video Button */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Output Quality:</span>
                  <select
                    value={selectedQuality}
                    onChange={(e) => setSelectedQuality(e.target.value)}
                    className="bg-slate-900 border border-slate-800 text-cyan-400 text-[11px] rounded-lg px-2 py-0.5 font-bold outline-none"
                  >
                    <option value="1080p • 60 FPS">1080p • 60 FPS</option>
                    <option value="4K UHD • 60 FPS">4K UHD • 60 FPS</option>
                    <option value="720p • 30 FPS">720p • 30 FPS</option>
                  </select>
                </div>

                {isExporting && (
                  <div className="space-y-1">
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-cyan-500 h-full transition-all duration-200" style={{ width: `${exportProgress}%` }} />
                    </div>
                    <p className="text-[10px] text-center text-slate-400">Rendering video & merging audio... {exportProgress}%</p>
                  </div>
                )}

                {exportSuccess && (
                  <p className="text-[11px] text-emerald-400 font-bold text-center flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Export saved to gallery!
                  </p>
                )}

                <button
                  onClick={handleSimulatedExport}
                  disabled={isExporting}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-extrabold text-sm shadow-xl shadow-cyan-500/20 hover:from-cyan-400 hover:to-indigo-500 active:scale-98 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  {isExporting ? "Exporting Video..." : "Export Final Video"}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Flutter Code View Container */
          <div className="w-full max-w-4xl bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl flex flex-col my-2">
            <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex justify-between items-center text-xs font-mono text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
                lib/main.dart
              </span>
              <span>Flutter 3.x • Dart 3</span>
            </div>
            <pre className="p-6 text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto selection:bg-cyan-500 selection:text-slate-950 max-h-[680px]">
              <code>{FLUTTER_DART_CODE}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
