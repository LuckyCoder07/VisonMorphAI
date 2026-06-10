import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Upload, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Sparkles, 
  Download, 
  RefreshCw, 
  Share2, 
  Trash2, 
  Send, 
  Clock, 
  Play, 
  Pause, 
  ChevronRight, 
  Copy, 
  Check, 
  Eye, 
  ArrowLeft,
  ArrowUpRight,
  Info
} from "lucide-react";
import Navbar from "./components/Navbar";
import LandingHero from "./components/LandingHero";
import FloatingParticles from "./components/FloatingParticles";
import { TransformationItem, PresetSuggestion } from "./types";

const SUGGESTIONS: PresetSuggestion[] = [
  {
    title: "Cyberpunk Style",
    prompt: "Turn this image into a cyberpunk city portrait with blinding pink and teal neon lights, techwear details, and rainy cyber streets.",
    iconName: "Zap",
    description: "High-tech neon aesthetic"
  },
  {
    title: "Pixar Style",
    prompt: "Reimagine this photo as a high-fidelity 3D animated movie character in the distinct Pixar style, with large expressive eyes and cinematic soft lighting.",
    iconName: "Smile",
    description: "Whimsical 3D animation style"
  },
  {
    title: "Anime Character",
    prompt: "Convert this photo/frame into hand-drawn anime key art, studio Ghibli painted lighting, elegant detailed watercolor style backdrops.",
    iconName: "Flame",
    description: "Classic hand-drawn animation"
  },
  {
    title: "Fantasy Art",
    prompt: "Transform this image into an mystical epic fantasy concept art scene with glowing rune structures, magical purple swirling auras, and a cosmic backdrop.",
    iconName: "Moon",
    description: "Mystic runes and etheric glows"
  },
  {
    title: "Studio Portrait",
    prompt: "Enhance this into a professional studio headshot, dramatic high-contrast mood lighting, black velvet background, rich sharp focus details.",
    iconName: "Camera",
    description: "Professional studio look"
  },
  {
    title: "Oil Painting",
    prompt: "Convert this photo into a textured thick palette-knife oil painting on canvas, heavy impasto style, with warm golden-hour lighting.",
    iconName: "Feather",
    description: "Texture-heavy classic fine art"
  },
  {
    title: "Sci-Fi Environment",
    prompt: "Rework the background into an interstellar futuristic space cruiser bridge, overlooking stellar nebula emissions, neon terminal displays.",
    iconName: "Globe",
    description: "Cosmic space environments"
  },
  {
    title: "Cartoon Avatar",
    prompt: "Recreate this subject as a clean, styled 2D flat vector cartoon avatar with bold violet outlines & neon gradients, clean modernist gaming style.",
    iconName: "Gamepad",
    description: "Clean modern gaming vector"
  }
];

