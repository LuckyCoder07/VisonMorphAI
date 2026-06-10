import { Sparkles, History, Layers, Crown, Home } from "lucide-react";

interface NavbarProps {
  currentTab: 'landing' | 'workspace' | 'history';
  onTabChange: (tab: 'landing' | 'workspace' | 'history') => void;
  hasHistory: boolean;
}

export default function Navbar({ currentTab, onTabChange, hasHistory }: NavbarProps) {
  return (
    <nav className="relative z-50 glass-panel border-b border-white/5 sticky top-0 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo and Title */}
          <button 
            onClick={() => onTabChange('landing')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-all duration-300">
              <Sparkles className="text-white w-5 h-5 group-hover:rotate-12 transition-transform" />
            </div>
            <div className="text-left">
              <span className="text-xl font-display font-extrabold tracking-tight text-white">
                VisionMorph <span className="text-brand-accent glow-text">AI</span>
              </span>
              <p className="text-[10px] font-mono tracking-widest text-violet-400 uppercase">Prototype Engine</p>
            </div>
          </button>

          {/* Navigation Links */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => onTabChange('landing')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                currentTab === 'landing'
                  ? 'bg-violet-500/10 text-violet-300 border border-violet-500/20 shadow-[0_0_12px_rgba(138,43,226,0.1)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Home className="w-4 h-4" />
              Home
            </button>

            <button
              onClick={() => onTabChange('workspace')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                currentTab === 'workspace'
                  ? 'bg-violet-500/10 text-violet-300 border border-violet-500/20 shadow-[0_0_12px_rgba(138,43,226,0.1)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Layers className="w-4 h-4" />
              Workspace
            </button>

            <button
              onClick={() => onTabChange('history')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all relative ${
                currentTab === 'history'
                  ? 'bg-violet-500/10 text-violet-300 border border-violet-500/20 shadow-[0_0_12px_rgba(138,43,226,0.1)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <History className="w-4 h-4" />
              History
              {hasHistory && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-fuchsia-500 rounded-full animate-pulse" />
              )}
            </button>
          </div>

          {/* Premium / CTA Button */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onTabChange('workspace')}
              className="px-5 py-2 sm:py-2.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl text-xs sm:text-sm font-bold tracking-wide hover:brightness-110 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 transition-all flex items-center gap-2 duration-300 active:scale-95"
            >
              <Crown className="w-4 h-4 text-amber-200" />
              <span>Get Pro Access</span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile navigation tab list (visible only on tiny screens) */}
      <div className="flex sm:hidden items-center justify-around py-3 border-t border-white/5 bg-brand-dark/80 px-4">
        <button
          onClick={() => onTabChange('landing')}
          className={`flex flex-col items-center gap-0.5 text-xs font-semibold ${
            currentTab === 'landing' ? 'text-violet-400' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>
        <button
          onClick={() => onTabChange('workspace')}
          className={`flex flex-col items-center gap-0.5 text-xs font-semibold ${
            currentTab === 'workspace' ? 'text-violet-400' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Workspace</span>
        </button>
        <button
          onClick={() => onTabChange('history')}
          className={`flex flex-col items-center gap-0.5 text-xs font-semibold ${
            currentTab === 'history' ? 'text-violet-400' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <History className="w-4 h-4" />
          <span>History</span>
        </button>
      </div>

    </nav>
  );
}
