import React, { useState, useEffect } from 'react';
import { Gavel, Volume2, VolumeX, Terminal, Shield, Sparkles, LogOut, Star, UserCheck } from 'lucide-react';
import { getMuted, setMuted, playSound } from '../utils/audio';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isLoggedIn: boolean;
  isAdmin: boolean;
  onLogout: () => void;
  onOpenAuth: () => void;
  clientName?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  isLoggedIn,
  isAdmin,
  onLogout,
  onOpenAuth,
  clientName,
}) => {
  const [muted, setMutedState] = useState(getMuted());
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMuteToggle = () => {
    const nextState = !muted;
    setMuted(nextState);
    setMutedState(nextState);
    if (!nextState) {
      setTimeout(() => playSound('coin'), 100);
    }
  };

  const navTo = (tab: string) => {
    playSound('click');
    setCurrentTab(tab);
  };

  return (
    <header
      className={`sticky top-4 z-50 mx-4 max-w-7xl lg:mx-auto transition-all duration-300 border-4 border-black rounded-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${
        scrolled ? 'bg-[#FF7ED4]/95 backdrop-blur py-2' : 'bg-[#FF7ED4] py-4'
      }`}
      id="main-app-header"
    >
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo Section */}
        <div
          onClick={() => navTo('home')}
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-logo"
        >
          {/* Flat 8-bit checkerbox alongside the yellow gavel box */}
          <div className="flex items-center gap-1.5 bg-white border-2 border-black p-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <div className="w-8 h-8 bg-white border border-black flex flex-wrap">
              <div className="w-1/2 h-1/2 bg-black"></div><div className="w-1/2 h-1/2 bg-white"></div>
              <div className="w-1/2 h-1/2 bg-white"></div><div className="w-1/2 h-1/2 bg-black"></div>
            </div>
          </div>
          <div className="flex flex-col">
            <h1
              className="text-xl sm:text-2xl font-bold tracking-tight text-black flex items-center gap-1 select-none"
              style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.8rem' }}
            >
              THEWAIZ JUSTICE
            </h1>
            <span className="text-[10px] font-mono font-bold text-black uppercase tracking-widest mt-0.5">
              Bubblegum & Ice King Courtroom
            </span>
          </div>
        </div>

        {/* Playful Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 font-mono font-bold text-sm">
          <button
            onClick={() => navTo('home')}
            className={`px-3 py-1.5 border-2 rounded transition-all ${
              currentTab === 'home'
                ? 'bg-pink-500 text-white border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-x-0.5 translate-y-0.5'
                : 'bg-white hover:bg-yellow-200 text-black border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)]'
            }`}
            id="nav-home-btn"
          >
            🏰 LOBBY
          </button>
          
          <button
            onClick={() => navTo('lawyers')}
            className={`px-3 py-1.5 border-2 rounded transition-all ${
              currentTab === 'lawyers'
                ? 'bg-emerald-500 text-white border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-x-0.5 translate-y-0.5'
                : 'bg-white hover:bg-yellow-200 text-black border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)]'
            }`}
            id="nav-lawyers-btn"
          >
            🦸 GUILD PARTNERS
          </button>

          {isLoggedIn && !isAdmin && (
            <button
              onClick={() => navTo('dashboard')}
              className={`px-3 py-1.5 border-2 rounded transition-all flex items-center gap-1.5 ${
                currentTab === 'dashboard'
                  ? 'bg-blue-500 text-white border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-x-0.5 translate-y-0.5'
                  : 'bg-white hover:bg-yellow-200 text-black border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)]'
              }`}
              id="nav-dashboard-user-btn"
            >
              <UserCheck className="w-4 h-4" /> CLIENT PORTAL
            </button>
          )}

          {isLoggedIn && isAdmin && (
            <button
              onClick={() => navTo('admin')}
              className={`px-3 py-1.5 border-2 rounded transition-all flex items-center gap-1.5 ${
                currentTab === 'admin'
                  ? 'bg-indigo-600 text-white border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-x-0.5 translate-y-0.5'
                  : 'bg-white hover:bg-yellow-200 text-black border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)]'
              }`}
              id="nav-dashboard-admin-btn"
            >
              <Terminal className="w-4 h-4" strokeWidth={2.5} /> STAFF TERMINAL
            </button>
          )}
        </nav>

        {/* Auth status & Audio controls */}
        <div className="flex items-center gap-3">
          {/* Audio Chiptune Button */}
          <button
            onClick={handleMuteToggle}
            className={`p-2 border-2 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all ${
              muted ? 'bg-rose-100 hover:bg-rose-200' : 'bg-green-100 hover:bg-green-200'
            }`}
            title={muted ? 'Turn Sound On' : 'Mute Sound'}
            id="sound-opt-toggle"
          >
            {muted ? <VolumeX className="w-5 h-5 text-rose-600" /> : <Volume2 className="w-5 h-5 text-green-600 animate-pulse" />}
          </button>

          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <span className="hidden md:inline font-mono text-xs text-black border-b border-black pb-0.5 max-w-[120px] truncate">
                👾 {clientName || (isAdmin ? 'Admin Counselor' : 'Logged In')}
              </span>
              <button
                onClick={() => {
                  playSound('laser');
                  onLogout();
                }}
                className="px-3 py-1.5 bg-red-400 hover:bg-red-500 text-black border-2 border-black text-xs font-bold font-mono rounded flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-px active:translate-y-px active:shadow-none transition-all"
                id="header-logout-btn"
              >
                <LogOut className="w-3.5 h-3.5" /> LOGOUT
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                playSound('powerUp');
                onOpenAuth();
              }}
              className="px-4 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black font-bold font-mono text-xs rounded shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center gap-1.5"
              id="header-join-btn"
            >
              <Sparkles className="w-3.5 h-3.5" /> JOIN GUILD
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