export default function App() {
  const [currentTab, setCurrentTab] = useState<'landing' | 'workspace' | 'history'>('landing');

  // Multi-format uploads and preview state
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<'image' | 'video' | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>("");
  
  // Generation & Engine states
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>("Analyzing canvas framing...");
  const [resultImageUrl, setResultImageUrl] = useState<string | null>(null);
  const [resultMode, setResultMode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // History state persisted in localStorage
  const [history, setHistory] = useState<TransformationItem[]>([]);

  // Video scrubber / Player status states
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  const [videoCurrentTime, setVideoCurrentTime] = useState<number>(0);

  // Social / Actions states
  const [shareModalOpen, setShareModalOpen] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("visionmorph_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history from localStorage", e);
      }
    }
  }, []);

  // Sync history to localStorage
  const updateHistory = (newHistory: TransformationItem[]) => {
    setHistory(newHistory);
    localStorage.setItem("visionmorph_history", JSON.stringify(newHistory));
  };

  // Drag and Drop helpers
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const selectSuggestedChip = (suggestion: PresetSuggestion) => {
    setPrompt(suggestion.prompt);
  };

  // Convert File object to Preview Urls depending on video vs image
  const processSelectedFile = (file: File) => {
    // Reset prior output
    setResultImageUrl(null);
    setResultMode(null);
    setErrorMsg(null);

    const type = file.type.startsWith("video/") ? "video" : "image";
    setUploadedFile(file);
    setFileType(type);

    if (type === "video") {
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      setOriginalImageUrl(null);
      setIsVideoPlaying(false);
    } else {
      setVideoUrl(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setOriginalImageUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processSelectedFile(e.target.files[0]);
    }
  };

  // Extract a clean frame from `<video>` onto `<canvas>`
  const captureVideoFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Match sizing precisely
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        try {
          const base64Image = canvas.toDataURL("image/png");
          setOriginalImageUrl(base64Image);
          return base64Image;
        } catch (err) {
          console.error("Frame capture read blocked: CORS or format error", err);
        }
      }
    }
    return null;
  };

  // Automatic frame selection when video is loaded up
  const handleVideoLoadedMetadata = () => {
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration || 0);
      setVideoCurrentTime(0);
      
      // Yield thread briefly to guarantee video stream buffer renders on layout
      setTimeout(() => {
        captureVideoFrame();
      }, 400);
    }
  };

  const handleVideoTimeUpdate = () => {
    if (videoRef.current) {
      setVideoCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleVideoScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
      setVideoCurrentTime(val);
      
      // Capture frame real-time as user scrubs to allow instant visual feedback
      captureVideoFrame();
    }
  };

  const toggleVideoPlayback = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
        setIsVideoPlaying(false);
        captureVideoFrame(); // Grab exact frame on pause
      } else {
        videoRef.current.play()
          .then(() => setIsVideoPlaying(true))
          .catch(e => console.error("Video play failed", e));
      }
    }
  };

  const triggerFileUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Clear states
  const clearSelection = () => {
    setUploadedFile(null);
    setFileType(null);
    setVideoUrl(null);
    setOriginalImageUrl(null);
    setResultImageUrl(null);
    setResultMode(null);
    setErrorMsg(null);
    setPrompt("");
    setIsVideoPlaying(false);
  };

  // Submit to Server-side Gemini Engine
  const handleSubmitTransformation = async () => {
    if (!prompt.trim()) {
      setErrorMsg("Please enter or select a styling prompt to morph the image.");
      return;
    }

    let activeImage64 = originalImageUrl;

    // Direct image capture backup if video frame is selected
    if (fileType === "video" && !activeImage64) {
      activeImage64 = captureVideoFrame();
    }

    setIsGenerating(true);
    setErrorMsg(null);
    
    // Cycle aesthetic AI logs for dynamic loader experience
    const loadingSteps = [
      "Securing connection pipeline...",
      "Reading canvas framing vectors...",
      "Synthesizing visual environment details...",
      "Executing Gemini neural render cascades...",
      "Merging stylistic prompt layers with Imagen 3 fallback..."
    ];

    let currentLogIndex = 0;
    setLoadingStep(loadingSteps[0]);
    const logInterval = setInterval(() => {
      if (currentLogIndex < loadingSteps.length - 1) {
        currentLogIndex++;
        setLoadingStep(loadingSteps[currentLogIndex]);
      }
    }, 1500);

    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          image: activeImage64, // can be null for pure prompt generation!
          mimeType: "image/png",
          prompt: prompt
        })
      });

      clearInterval(logInterval);

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "Image morph pipeline crashed. Check logs.");
      }

      const payload = await response.json();

      if (payload.success && payload.image) {
        setResultImageUrl(payload.image);
        setResultMode(payload.mode);

        // Add to history item
        const newItem: TransformationItem = {
          id: `item_${Date.now()}`,
          originalImage: activeImage64 || "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500",
          transformedImage: payload.image,
          prompt: prompt,
          type: fileType || 'image',
          mode: payload.mode || 'transformation',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        const updated = [newItem, ...history];
        updateHistory(updated);
      } else {
        throw new Error("No image was returned from the server.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An unexpected network blockage occurred.");
    } finally {
      clearInterval(logInterval);
      setIsGenerating(false);
    }
  };

  // Helper to load old transformation item into Workspace
  const handleHistoryItemClick = (item: TransformationItem) => {
    setFileType(item.type);
    setOriginalImageUrl(item.originalImage);
    setResultImageUrl(item.transformedImage);
    setPrompt(item.prompt);
    setResultMode(item.mode);
    setErrorMsg(null);
    setUploadedFile(null);
    setVideoUrl(null);
    setCurrentTab('workspace');
  };

  const handleDownload = () => {
    if (!resultImageUrl) return;
    const link = document.createElement("a");
    link.href = resultImageUrl;
    link.download = `visionmorph_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans overflow-x-hidden relative selection:bg-brand-accent/30 selection:text-white">
      
      {/* Background Animated VFX Orbs */}
      <FloatingParticles />

      {/* Shared Adaptive Header */}
      <Navbar 
        currentTab={currentTab} 
        onTabChange={(tab) => {
          setCurrentTab(tab);
          // Auto scroll to top on section transitions
          window.scrollTo(0, 0);
        }} 
        hasHistory={history.length > 0}
      />

      {/* Main Content Containers */}
      <div className="relative z-10 w-full">
        <AnimatePresence mode="wait">
          
          {/* Landing State */}
          {currentTab === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <LandingHero onStartWorkspace={() => setCurrentTab('workspace')} />
            </motion.div>
          )}

          {/* History Library Screen */}
          {currentTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-6 gap-4">
                <div>
                  <h2 className="text-3xl font-display font-black tracking-tight text-white flex items-center gap-3">
                    <Clock className="text-brand-accent w-7 h-7" />
                    <span>Creative Sandbox History</span>
                  </h2>
                  <p className="text-gray-400 text-sm mt-1">Access and remix your previously rendered neural image morphs.</p>
                </div>
                {history.length > 0 && (
                  <button
                    onClick={() => {
                      if (confirm("Are you sure you want to purge all previous sandbox transformations?")) {
                        updateHistory([]);
                      }
                    }}
                    className="px-4 py-2 bg-red-950/40 hover:bg-red-900/60 border border-red-500/20 rounded-xl text-red-300 text-xs font-mono font-bold transition-all flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Purge History Cache
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="glass-panel rounded-3xl p-16 text-center space-y-6 max-w-xl mx-auto border border-white/5 shadow-[0_0_50px_rgba(138,43,226,0.05)]">
                  <div className="w-20 h-20 bg-violet-950/40 rounded-2xl flex items-center justify-center mx-auto border border-violet-500/20">
                    <ImageIcon className="text-violet-400 w-10 h-10 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold font-display text-white">Your sandbox is empty</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Transformations you generate in the workspace are automatically cached securely using your browser's LocalStorage.
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentTab('workspace')}
                    className="px-6 py-3 bg-brand-accent hover:brightness-110 text-white rounded-xl text-sm font-bold tracking-wide transition-all shadow-lg shadow-violet-500/10 hover:shadow-violet-500/30 font-display flex items-center gap-2 mx-auto active:scale-95"
                  >
                    <span>Launch First Morph</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {history.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => handleHistoryItemClick(item)}
                      className="glass-panel rounded-2xl overflow-hidden border border-white/5 relative group cursor-pointer hover:border-violet-500/20 transition-all duration-300 transform hover:-translate-y-1"
                    >
                      <div className="relative aspect-square overflow-hidden bg-brand-dark flex items-center justify-center">
                        <img 
                          src={item.transformedImage} 
                          alt="Transformed Result"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[9px] font-mono font-bold tracking-widest text-violet-300 uppercase">
                          {item.type}
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
                          <span>{item.timestamp}</span>
                          <span className="text-fuchsia-400 font-semibold uppercase">{item.mode.replace("-", " ")}</span>
                        </div>
                        <p className="text-xs font-medium text-gray-200 line-clamp-2 h-8 leading-relaxed">
                          {item.prompt}
                        </p>
                        
                        <div className="pt-2 flex justify-between items-center border-t border-white/5 text-[10px] text-violet-400 font-bold group-hover:text-white transition-colors">
                          <span className="flex items-center gap-1">
                            Load in sandbox
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Workspace Page */}
          {currentTab === 'workspace' && (
            <motion.div
              key="workspace"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
            >
              
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                
                {/* 1. Control Panel Upload & Prompting (Left Col, spans 7 columns) */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Top back & section details */}
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setCurrentTab('landing')}
                      className="p-2 sm:p-2.5 bg-white/5 border border-white/5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                      title="Back to Home"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <div>
                      <h2 className="text-2xl font-display font-black tracking-tight text-white flex items-center gap-2">
                        <span>Creative Workspace</span>
                        <Sparkles className="w-5 h-5 text-brand-accent animate-pulse" />
                      </h2>
                      <p className="text-xs text-gray-400">Apply state-of-the-art transformer instructions onto standard media canvas environments.</p>
                    </div>
                  </div>

                  {/* Main File Sandbox dropzone */}
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={originalImageUrl ? undefined : triggerFileUploadClick}
                    className={`glass-panel rounded-3xl relative transition-all duration-300 border-2 overflow-hidden flex flex-col justify-center items-center ${
                      originalImageUrl ? 'border-violet-500/20' : 'border-dashed border-white/10 hover:border-violet-500/50 cursor-pointer min-h-[300px]'
                    } ${isDragging ? 'bg-violet-950/20 border-violet-500/60 shadow-[0_0_30px_rgba(138,43,226,0.2)]' : ''}`}
                  >
                    
                    {/* Hidden Native Input */}
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept="image/png, image/jpeg, image/webp, video/mp4" 
                      className="hidden" 
                    />

                    {/* Active Upload Views */}
                    {originalImageUrl || videoUrl ? (
                      <div className="w-full relative">
                        
                        {/* Video Handling Player */}
                        {fileType === "video" && videoUrl ? (
                          <div className="w-full bg-[#050209] flex flex-col">
                            <div className="relative aspect-video flex items-center justify-center overflow-hidden">
                              <video 
                                ref={videoRef}
                                src={videoUrl}
                                playsInline
                                onLoadedMetadata={handleVideoLoadedMetadata}
                                onTimeUpdate={handleVideoTimeUpdate}
                                className="w-full max-h-[420px] object-contain"
                              />

                              {/* Play Overlay Button */}
                              <button 
                                onClick={toggleVideoPlayback}
                                className="absolute inset-0 m-auto w-16 h-16 bg-brand-accent/90 hover:bg-brand-accent backdrop-blur-md rounded-full shadow-[0_0_30px_rgba(138,43,226,0.5)] flex items-center justify-center group-hover:scale-105 transition-all outline-none z-20"
                              >
                                {isVideoPlaying ? (
                                  <Pause className="w-6 h-6 text-white fill-white" />
                                ) : (
                                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                                )}
                              </button>

                              <div className="absolute top-3 left-3 px-3 py-1 bg-black/70 backdrop-blur-md rounded-full border border-white/15 text-[10px] font-mono tracking-widest uppercase text-violet-300">
                                MP4 Video Scrubber
                              </div>
                            </div>

                            {/* Scrubber and capture frame selector */}
                            <div className="p-4 bg-white/[0.02] border-t border-white/5 space-y-3">
                              <div className="flex justify-between items-center text-xs font-mono">
                                <span className="text-gray-400">Timestamp: {videoCurrentTime.toFixed(2)}s / {videoDuration.toFixed(2)}s</span>
                                <button
                                  onClick={captureVideoFrame}
                                  className="px-3 py-1 bg-violet-600/20 hover:bg-violet-600/40 border border-violet-500/30 rounded-lg text-violet-300 text-[10px] font-bold tracking-wider uppercase transition-colors"
                                >
                                  Capture Current Frame
                                </button>
                              </div>

                              <input 
                                type="range" 
                                min={0} 
                                max={videoDuration || 100} 
                                step={0.01}
                                value={videoCurrentTime}
                                onChange={handleVideoScrub}
                                className="w-full accent-brand-accent h-1.5 rounded-lg bg-gray-800 cursor-pointer"
                              />
                            </div>
                          </div>
                        ) : (
                          /* Image Handling Frame */
                          <div className="relative aspect-video w-full bg-[#050209] flex items-center justify-center overflow-hidden">
                            <img 
                              src={originalImageUrl || ""} 
                              alt="Raw Source frame" 
                              className="w-full max-h-[420px] object-contain"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-3 left-3 px-3 py-1 bg-black/70 backdrop-blur-md rounded-full border border-white/15 text-[10px] font-mono tracking-widest uppercase text-violet-300">
                              Base Canvas Context
                            </div>
                          </div>
                        )}

                        {/* Top Delete & upload override options bar */}
                        <div className="absolute top-3 right-3 flex items-center gap-2 z-30">
                          <button
                            onClick={triggerFileUploadClick}
                            className="p-2 bg-black/70 backdrop-blur-md hover:bg-violet-950 rounded-xl border border-white/10 text-gray-300 hover:text-white transition-colors"
                            title="Replace Media"
                          >
                            <RefreshCw className="w-4 h-4" />
                          </button>
                          <button
                            onClick={clearSelection}
                            className="p-2 bg-black/70 backdrop-blur-md hover:bg-red-950 rounded-xl border border-white/10 text-gray-300 hover:text-red-400 transition-colors"
                            title="Clear Media"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    ) : (
                      /* Empty Upload Stage */
                      <div className="p-10 text-center space-y-4 max-w-md mx-auto py-14">
                        <div className="w-16 h-16 rounded-2xl bg-violet-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center mx-auto shadow-inner">
                          <Upload className="w-7 h-7" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-base font-display font-medium text-white">Drag and drop file into Sandbox</p>
                          <p className="text-xs text-gray-400 leading-relaxed">Supports JPEG, WebP, PNG, and MP4 formats. MP4 video frames will be extracted automatically.</p>
                        </div>
                        <div className="text-[11px] font-mono text-violet-300 font-bold tracking-wider uppercase bg-violet-950/40 py-1.5 px-4 rounded-xl border border-violet-500/15 inline-block">
                          Select Canvas Image/Video
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Prompt Sandbox and preset panels */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold tracking-wider font-mono text-gray-400 uppercase">Interactive Transform Instructions</label>
                      <button
                        onClick={() => setPrompt("Transform this scenery into an intense futuristic cyberpunk world with rain slick roads and magenta neon flare colors.")}
                        className="text-[10px] hover:text-white transition-colors text-violet-400 font-mono font-bold"
                      >
                        Reset to Cyberpunk defaults
                      </button>
                    </div>

                    <div className="glass-panel rounded-2xl p-4 border border-white/10 focus-within:border-violet-500/50 shadow-[0_0_20px_rgba(138,43,226,0.02)] transition-all duration-300">
                      <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder='Describe how you want the image to look... e.g., "Turn this photo into a cyberpunk city portrait with neon lights"'
                        className="w-full bg-transparent outline-none border-none text-gray-100 placeholder:text-gray-600 min-h-[90px] text-sm resize-none"
                      />
                      
                      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pt-4 border-t border-white/5">
                        <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1.5">
                          <Info className="w-3.5 h-3.5 text-brand-accent inline" />
                          No source? Gemini constructs from prompt directly!
                        </span>
                        
                        <button
                          onClick={handleSubmitTransformation}
                          disabled={isGenerating || !prompt.trim()}
                          className="px-6 py-3 bg-gradient-to-r from-brand-accent to-fuchsia-600 text-white font-bold text-sm tracking-wide rounded-xl shadow-lg shadow-violet-500/10 hover:shadow-violet-500/30 font-display flex items-center justify-center gap-2 duration-300 disabled:opacity-40 select-none active:scale-95 cursor-pointer"
                        >
                          {isGenerating ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              <span>Morphing...</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4 text-fuchsia-300" />
                              <span>Generate Transformation</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Chips Suggestions Preset container */}
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-bold font-mono tracking-widest text-gray-500 uppercase">Available Aesthetic Gradients</h4>
                      <div className="flex flex-wrap gap-2 pt-1 max-h-[160px] overflow-y-auto pr-1">
                        {SUGGESTIONS.map((sug, idx) => {
                          const isCurrentlySelected = prompt === sug.prompt;
                          return (
                            <button
                              key={idx}
                              onClick={() => selectSuggestedChip(sug)}
                              className={`px-3 py-2 rounded-xl text-xs text-left transition-all border outline-none active:scale-95 ${
                                isCurrentlySelected 
                                  ? 'bg-violet-950/70 text-violet-200 border-violet-500/50 shadow-[0_0_12px_rgba(138,43,226,0.15)]' 
                                  : 'bg-white/5 border-white/5 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/10'
                              }`}
                            >
                              <div className="font-bold tracking-tight">{sug.title}</div>
                              <div className="text-[9px] text-gray-500 font-mono mt-0.5 group-hover:text-gray-400">{sug.description}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                </div>

                {/* 2. Neural Generation Results stage (Right Col, spans 5 columns) */}
                <div className="lg:col-span-5">
                  <div className="glass-panel rounded-[2rem] p-6 border border-white/5 relative bg-gradient-to-b from-[#110721]/60 to-[#07030F]/80 shadow-[0_0_50px_rgba(138,43,226,0.04)] min-h-[500px] flex flex-col justify-between">
                    
                    {/* Header title */}
                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                      <span className="text-xs font-bold font-mono text-gray-400 tracking-wider">AESTHETIC CANVAS RENDERER</span>
                      {resultMode && (
                        <span className="px-2.5 py-0.5 rounded-full bg-violet-950 border border-violet-500/30 text-[9px] font-mono tracking-widest text-violet-400 uppercase font-black">
                          {resultMode.replace("-", " ")}
                        </span>
                      )}
                    </div>

                    <div className="my-8 flex-1 flex flex-col justify-center items-center">
                      <AnimatePresence mode="wait">
                        
                        {/* Static default state */}
                        {!resultImageUrl && !isGenerating && (
                          <motion.div
                            key="empty"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center p-6 space-y-4 opacity-40 max-w-xs mx-auto"
                          >
                            <div className="w-16 h-16 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-center mx-auto text-gray-400">
                              <ImageIcon className="w-6 h-6" />
                            </div>
                            <div className="space-y-1">
                              <h4 className="text-sm font-bold text-white tracking-wide">Ready for Transformation</h4>
                              <p className="text-xs text-gray-400 leading-relaxed">
                                Upload a photo or scrub an MP4 track, select an style chip and click Generate to run Gemini.
                              </p>
                            </div>
                          </motion.div>
                        )}

                        {/* Particle Generating state */}
                        {isGenerating && (
                          <motion.div
                            key="generating"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center space-y-6 py-12"
                          >
                            <div className="relative inline-block">
                              {/* Pulse particles decoration */}
                              <div className="w-24 h-24 border border-violet-500/20 border-t-brand-accent rounded-full animate-spin mx-auto" style={{ borderTopWidth: '3px' }} />
                              <Sparkles className="absolute inset-0 m-auto text-fuchsia-400 animate-pulse w-7 h-7" />
                              <div className="absolute top-0 left-0 w-24 h-24 bg-violet-500/10 rounded-full blur-xl animate-pulse" />
                            </div>
                            <div className="space-y-2">
                              <p className="text-violet-400 font-bold tracking-wide animate-pulse text-sm">VisionMorph Synthesis Active</p>
                              <p className="text-xs text-gray-500 max-w-xs font-mono tracking-tight mx-auto transition-all h-6">{loadingStep}</p>
                            </div>
                          </motion.div>
                        )}

                        {/* Rendering Completed Morph State */}
                        {resultImageUrl && !isGenerating && (
                          <motion.div
                            key="result"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="w-full space-y-5"
                          >
                            
                            {/* Side-by-side or stacked preview box */}
                            <div className="space-y-4">
                              
                              <div className="relative rounded-2xl overflow-hidden aspect-square border border-violet-500/20 bg-brand-dark flex items-center justify-center shadow-2xl shadow-violet-950/50">
                                <img 
                                  src={resultImageUrl} 
                                  alt="Synthesized Transformation Output" 
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute top-3 left-3 px-3 py-1 bg-violet-950/80 backdrop-blur-md rounded-full border border-violet-500/30 text-[9px] font-mono tracking-widest text-violet-300 font-semibold uppercase">
                                  Neural Frame Output
                                </div>
                              </div>

                              {originalImageUrl && (
                                <div className="grid grid-cols-2 gap-3 pt-2">
                                  <div className="rounded-xl overflow-hidden aspect-video border border-white/5 relative bg-brand-dark">
                                    <img 
                                      src={originalImageUrl} 
                                      alt="Original Base Input" 
                                      className="w-full h-full object-cover opacity-80"
                                      referrerPolicy="no-referrer"
                                    />
                                    <span className="absolute bottom-2 left-2 text-[9px] font-mono px-2 py-0.5 bg-black/75 backdrop-blur-sm rounded text-gray-400 uppercase">Input context</span>
                                  </div>

                                  <div className="rounded-xl overflow-hidden aspect-video border border-violet-500/20 relative bg-brand-dark shadow-[0_0_12px_rgba(138,43,226,0.15)]">
                                    <img 
                                      src={resultImageUrl} 
                                      alt="Outputs miniature" 
                                      className="w-full h-full object-cover"
                                      referrerPolicy="no-referrer"
                                    />
                                    <span className="absolute bottom-2 left-2 text-[9px] font-semibold font-mono px-2 py-0.5 bg-violet-950/80 backdrop-blur-sm rounded text-violet-300 uppercase">AI Morph</span>
                                  </div>
                                </div>
                              )}
                            </div>

                          </motion.div>
                        )}

                      </AnimatePresence>
                    </div>

                    {/* Result actions bar */}
                    <div className="space-y-4 pt-4 border-t border-white/5">
                      
                      {errorMsg && (
                        <div className="p-3 bg-red-950/40 border border-red-500/20 text-red-300 rounded-xl text-xs font-mono leading-relaxed select-text flex items-center gap-2">
                          <span>⚠️ Error: {errorMsg}</span>
                        </div>
                      )}

                      {resultImageUrl && !isGenerating ? (
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <button
                              onClick={handleDownload}
                              className="py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 duration-300 select-none cursor-pointer active:scale-95"
                            >
                              <Download className="w-4 h-4 text-violet-300" />
                              Download Art
                            </button>
                            
                            <button
                              onClick={() => setShareModalOpen(true)}
                              className="py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 duration-300 select-none cursor-pointer active:scale-95"
                            >
                              <Share2 className="w-4 h-4 text-violet-300" />
                              Share Creation
                            </button>
                          </div>
                          
                          <button
                            onClick={handleSubmitTransformation}
                            className="w-full py-3 bg-violet-600/10 hover:bg-violet-600/20 border border-violet-500/20 text-violet-300 hover:text-white rounded-xl text-xs font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 select-none cursor-pointer active:scale-95"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Regenerate with same instructions</span>
                          </button>
                        </div>
                      ) : (
                        <div className="text-center py-2 text-[10px] text-gray-500 font-mono tracking-tight">
                          Neural output pipeline offline ready.
                        </div>
                      )}
                    </div>

                  </div>
                </div>

              </div>

              {/* Inactive Canvas Renderer layout */}
              <canvas ref={canvasRef} className="hidden" />

            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Floating Share Dialog Modal overlay */}
      <AnimatePresence>
        {shareModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="glass-panel rounded-3xl p-6 max-w-md w-full border border-violet-500/30 text-left space-y-6 bg-brand-dark shadow-[0_0_50px_rgba(138,43,226,0.3)] relative"
            >
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <h3 className="text-lg font-display font-black tracking-tight text-white flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-brand-accent h-5 w-5" />
                  <span>Share Sandbox Morph</span>
                </h3>
                <button
                  onClick={() => setShareModalOpen(false)}
                  className="p-1 px-2 hover:bg-white/5 text-gray-400 hover:text-white rounded-lg transition-colors text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-gray-400 leading-relaxed">
                  Present your VisionMorph AI art prototype creation on other developer channels. Use the link below to load custom morph parameters.
                </p>

                {resultImageUrl && (
                  <div className="rounded-xl overflow-hidden aspect-video border border-white/5 bg-[#050209] flex items-center justify-center relative">
                    <img src={resultImageUrl} alt="Art to share" className="w-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}

                <div className="glass-panel p-3 rounded-xl flex items-center justify-between border border-white/5 text-xs text-violet-300 font-mono gap-3 relative">
                  <span className="truncate flex-1 select-all">{window.location.href}</span>
                  
                  <button
                    onClick={handleCopyLink}
                    className="p-2 bg-brand-accent text-white rounded-lg transition-all flex items-center gap-1 active:scale-95 cursor-pointer text-xs shrink-0 font-bold"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-300" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex justify-end">
                <button
                  onClick={() => setShareModalOpen(false)}
                  className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 select-none cursor-pointer"
                >
                  Close Dialogue
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Humble Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-brand-dark/90 py-10 mt-20 text-center text-xs text-gray-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 VisionMorph AI. Powered safely via Google Gemini & Imagen 3 models.</p>
          <div className="flex gap-4">
            <a href="https://ai.studio/build" className="hover:text-brand-accent transition-colors">Developer Console</a>
            <span>•</span>
            <span className="text-violet-500">Sandbox v2.0-Alpha</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
