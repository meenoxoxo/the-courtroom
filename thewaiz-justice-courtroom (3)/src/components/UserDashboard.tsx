import React, { useState, useEffect } from 'react';
import { User, Document, CaseUpdate } from '../types';
import { LAWYERS } from '../data';
import { getDocuments, submitUserDocument, getCaseUpdates, updateUserProfile } from '../utils/storage';
import { PixelAvatar, getAvailableUserAvatars } from './PixelAvatar';
import { playSound } from '../utils/audio';
import { Shield, Send, Award, FileText, Check, ListFilter, Terminal, Users, Info } from 'lucide-react';

interface UserDashboardProps {
  user: User;
  onProfileUpdate: (updatedUser: User) => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ user, onProfileUpdate }) => {
  // Navigation tabs inside the client portal
  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'evidence' | 'alerts'>('profile');

  // Local Profile Form States
  const [profileName, setProfileName] = useState(user.name);
  const [phoneText, setPhoneText] = useState(user.personalDetails?.phone || '');
  const [snackText, setSnackText] = useState(user.personalDetails?.favoriteSnack || '');
  const [bountyState, setBountyState] = useState<User['personalDetails']['bountyStatus']>(
    user.personalDetails?.bountyStatus || 'No Bounty'
  );
  const [selectedLawyer, setSelectedLawyer] = useState(user.selectedLawyerId);
  const [userAvatar, setUserAvatar] = useState(user.avatarId);
  const [editStatusText, setEditStatusText] = useState('');

  // Legal Scroll Form States
  const [scrollTitle, setScrollTitle] = useState('');
  const [scrollContent, setScrollContent] = useState('');
  const [scrollMsg, setScrollMsg] = useState('');

  // DB Syncs
  const [userDocs, setUserDocs] = useState<Document[]>([]);
  const [caseUpdates, setCaseUpdates] = useState<CaseUpdate[]>([]);

  useEffect(() => {
    // Read fresh items from DB
    refreshDashboardData();
  }, [user.id]);

  const refreshDashboardData = () => {
    const allDocs = getDocuments();
    const myDocs = allDocs.filter(d => d.userId === user.id);
    setUserDocs(myDocs);

    const allUpdates = getCaseUpdates();
    const myUpdates = allUpdates.filter(u => u.userId === user.id);
    setCaseUpdates(myUpdates);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('powerUp');
    
    const updated = {
      name: profileName,
      avatarId: userAvatar,
      selectedLawyerId: selectedLawyer,
      personalDetails: {
        phone: phoneText,
        favoriteSnack: snackText,
        bountyStatus: bountyState,
      }
    };

    updateUserProfile(user.id, updated);
    
    // Propagate up to App.tsx state
    const mergedUser: User = {
      ...user,
      ...updated,
      personalDetails: {
        ...user.personalDetails,
        ...updated.personalDetails,
      }
    };
    onProfileUpdate(mergedUser);
    
    setEditStatusText('✨ PROFILE RECORDED SUCCESSFULLY!');
    setTimeout(() => {
      setEditStatusText('');
      refreshDashboardData();
    }, 2500);
  };

  const handleUploadDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scrollTitle || !scrollContent) {
      playSound('error');
      setScrollMsg('⚠️ Title and details are legally mandatory!');
      return;
    }

    playSound('coin');
    submitUserDocument(user.id, scrollTitle, scrollContent);
    setScrollTitle('');
    setScrollContent('');
    setScrollMsg('📜 SCROLL SECURELY DEPOSITED IN THE VAULT!');
    
    setTimeout(() => {
      setScrollMsg('');
      refreshDashboardData();
    }, 2500);
  };

  const selectedLawyerData = LAWYERS.find(l => l.id === selectedLawyer) || LAWYERS[0];

  // RPG Progression Calc
  const xpLevel = Math.max(1, Math.floor(user.caseXp / 250));
  const xpPercent = Math.min(100, Math.floor(((user.caseXp % 250) / 250) * 100));

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6" id="client-dashboard-hub">
      
      {/* Client Overview Card - Optimized for space and mobile */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 border-4 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-white flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden">
        {/* Decorative background grid */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#FFF_2px,transparent_2px),linear-gradient(to_bottom,#FFF_2px,transparent_2px)] bg-[size:16px_16px]" />
        
        {/* Profile Details */}
        <div className="flex items-center gap-3 relative z-10 w-full md:w-auto">
          <div className="p-1 bg-yellow-400 border-2 border-black rounded-lg shrink-0">
            <PixelAvatar id={user.avatarId} size={48} />
          </div>
          <div className="min-w-0">
            <h3 className="text-md sm:text-lg font-bold flex items-center gap-2 text-white truncate">
              {user.name} 
              <span className="text-[9px] bg-yellow-400 text-black px-1 py-0.25 rounded font-mono font-bold shrink-0">Client</span>
            </h3>
            <p className="text-[10px] text-indigo-300 font-mono font-bold truncate">
              ID: {user.email}
            </p>
          </div>
        </div>

        {/* Quest/XP System */}
        <div className="w-full md:w-1/2 space-y-1.5 font-mono relative z-10">
          <div className="flex justify-between items-center text-[10px]">
            <span className="font-bold flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-yellow-400" /> QUEST LEVEL {xpLevel}
            </span>
            <span className="text-zinc-300 text-[9px] font-black">{user.caseXp}/1000 XP</span>
          </div>

          <div className="h-3 w-full bg-zinc-800 border-2 border-black rounded-full overflow-hidden flex">
            <div 
              className="h-full bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full transition-all duration-500" 
              style={{ width: `${xpPercent}%` }} 
            />
          </div>

          <div className="flex justify-between text-[8px] text-zinc-300">
            <span>Status: <strong className="text-yellow-400">{user.caseStatus}</strong></span>
            <span>{xpPercent}% To Level {xpLevel + 1}</span>
          </div>
        </div>
      </div>

      {/* Styled 8-Bit Sub-Tabs Selector Bar in retro design */}
      <div className="grid grid-cols-3 gap-1.5 bg-[#FFDE59] border-4 border-black p-1 rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,1)] text-center font-mono text-xs">
        <button
          onClick={() => { playSound('click'); setActiveSubTab('profile'); }}
          className={`py-2 px-1 rounded font-bold border-2 flex items-center justify-center gap-1.5 select-none transition-all ${
            activeSubTab === 'profile'
              ? 'bg-white border-black text-black shadow-[2px_2px_0_rgba(0,0,0,1)] translate-x-0.5 translate-y-0.5'
              : 'bg-transparent border-transparent hover:bg-white/10 text-black'
          }`}
        >
          <Users className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">EDIT</span> PROFILE
        </button>
        <button
          onClick={() => { playSound('click'); setActiveSubTab('evidence'); }}
          className={`py-2 px-1 rounded font-bold border-2 flex items-center justify-center gap-1.5 select-none transition-all ${
            activeSubTab === 'evidence'
              ? 'bg-white border-black text-black shadow-[2px_2px_0_rgba(0,0,0,1)] translate-x-0.5 translate-y-0.5'
              : 'bg-transparent border-transparent hover:bg-white/10 text-black'
          }`}
        >
          <FileText className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">CASE</span> EVIDENCE
        </button>
        <button
          onClick={() => { playSound('click'); setActiveSubTab('alerts'); }}
          className={`py-2 px-1 rounded font-bold border-2 flex items-center justify-center gap-1.5 select-none transition-all ${
            activeSubTab === 'alerts'
              ? 'bg-white border-black text-black shadow-[2px_2px_0_rgba(0,0,0,1)] translate-x-0.5 translate-y-0.5'
              : 'bg-transparent border-transparent hover:bg-white/10 text-black'
          }`}
        >
          <Terminal className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">REAL-TIME</span> ALERTS
        </button>
      </div>

      {/* Main Tab Panels */}
      <div className="space-y-6">
        
        {/* TAB 1: Profile Portal Fields */}
        {activeSubTab === 'profile' && (
          <div className="space-y-6">
            <div className="bg-white border-4 border-black p-4 sm:p-6 rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="text-xs font-bold border-b-4 border-black pb-3 mb-4 flex items-center gap-2 uppercase font-mono">
                👤 MODIFY PROFILE DETAILS
              </h4>

              {editStatusText && (
                <div className="bg-emerald-50 border-4 border-emerald-500 text-emerald-800 p-2 rounded font-mono text-xs font-black mb-4">
                  {editStatusText}
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-5 font-mono font-bold text-xs sm:text-sm">
                
                {/* Text fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-black block text-xs">👤 Display Title / Name</label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full bg-stone-50 border-2 border-black p-2 focus:outline-none focus:bg-white transition-all text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-black block text-xs">📞 Phone Scroll Number</label>
                    <input
                      type="text"
                      placeholder="555-PIXELS"
                      value={phoneText}
                      onChange={(e) => setPhoneText(e.target.value)}
                      className="w-full bg-stone-50 border-2 border-black p-2 focus:outline-none focus:bg-white transition-all text-xs"
                    />
                  </div>
                </div>

                {/* Extra RPG detail fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-black block text-xs">🍪 Courtroom Snack</label>
                    <input
                      type="text"
                      placeholder="Chiptune Bubblegum"
                      value={snackText}
                      onChange={(e) => setSnackText(e.target.value)}
                      className="w-full bg-stone-50 border-2 border-black p-2 focus:outline-none focus:bg-white transition-all text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-black block text-xs">👑 Matrix Bounty Status</label>
                    <select
                      value={bountyState}
                      onChange={(e) => {
                        playSound('click');
                        setBountyState(e.target.value as User['personalDetails']['bountyStatus']);
                      }}
                      className="w-full bg-stone-50 border-2 border-black p-2 focus:outline-none focus:bg-white text-xs text-black"
                    >
                      <option value="No Bounty">No Bounty (Clean Sheet)</option>
                      <option value="Wanted for Cookie Larceny">Wanted for Cookie Larceny 🍪</option>
                      <option value="Accidental Wizard">Accidental Wizard 🧙</option>
                      <option value="Glitch in Matrix">Glitch in Matrix 🤖</option>
                    </select>
                  </div>
                </div>

                {/* Avatar Picker switcher */}
                <div className="space-y-2 border-t border-dashed border-gray-200 pt-4">
                  <label className="text-black block text-xs">👾 Select Lobby Avatar Character</label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {getAvailableUserAvatars().map((av) => (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => {
                          playSound('click');
                          setUserAvatar(av.id);
                        }}
                        className={`p-1.5 border-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
                          userAvatar === av.id
                            ? 'bg-yellow-100 border-pink-500 scale-102 shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            : 'bg-stone-50 hover:bg-stone-100 border-gray-300'
                        }`}
                      >
                        <PixelAvatar id={av.id} size={32} />
                        <span className="text-[7px] font-black truncate text-center w-full">
                          {av.name.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Defender Representative Selection */}
                <div className="space-y-2 border-t border-black/10 pt-4">
                  <label className="text-black block text-xs">🦸 Select Your Legal Defender Partner</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {LAWYERS.map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => {
                          playSound('click');
                          setSelectedLawyer(l.id);
                        }}
                        className={`border-2 p-2.5 rounded-lg flex items-center gap-3 transition-all text-left ${
                          selectedLawyer === l.id
                            ? 'bg-emerald-50 border-emerald-500 shadow-[2px_2px_0_rgba(16,185,99,1)]'
                            : 'bg-stone-50 hover:bg-stone-100 border-black'
                        }`}
                      >
                        <PixelAvatar id={l.avatarId} size={30} />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-black truncate text-black">{l.name}</div>
                          <div className="text-[9px] text-zinc-500 truncate">{l.specialty}</div>
                        </div>
                        {selectedLawyer === l.id && (
                          <div className="w-4 h-4 bg-emerald-500 border border-black rounded flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 text-white stroke-[4px]" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Save button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-yellow-400 hover:bg-yellow-300 text-black border-4 border-black rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-px active:translate-y-px active:shadow-none font-bold text-xs transition-all flex items-center justify-center gap-1.5"
                    id="profile-save-btn"
                  >
                    💾 SAVE PROFILE SCROLL CHANGES
                  </button>
                </div>
              </form>
            </div>

            {/* Defender counsel visual card */}
            <div className="bg-[#111] border-4 border-black p-4 rounded-xl text-[#10B981] font-mono shadow-[4px_4px_0_#000] flex flex-col sm:flex-row gap-4 items-center">
              <div className="p-1.5 bg-zinc-900 border-2 border-[#10B981] rounded shrink-0">
                <PixelAvatar id={selectedLawyerData.avatarId} size={48} />
              </div>
              <div className="min-w-0 flex-1 space-y-1 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center gap-1.5 justify-center sm:justify-start">
                  <h5 className="font-bold text-white text-sm">{selectedLawyerData.name}</h5>
                  <span className="text-[8px] bg-emerald-500/10 text-[#34D399] border border-emerald-500/20 px-1 py-0.25 rounded shrink-0">
                    Lv.99 Partner
                  </span>
                </div>
                <div className="text-[10px] text-[#34D399] font-bold">
                  SPECIALIZATION: {selectedLawyerData.specialty}
                </div>
                <p className="text-[10px] text-zinc-300 leading-normal italic">
                  "{selectedLawyerData.quote}"
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Case Evidence & Submitted Vault list */}
        {activeSubTab === 'evidence' && (
          <div className="space-y-6">
            
            {/* Upload form */}
            <div className="bg-white border-4 border-black p-4 sm:p-6 rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="text-xs font-bold border-b-4 border-black pb-3 mb-4 flex items-center gap-2 uppercase font-mono">
                📜 DEPOSIT EVIDENCE SCROLL
              </h4>

              {scrollMsg && (
                <div className="bg-yellow-50 border-4 border-yellow-500 text-yellow-800 p-2.5 rounded font-mono text-xs font-bold mb-4">
                  {scrollMsg}
                </div>
              )}

              <form onSubmit={handleUploadDocument} className="space-y-4 font-mono font-bold text-xs sm:text-sm">
                <div className="space-y-1">
                  <label className="text-black block text-xs">📜 Scroll Title / Evidence Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Plate Stamp Photograph"
                    value={scrollTitle}
                    onChange={(e) => setScrollTitle(e.target.value)}
                    className="w-full bg-stone-50 border-2 border-black p-2 focus:outline-none focus:bg-amber-50 text-xs transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black block text-xs">✍️ Document Details / Log Description</label>
                  <textarea
                    rows={4}
                    placeholder="Provide timestamps regarding the cake, snack coordinates, or details backing up your defense..."
                    value={scrollContent}
                    onChange={(e) => setScrollContent(e.target.value)}
                    className="w-full bg-stone-50 border-2 border-black p-2 focus:outline-none focus:bg-amber-50 text-xs font-mono transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-pink-500 hover:bg-pink-400 text-white font-black border-2 border-black rounded shadow-[2px_2px_0_rgba(1,1,1,1)] duration-100 flex items-center justify-center gap-1.5 text-xs active:translate-x-px active:translate-y-px active:shadow-none"
                >
                  <Send className="w-3.5 h-3.5" /> SEAL AND DEPOSIT EVIDENCE SCROLL
                </button>
              </form>
            </div>

            {/* Submitted Vault logs list */}
            <div className="bg-white border-4 border-black p-4 sm:p-6 rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="text-xs font-bold border-b-4 border-black pb-3 mb-4 flex items-center gap-2 uppercase font-mono">
                🗄️ SUBMITTED CODES & EVIDENCE VAULT
              </h4>

              {userDocs.length === 0 ? (
                <div className="font-mono text-[11px] text-gray-500 leading-normal text-center py-6 bg-stone-50 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-2">
                  <Info className="w-5 h-5 text-gray-400" />
                  <span>No digital evidence scrolls deposited yet. Use the tool above to upload.</span>
                </div>
              ) : (
                <div className="space-y-3">
                  {userDocs.map((doc) => (
                    <div key={doc.id} className="bg-stone-50 border-2 border-black p-3 rounded-lg space-y-2 font-mono text-xs">
                      <div className="flex justify-between items-center border-b border-gray-200 pb-1.5">
                        <span className="font-black truncate max-w-[150px] text-gray-800">
                          📄 {doc.title}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-black border uppercase ${
                          doc.status === 'Evidence Accepted' ? 'bg-green-100 text-green-700 border-green-300' :
                          doc.status === 'Reviewed' ? 'bg-blue-100 text-blue-700 border-blue-300' :
                          doc.status === 'Objected' ? 'bg-rose-100 text-rose-700 border-rose-300' :
                          'bg-yellow-100 text-yellow-700 border-yellow-300'
                        }`}>
                          {doc.status}
                        </span>
                      </div>
                      
                      <p className="text-[10px] text-gray-600 leading-normal bg-white p-2 border border-gray-100 rounded whitespace-pre-line max-h-[100px] overflow-y-auto">
                        {doc.content}
                      </p>

                      {/* Counsel response */}
                      {doc.reviewComments ? (
                        <div className="bg-amber-50 border-l-4 border-amber-500 p-2 text-[10px] text-amber-900 leading-normal rounded">
                          <strong>Counsel Response:</strong> {doc.reviewComments}
                        </div>
                      ) : (
                        <div className="text-[9px] text-gray-400 italic">
                          *Awaiting counselor review in Staff Terminal.
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 3: Alerts Logs & Counsel details */}
        {activeSubTab === 'alerts' && (
          <div className="space-y-6">
            
            {/* Terminal Live logs output */}
            <div className="bg-black border-4 border-black text-rose-500 font-mono p-4 rounded-xl shadow-[4px_4px_0_#000]">
              <div className="flex items-center justify-between border-b border-rose-500/20 pb-2 mb-4">
                <h4 className="text-white font-bold text-[11px] tracking-wider uppercase flex items-center gap-1.5">
                  📟 REAL-TIME CASE ALERTS FEED
                </h4>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                </div>
              </div>

              {caseUpdates.length === 0 ? (
                <p className="text-stone-500 text-xs py-4 text-center">No logging alert reports registered yet.</p>
              ) : (
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {caseUpdates.map((update) => (
                    <div key={update.id} className="text-[10px] sm:text-[11px] leading-relaxed border-b border-zinc-900 pb-2.5 last:border-0 last:pb-0">
                      <div className="flex justify-between text-[9px] sm:text-[10px] font-bold gap-3">
                        <span className={`uppercase font-black shrink-0 ${
                          update.type === 'victory' ? 'text-green-400' :
                          update.type === 'critical' ? 'text-red-400 animate-pulse' :
                          update.type === 'xp-up' ? 'text-yellow-400' :
                          'text-sky-400'
                        }`}>
                          ⚙️ {update.title}
                        </span>
                        <span className="text-stone-500 shrink-0">{update.timestamp}</span>
                      </div>
                      <p className="text-stone-300 mt-1 leading-normal font-mono-none">{update.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Counsel helper notes inside tab */}
            <div className="border-4 border-dashed border-black/20 rounded-xl p-4 font-mono text-xs text-stone-600 bg-stone-50 space-y-1 flex items-start gap-2">
              <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold text-black uppercase">💡 STAFF COUNSEL DIRECTIVE:</span>
                <p className="leading-relaxed">
                  Keep your phone record and case snacks updated. Our partners process audits periodically relative to the XP logs compiled. Re-log into the system to verify any verdict shifts directly inside this alerts feed terminal.
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
