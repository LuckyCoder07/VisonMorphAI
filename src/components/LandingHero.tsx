import { motion } from "motion/react";
import { Sparkles, ArrowRight, Eye, RefreshCw, Star, Flame } from "lucide-react";

interface LandingHeroProps {
  onStartWorkspace: () => void;
}

export default function LandingHero({ onStartWorkspace }: LandingHeroProps) {
  const sampleTransforms = [
    {
      title: "Cyberpunk City",
      badge: "Sci-Fi",
      before: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=500&q=80",
      after: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&q=80",
    },
    {
      title: "Anime Wizard",
      badge: "Art Style",
      before: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80",
      after: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&q=80",
    },
  ];

  return (
    <div className="relative overflow-hidden pt-10 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Visual background lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center space-y-12">
        {/* Hype Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-900/40 border border-violet-500/30 text-xs text-violet-300 font-mono"
        >
          <Sparkles className="w-3.5 h-3.5 text-fuchsia-400 animate-pulse" />
          <span>V2.0 Core Engine Integrated</span>
        </motion.div>

        {/* Hero Headline */}
        <div className="space-y-6 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tight leading-[1.1] text-white"
          >
            Transform Your Images <br />
            with <span className="bg-gradient-to-r from-violet-400 via-fuchsia-500 to-indigo-400 text-gradient glow-text">AI Imagination</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-400 text-lg sm:text-xl font-normal max-w-2xl mx-auto leading-relaxed"
          >
            Upload a photo or extract a clean frame from any video, specify a prompt, and watch Gemini morph it into custom conceptual art.
          </motion.p>
        </div>

        {/* CTA Launch Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center"
        >
          <button
            onClick={onStartWorkspace}
            className="group relative px-8 py-4 bg-gradient-to-r from-brand-accent to-fuchsia-600 rounded-2xl hover:brightness-110 font-bold tracking-wide text-white transition-all shadow-[0_0_30px_rgba(138,43,226,0.3)] hover:shadow-[0_0_40px_rgba(138,43,226,0.5)] flex items-center gap-3 duration-300 transform active:scale-95"
          >
            <span>Enter Innovation Workspace</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </motion.div>

        {/* Showcase comparison layout */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto pt-8"
        >
          {sampleTransforms.map((sample, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-3xl p-5 border border-white/5 relative overflow-hidden group hover:border-violet-500/20 hover:shadow-[0_0_20px_rgba(138,43,226,0.1)] transition-all duration-300"
            >
              <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-violet-950/80 border border-violet-500/20 text-[10px] font-mono font-bold uppercase tracking-wider text-violet-300">
                {sample.badge}
              </div>

              {/* Side by side comparison */}
              <div className="grid grid-cols-2 gap-3 relative mt-6">
                <div className="relative rounded-2xl overflow-hidden aspect-square border border-white/5 group-hover:scale-[1.02] transition-transform duration-300">
                  <img
                    src={sample.before}
                    alt="Original raw input"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-sm py-1.5 text-center text-[10px] font-mono text-gray-400 border-t border-white/5">
                    Original
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden aspect-square border border-violet-500/20 group-hover:scale-[1.02] transition-transform duration-300 shadow-[0_0_15px_rgba(138,43,226,0.1)]">
                  <img
                    src={sample.after}
                    alt="VisionMorph AI result"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-violet-950/70 backdrop-blur-sm py-1.5 text-center text-[10px] font-mono text-violet-300 border-t border-violet-500/20 font-semibold">
                    VisionMorph Output
                  </div>
                </div>
              </div>

              {/* Title & Stats snippet */}
              <div className="mt-5 flex justify-between items-center px-1">
                <div className="text-left">
                  <h3 className="text-sm font-bold text-white tracking-wide">{sample.title}</h3>
                  <p className="text-xs text-gray-500">Transformed in 3.4s</p>
                </div>
                <div className="flex gap-1 text-violet-400">
                  <Star className="w-3.5 h-3.5 fill-violet-400/20" />
                  <Star className="w-3.5 h-3.5 fill-violet-400/20" />
                  <Star className="w-3.5 h-3.5 fill-violet-400/20" />
                  <Star className="w-3.5 h-3.5 fill-violet-400/20" />
                  <Star className="w-3.5 h-3.5 fill-violet-400/20" />
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Feature Highlights Grid */}
        <div className="pt-16 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/5 text-left space-y-3">
            <div className="w-10 h-10 rounded-xl bg-violet-600/10 flex items-center justify-center border border-violet-500/20">
              <Eye className="w-5 h-5 text-violet-400" />
            </div>
            <h4 className="font-display font-bold text-white">Full Video Frame Grabber</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Upload an MP4 video, scrub or seek in real-time, and extract the exact frame as a crisp high-res canvas.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/5 text-left space-y-3">
            <div className="w-10 h-10 rounded-xl bg-fuchsia-600/10 flex items-center justify-center border border-fuchsia-500/20">
              <Flame className="w-5 h-5 text-fuchsia-400" />
            </div>
            <h4 className="font-display font-bold text-white">Preset & Guided Chips</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Instantly select from style presets like Cyberpunk, Pixar, Studio Portrait, or Anime to style your canvas.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/5 text-left space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/10 flex items-center justify-center border border-indigo-500/20">
              <RefreshCw className="w-5 h-5 text-indigo-400" />
            </div>
            <h4 className="font-display font-bold text-white">Smart Gemini Resilience</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Dual-engine fallback processes direct edits or uses deep image reading to generate precision artwork via Imagen 3.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
