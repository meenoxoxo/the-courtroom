import React, { useState } from 'react';
import { LAWYERS, CASE_TYPES, SEEDED_ANNOUNCEMENTS } from '../data';
import { PixelAvatar } from './PixelAvatar';
import { playSound } from '../utils/audio';
import { Scale, ShieldCheck, Dumbbell, Sparkles, HelpCircle, Trophy, Swords, Zap, Coins } from 'lucide-react';

interface LandingPageProps {
  onJoinGuild: () => void;
  onSetTab: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onJoinGuild, onSetTab }) => {
  const [selectedLawyer, setSelectedLawyer] = useState<string>(LAWYERS[0].id);
  // Retainer Estimator states
  const [estimateCaseType, setEstimateCaseType] = useState<string>(CASE_TYPES[0]);
  const [severity, setSeverity] = useState<number>(3); // 1-5 scale
  const [cookieCount, setCookieCount] = useState<number>(50);
  const [calculatedCoins, setCalculatedCoins] = useState<number>(150);
  const [showEstimateResult, setShowEstimateResult] = useState<boolean>(false);

  const calculateRetainerCost = () => {
    playSound('coin');
    const baseFee = 50;
    const severityMultiplier = severity * 25;
    const cookieTax = Math.floor(cookieCount * 1.5);
    const total = baseFee + severityMultiplier + cookieTax;
    setCalculatedCoins(total);
    setShowEstimateResult(true);
  };

  const selectedLawyerData = LAWYERS.find(l => l.id === selectedLawyer) || LAWYERS[0];

  return (
    <div className="space-y-16 pb-24" id="home-lobby-container">
      {/* 8-Bit Hero Section */}
      <section className="relative overflow-hidden bg-[#FFDE59] border-4 border-black mx-4 my-8 p-8 sm:p-16 text-center rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        {/* Retro design grid decorations */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#000_2px,transparent_2px),linear-gradient(to_bottom,#000_2px,transparent_2px)] bg-[size:16px_16px]" />
        
        <div className="max-w-4xl mx-auto space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black text-[#FFDE59] font-mono font-bold text-xs rounded-full uppercase tracking-wider animate-pulse border border-black">
            <Sparkles className="w-3.5 h-3.5" /> Established in Circuit Court 🖥️
          </div>
 
          <h2 
            className="text-2xl sm:text-4xl md:text-6xl font-black text-black leading-none drop-shadow-[4px_4px_0_white]"
            style={{ fontFamily: "'Press Start 2P', monospace", lineHeight: '1.2' }}
          >
            Sued for Eating <br />
            <span className="text-pink-600 block sm:inline mt-2">Too Many Cookies?</span>
          </h2>
 
          <p className="text-lg md:text-xl font-mono font-bold text-gray-800 max-w-2xl mx-auto leading-relaxed border-4 border-black bg-white p-4 rounded-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            🏛️ Welcome to the <span className="text-pink-600">Bubblegum & Ice King Courtroom</span>, where your pixel legal battles are won! We defend adventurers, code-architects, digital snack grabbers, and accidental wizard glitches.
          </p>
 
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
               onClick={() => {
                 playSound('powerUp');
                 onJoinGuild();
               }}
               className="w-full sm:w-auto px-8 py-4 bg-pink-500 hover:bg-pink-400 text-white font-mono font-black text-lg border-4 border-black rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
               id="hero-initialize-quest-btn"
             >
               🎮 START LEGAL QUEST (LOGIN/JOIN)
             </button>
             <button
               onClick={() => {
                 playSound('click');
                 const target = document.getElementById('retainer-calculator-section');
                 if (target) target.scrollIntoView({ behavior: 'smooth' });
               }}
               className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-yellow-100 text-black font-mono font-bold text-md border-4 border-black rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
               id="hero-calculate-coins-btn"
             >
               🪙 GOLD COIN CALCULATOR
             </button>
          </div>
        </div>
 
        {/* Dynamic decorative pixel art boxes floating */}
        <div className="hidden lg:block absolute left-8 top-12 bg-white border-4 border-black p-2 rounded shadow-[4px_4px_0_#111]">
          <PixelAvatar id="client_wizard" size={72} hoverEffect={true} />
          <div className="font-mono text-[10px] font-bold mt-1 text-black">Gavel Wizard</div>
        </div>
        <div className="hidden lg:block absolute right-8 top-12 bg-white border-4 border-black p-2 rounded shadow-[4px_4px_0_#111]">
          <PixelAvatar id="client_bandit" size={72} hoverEffect={true} />
          <div className="font-mono text-[10px] font-bold mt-1 text-pink-600">Wanted Bandit</div>
        </div>
      </section>
 
      {/* Main Guild Bulletin Board & Daily Quests */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="border-4 border-black bg-black p-1.5 rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]" id="guild-quests-board">
          <div className="bg-[#FFDE59] border-4 border-black p-4 rounded-xl">
            {/* Board Header */}
            <div className="flex items-center justify-between border-b-4 border-black pb-4 mb-6">
              <div className="flex items-center gap-3">
                <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-black" strokeWidth={2.5} />
                <h3 className="text-xs sm:text-xl font-bold text-black" style={{ fontFamily: "'Press Start 2P', monospace" }}>
                  GUILD BULLETIN BOARD
                </h3>
              </div>
              <span className="bg-black text-yellow-300 font-mono font-black text-xs px-2.5 py-1 rounded">
                ⚡ LIVE UPDATES
              </span>
            </div>
 
            {/* Grid of Announcements */}
            <div className="grid md:grid-cols-3 gap-4">
              {SEEDED_ANNOUNCEMENTS.map((ann, idx) => (
                <div 
                  key={ann.id}
                  className="bg-white border-4 border-black p-4 rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden flex flex-col justify-between hover:translate-y-[-2px] transition-all"
                  id={`announcement-card-${idx}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b-2 border-black/15 pb-1.5">
                      <span className="font-mono text-xs font-black text-pink-600 uppercase">
                        📢 Bullet No. {idx + 1}
                      </span>
                      <span className="font-mono text-[10px] text-gray-500 font-bold">
                        {ann.timestamp}
                      </span>
                    </div>
                    <p className="font-mono text-sm font-bold text-gray-800 leading-relaxed">
                      {ann.message}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-black/5 mt-3 flex items-center justify-between">
                    <span className="font-mono text-xs text-black font-semibold bg-yellow-200 px-1.5 py-0.5 border border-black rounded">
                      Reporter: {ann.author}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Practice Realm Specialties (Practice Areas) */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <h3 className="text-sm sm:text-2xl font-bold text-black" style={{ fontFamily: "'Press Start 2P', monospace" }}>
            PRACTICE REALMS
          </h3>
          <p className="text-sm font-bold font-mono text-pink-600 max-w-xl mx-auto">
            Choose a legal defense category matching your pixel predicament. Our wizards specialize across all digital realms.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" id="practice-realms-grid">
          {/* Category 1 */}
          <div className="bg-white hover:bg-pink-100/50 border-4 border-black p-5 rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="p-3 bg-pink-400 border-2 border-black rounded-lg w-fit group-hover:bg-pink-500 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Coins className="w-6 h-6 text-black" />
              </div>
              <h4 className="text-lg font-bold font-mono text-black">Realm 1: Cookie Cache & Pastry Piracy</h4>
              <p className="font-mono text-xs text-gray-700 leading-normal">
                Under server-wide guidelines, did you accept cookies you were not legally supposed to eat? We draft "Tasty Defense Exemption Deeds" for instant acquittals.
              </p>
            </div>
            <div className="mt-6 flex justify-between items-center bg-gray-50 border-2 border-black px-2 py-1 rounded font-mono font-bold text-xs shadow-[2px_2px_0_#000]">
              <span>Difficulty Rating</span>
              <span className="text-amber-500">⭐ ⭐</span>
            </div>
          </div>

          {/* Category 2 */}
          <div className="bg-white hover:bg-[#00FF41]/10 border-4 border-black p-5 rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="p-3 bg-[#00FF41] border-2 border-black rounded-lg w-fit group-hover:bg-emerald-500 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Swords className="w-6 h-6 text-black" />
              </div>
              <h4 className="text-lg font-bold font-mono text-black">Realm 2: Blocky Boundary Disputes</h4>
              <p className="font-mono text-xs text-gray-700 leading-normal">
                Accused of placing building blocks on another player's grid? We handle Minecraft property damages, pixel vandalism, and floating estate layout disputes.
              </p>
            </div>
            <div className="mt-6 flex justify-between items-center bg-gray-50 border-2 border-black px-2 py-1 rounded font-mono font-bold text-xs shadow-[2px_2px_0_#000]">
              <span>Difficulty Rating</span>
              <span className="text-amber-500">⭐ ⭐ ⭐</span>
            </div>
          </div>

          {/* Category 3 */}
          <div className="bg-white hover:bg-[#FFDE59]/15 border-4 border-black p-5 rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="p-3 bg-[#FFDE59] border-2 border-black rounded-lg w-fit group-hover:bg-yellow-500 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Zap className="w-6 h-6 text-black" strokeWidth={2.5} />
              </div>
              <h4 className="text-lg font-bold font-mono text-black">Realm 3: Platformer Fall & Physics Suits</h4>
              <p className="font-mono text-xs text-gray-700 leading-normal">
                Accidentally triggered a gravity glitch? Fell down a bottomless canyon due to non-rendered safety rail blocks? We sue the Level Architects on your behalf.
              </p>
            </div>
            <div className="mt-6 flex justify-between items-center bg-gray-50 border-2 border-black px-2 py-1 rounded font-mono font-bold text-xs shadow-[2px_2px_0_#000]">
              <span>Difficulty Rating</span>
              <span className="text-amber-500">⭐ ⭐ ⭐ ⭐</span>
            </div>
          </div>

          {/* Category 4 */}
          <div className="bg-white hover:bg-blue-100/50 border-4 border-black p-5 rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="p-3 bg-blue-400 border-2 border-black rounded-lg w-fit group-hover:bg-blue-500 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Scale className="w-6 h-6 text-black" />
              </div>
              <h4 className="text-lg font-bold font-mono text-black">Realm 4: Intellectual Synth plagiaries</h4>
              <p className="font-mono text-xs text-gray-700 leading-normal">
                Protect your classic sine waves and digital tracks from aggressive copyright bots that do not understand harmonic modulation or sampling exemptions.
              </p>
            </div>
            <div className="mt-6 flex justify-between items-center bg-gray-50 border-2 border-black px-2 py-1 rounded font-mono font-bold text-xs shadow-[2px_2px_0_#000]">
              <span>Difficulty Rating</span>
              <span className="text-amber-500">⭐ ⭐ ⭐ ⭐ ⭐</span>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Founders / 8-Bit Character Sheets/RPG stats */}
      <section className="max-w-7xl mx-auto px-4 space-y-8" id="partners-character-sheets">
        <div className="text-center space-y-2">
          <h3 className="text-sm sm:text-2xl font-bold text-black" style={{ fontFamily: "'Press Start 2P', monospace" }}>
            GUILD PARTNERS
          </h3>
          <p className="text-sm font-bold font-mono text-pink-600">
            Click on a partner to inspect their authentic Legal Character Sheet and attributes.
          </p>
        </div>

        {/* Portrat grid + sheet interface */}
        <div className="bg-white border-4 border-black rounded-2xl p-4 sm:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col lg:flex-row gap-8">
          {/* Left panel: Portrait select */}
          <div className="lg:w-1/3 flex flex-col justify-between border-4 border-black bg-white rounded-xl p-4 shadow-[4px_4px_0_rgba(0,0,0,0.15)]">
            <span className="text-xs font-mono font-black text-gray-400 uppercase tracking-widest block mb-4 border-b border-gray-100 pb-2 text-center">
              ⚔️ Select Defender ⚔️
            </span>
            <div className="grid grid-cols-2 gap-4">
              {LAWYERS.map((lawyer) => (
                <button
                  key={lawyer.id}
                  onClick={() => {
                    playSound('click');
                    setSelectedLawyer(lawyer.id);
                  }}
                  className={`border-4 border-black p-3 rounded-lg flex flex-col items-center gap-2 transition-all ${
                    selectedLawyer === lawyer.id
                      ? 'bg-yellow-100 border-pink-500 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] scale-[1.03]'
                      : 'bg-stone-50 hover:bg-stone-100 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                  }`}
                  id={`select-lawyer-btn-${lawyer.id}`}
                >
                  <PixelAvatar id={lawyer.avatarId} size={50} />
                  <span className="font-mono text-xs font-bold text-center leading-tight">
                    {lawyer.name}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-6 border-t border-black/10 pt-4">
              <div className="bg-amber-100 border-2 border-black p-3 rounded-md font-mono text-[11px] font-bold text-[#854D0E] text-center">
                ⚖️ 100% Certified Legal Avengers and Code-Saviors
              </div>
            </div>
          </div>

          {/* Right panel: Static screen display */}
          <div className="lg:w-2/3 flex flex-col justify-between bg-black border-4 border-black text-[#10B981] font-mono p-6 sm:p-8 rounded-xl shadow-[inset_0_0_12px_rgba(16,185,129,0.5)] relative overflow-hidden">
            {/* CRT monitor style grid line */}
            <div className="absolute inset-x-0 top-0 h-1 bg-[#10B981]/15 animate-pulse" />
            
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#10B981]/30 pb-4">
                <div className="flex items-center gap-4">
                  <div className="p-1.5 bg-neutral-900 border-2 border-[#10B981] rounded">
                    <PixelAvatar id={selectedLawyerData.avatarId} size={64} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white flex items-center gap-2">
                      {selectedLawyerData.name} <span className="text-xs text-yellow-500">Lv.99</span>
                    </h4>
                    <span className="text-xs font-bold text-[#34D399] uppercase bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/20">
                      🛡️ {selectedLawyerData.title}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-[#10B981]/10 border border-[#10B981]/40 px-3 py-1.5 rounded">
                  <span className="text-xs text-gray-400">WIN RATE:</span>
                  <span className="text-sm font-bold text-white tracking-widest animate-pulse" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.8rem' }}>
                    {selectedLawyerData.winRate}
                  </span>
                </div>
              </div>

              {/* Bio & Specialty */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-zinc-400 uppercase tracking-widest block mb-1">🔍 Legal Domain:</span>
                    <p className="text-sm text-[#34D399] font-bold">
                      {selectedLawyerData.specialty}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-400 uppercase tracking-widest block mb-1">📜 Background Scroll:</span>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {selectedLawyerData.bio}
                    </p>
                  </div>
                </div>

                {/* RPG Attributes */}
                <div className="space-y-3 bg-[#111] p-4 border border-[#10B981]/20 rounded-lg">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block border-b border-[#10B981]/20 pb-1 mb-2">
                    🛠️ Lawyer RPG Stats
                  </span>

                  {/* Stat: Court Power */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>🔨 HAMMER POWER</span>
                      <span className="text-white">{selectedLawyerData.statPower}/100</span>
                    </div>
                    <div className="h-2.5 w-full bg-zinc-800 border border-[#10B981]/20 rounded-full overflow-hidden">
                      <div className="h-full bg-pink-500 rounded-full" style={{ width: `${selectedLawyerData.statPower}%` }} />
                    </div>
                  </div>

                  {/* Stat: Charisma */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>🗣️ JURY CHARISMA</span>
                      <span className="text-white">{selectedLawyerData.statCharisma}/100</span>
                    </div>
                    <div className="h-2.5 w-full bg-zinc-800 border border-[#10B981]/20 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${selectedLawyerData.statCharisma}%` }} />
                    </div>
                  </div>

                  {/* Stat: Wisdom */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>🦉 LEGAL WISDOM</span>
                      <span className="text-white">{selectedLawyerData.statWisdom}/100</span>
                    </div>
                    <div className="h-2.5 w-full bg-zinc-800 border border-[#10B981]/20 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${selectedLawyerData.statWisdom}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Quote bubble */}
              <div className="bg-[#111] border-l-4 border-pink-500 p-3 rounded font-mono text-center relative mt-4 italic text-white flex items-center justify-center gap-1.5 text-xs">
                🎭 "{selectedLawyerData.quote}"
              </div>
            </div>
            
            <div className="mt-6 text-right border-t border-[#10B981]/10 pt-3">
              <span className="text-[10px] text-[#10B981]/50 tracking-widest font-mono">
                PIXEL_GAVEL_OS v4.1 - ENCRYPTION SECURE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Retainer Fee Gold Coin Estimator */}
      <section className="max-w-4xl mx-auto px-4" id="retainer-calculator-section">
        <div className="border-4 border-black bg-white rounded-2xl p-4 sm:p-10 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative animate-fade-in">
          <div className="absolute top-[-20px] left-10 bg-[#FFDE59] px-4 py-1.5 border-4 border-black rounded text-black font-semibold font-mono text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-black animate-spin" /> RETRO RETAINER ESTIMATOR
          </div>

          <div className="space-y-6 pt-4">
            <p className="font-mono text-xs font-bold text-gray-600">
              Input factors mapping to your current predicament to calculate the security retainer cost in virtual gold coins!
            </p>

            <div className="grid sm:grid-cols-2 gap-6 font-mono font-bold text-sm">
              <div className="space-y-4">
                {/* Field 1 */}
                <div className="space-y-2">
                  <label className="text-black flex items-center gap-1">📜 Case Predicament Type</label>
                  <select
                    value={estimateCaseType}
                    onChange={(e) => {
                      playSound('click');
                      setEstimateCaseType(e.target.value);
                    }}
                    className="w-full bg-white content-box border-4 border-black p-2.5 focus:outline-none focus:bg-amber-50"
                  >
                    {CASE_TYPES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                {/* Field 2 */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-black flex items-center gap-1">⚡ Trouble Severity Level</label>
                    <span className="text-pink-600">Level {severity}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={severity}
                    onChange={(e) => {
                      playSound('click');
                      setSeverity(Number(e.target.value));
                    }}
                    className="w-full accent-pink-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-gray-500">
                    <span>Minor Oopsie</span>
                    <span>System Glitch</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {/* Field 3 */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-black">🍪 Cookie Files Eaten (Client Cache)</label>
                    <span className="text-emerald-500">{cookieCount} cookies</span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    max="1000"
                    value={cookieCount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setCookieCount(val);
                    }}
                    className="w-full bg-white border-4 border-black p-2.5 focus:outline-none"
                  />
                  <span className="text-[10px] text-zinc-500 block">
                    *Each cookie carries a standard legal verification fee of 1.5 gold coins.
                  </span>
                </div>

                <div className="pt-2">
                  <button
                    onClick={calculateRetainerCost}
                    className="w-full px-4 py-3 bg-yellow-400 hover:bg-yellow-300 text-black border-4 border-black rounded shadow-[4px_4px_0_rgba(1,1,1,1)] hover:translate-x-px hover:translate-y-px hover:shadow-none transition-all"
                  >
                    🧮 CALCULATE LEGAL BOND VALUE
                  </button>
                </div>
              </div>
            </div>

            {/* Simulated Estimate Response */}
            {showEstimateResult && (
              <div 
                className="bg-yellow-100 border-4 border-dashed border-yellow-500 p-5 rounded-lg text-center space-y-3 font-mono"
                id="estimater-result-box"
              >
                <div className="text-xs font-black text-[#854D0E] uppercase tracking-widest flex items-center justify-center gap-2">
                  👑 Retainer Estimate Computed! 👑
                </div>
                <div className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-black text-black">
                  💰 {calculatedCoins} <span className="text-amber-500 font-mono text-sm uppercase">Gold Coins</span>
                </div>
                <p className="text-xs text-[#854D0E] font-bold max-w-lg mx-auto leading-relaxed">
                  "Based on eating <strong className="text-pink-600">{cookieCount} cookies</strong> and facing troubleshooting severity <strong className="text-indigo-600">{severity}</strong>, we estimate a courtroom retainer of {calculatedCoins} coins is sufficient to mount a magnificent code defense. Full escrow integration is active."
                </p>
                <button
                  onClick={() => {
                    playSound('powerUp');
                    onSetTab('dashboard');
                  }}
                  className="px-4 py-2 bg-black hover:bg-zinc-800 text-white border-2 border-black font-semibold text-xs rounded transition-all inline-block mt-2"
                >
                  🚀 LOG IN TO ASSIGN TO CASE PORTAL NOW
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Funny User Testimonials */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <h3 className="text-sm sm:text-2xl font-bold text-black" style={{ fontFamily: "'Press Start 2P', monospace" }}>
            GUILD REVIEWS
          </h3>
          <p className="text-sm font-bold font-mono text-pink-600">
            Real feedback from legendary clients who evaded severe pixel game-overs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8" id="testimonials-scroller">
          {/* Testimonial 1 */}
          <div className="bg-white border-4 border-black p-6 rounded-lg shadow-[5px_5px_0_rgba(0,0,0,1)] relative flex gap-4 hover:translate-y-[-2px] transition-all">
            <div className="flex-shrink-0">
              <PixelAvatar id="client_bandit" size={54} />
            </div>
            <div className="space-y-2 font-mono">
              <div className="flex items-center gap-1 text-yellow-500 text-xs text-amber-500 font-bold">
                ⭐⭐⭐⭐⭐ <span className="text-gray-400 ml-1">Bowser K.</span>
              </div>
              <p className="text-xs leading-relaxed font-bold text-gray-800">
                "They saved me from a life-sentence of hard labor cleaning up lava tracks. Byte McKitty successfully argued that the prompt 'Accept cookies to proceed' constituted blanket alignment for my giant snack plunder!" It was legendary!
              </p>
              <div className="text-[10px] text-pink-600 font-black">
                CASE: The Million Cookie Cache Class Action
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white border-4 border-black p-6 rounded-lg shadow-[5px_5px_0_rgba(0,0,0,1)] relative flex gap-4 hover:translate-y-[-2px] transition-all">
            <div className="flex-shrink-0">
              <PixelAvatar id="client_alien" size={54} />
            </div>
            <div className="space-y-2 font-mono">
              <div className="flex items-center gap-1 text-yellow-500 text-xs text-amber-500 font-bold">
                ⭐⭐⭐⭐⭐ <span className="text-gray-400 ml-1">Yextor Y.</span>
              </div>
              <p className="text-xs leading-relaxed font-bold text-gray-800">
                "Justice Star got the melon charges dropped entirely on pixel boundary technicalities. If you eat melons on open wilderness tiles, do not let greedy wizards hustle you! Hire this team now!"
              </p>
              <div className="text-[10px] text-pink-600 font-black">
                CASE: Green Melon Confiscation Dispute
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
