import React, { useState, useEffect } from 'react';
import { User, Document, SystemAnnouncement } from '../types';
import { getUsers, getDocuments, reviewDocument, updateCaseState, publishAnnouncement } from '../utils/storage';
import { PixelAvatar } from './PixelAvatar';
import { playSound } from '../utils/audio';
import { Gavel, Users, FolderCheck, Trophy, Terminal, Award, FileText, Send, Radio, MessageSquarePlus, Clock } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [clients, setClients] = useState<User[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  
  // Document auditing state inputs
  const [selectedDocId, setSelectedDocId] = useState<string>('');
  const [reviewComments, setReviewComments] = useState<string>('');
  const [reviewStatus, setReviewStatus] = useState<Document['status']>('Reviewed');

  // Bulletin Announcer inputs
  const [announcementText, setAnnouncementText] = useState<string>('');
  const [announcementAuthor, setAnnouncementAuthor] = useState<string>('Gavel G. Pixel');
  const [announcementMsg, setAnnouncementMsg] = useState<string>('');

  useEffect(() => {
    loadDatabase();
  }, []);

  const loadDatabase = () => {
    const rawClients = getUsers();
    setClients(rawClients);
    if (rawClients.length > 0 && !selectedClientId) {
      setSelectedClientId(rawClients[0].id);
    }

    const rawDocs = getDocuments();
    setDocuments(rawDocs);
  };

  const handleAuditDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDocId) {
      playSound('error');
      alert('Please select a specific evidence scroll from the list to audit first!');
      return;
    }

    playSound('coin');
    reviewDocument(selectedDocId, reviewStatus, reviewComments);
    setReviewComments('');
    setSelectedDocId('');
    
    // Reload databases
    loadDatabase();
  };

  const handleUpdateStatusAndXp = (status: User['caseStatus'], xpIncrement: number) => {
    playSound('powerUp');
    updateCaseState(selectedClientId, status, xpIncrement);
    loadDatabase();
  };

  const handleBroadcastAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText) {
      playSound('error');
      setAnnouncementMsg('⚠️ Bulletin contents are legally mandatory!');
      return;
    }

    playSound('laser');
    publishAnnouncement(announcementText, announcementAuthor);
    setAnnouncementText('');
    setAnnouncementMsg('🎙️ BROADCAST BULLETIN REPLICATED TO HOME TICKER!');
    
    setTimeout(() => {
      setAnnouncementMsg('');
    }, 2500);
  };

  const activeClient = clients.find(c => c.id === selectedClientId);
  const activeClientDocs = documents.filter(d => d.userId === selectedClientId);
  const totalReviewed = documents.filter(d => d.status === 'Reviewed' || d.status === 'Evidence Accepted').length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8" id="admin-mainframe-lobby">
      {/* 8-Bit Server Stats Ribbons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Stat 1 */}
        <div className="bg-black border-4 border-black text-[#10B981] font-mono p-4 rounded-xl flex items-center justify-between shadow-[3px_3px_0_rgba(0,0,0,1)]">
          <div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase">MAINFRAME STATUS</div>
            <div className="text-sm font-bold tracking-wider animate-pulse flex items-center gap-1 mt-1">
              🟢 ONLINE - THEWAIZ
            </div>
          </div>
          <Terminal className="w-6 h-6 text-[#10B981]/40 hidden sm:block" />
        </div>

        {/* Stat 2 */}
        <div className="bg-black border-4 border-black text-pink-500 font-mono p-4 rounded-xl flex items-center justify-between shadow-[3px_3px_0_rgba(0,0,0,1)]">
          <div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase">ACTIVE CLIENT FILES</div>
            <div className="text-xl font-bold tracking-widest mt-0.5">
              0{clients.length}
            </div>
          </div>
          <Users className="w-6 h-6 text-pink-500/40 hidden sm:block" />
        </div>

        {/* Stat 3 */}
        <div className="bg-black border-4 border-black text-yellow-400 font-mono p-4 rounded-xl flex items-center justify-between shadow-[3px_3px_0_rgba(0,0,0,1)]">
          <div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase">DOCS AUDITED</div>
            <div className="text-xl font-bold tracking-widest mt-0.5">
              0{totalReviewed} / 0{documents.length}
            </div>
          </div>
          <FolderCheck className="w-6 h-6 text-yellow-400/40 hidden sm:block" />
        </div>

        {/* Stat 4 */}
        <div className="bg-black border-4 border-black text-sky-400 font-mono p-4 rounded-xl flex items-center justify-between shadow-[3px_3px_0_rgba(0,0,0,1)] font-mono">
          <div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase">VICTORY OVERRIDES</div>
            <div className="text-xl font-bold tracking-widest mt-0.5 flex items-center gap-1">
              🎖️ 13,032
            </div>
          </div>
          <Trophy className="w-6 h-6 text-sky-400/40 hidden sm:block" />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Column: Sidebar client directories (4 cols) */}
        <div className="lg:col-span-4 bg-white border-4 border-black p-5 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-[300px] lg:h-[650px]">
          <h4 className="text-sm font-bold border-b-4 border-black pb-3 mb-4 flex items-center gap-2" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.7rem', lineHeight: '1.2' }}>
            🧭 ACTIVE CLIENT INDEX
          </h4>

          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 font-mono">
            {clients.map((client) => {
              const clientDocsCount = documents.filter(d => d.userId === client.id).length;
              const isSelected = client.id === selectedClientId;
              return (
                <button
                  key={client.id}
                  onClick={() => {
                    playSound('click');
                    setSelectedClientId(client.id);
                    setSelectedDocId(''); // Clear audited selection
                  }}
                  className={`w-full p-3 border-4 border-black rounded-lg text-left flex items-center justify-between duration-100 ${
                    isSelected
                      ? 'bg-yellow-100 shadow-[2px_2px_0_#000] scale-[1.01]'
                      : 'bg-white hover:bg-stone-50 shadow-[4px_4px_0_#000]'
                  }`}
                  id={`admin-select-client-${client.id}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <PixelAvatar id={client.avatarId} size={36} />
                    <div className="min-w-0">
                      <div className="text-xs font-black truncate text-black">{client.name}</div>
                      <div className="text-[9px] text-gray-400 truncate">{client.email}</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className="text-[8px] bg-black text-white px-1.5 py-0.25 rounded font-bold uppercase">
                      {client.caseStatus}
                    </span>
                    <span className="text-[8px] font-bold text-pink-600">
                      📜 {clientDocsCount} scrolls
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t-2 border-dashed border-black/10 font-mono text-[10px] font-bold text-gray-500">
            *Choose a registered client dossier card from the scrollbox sidebar to analyze their documents, review files, award XP gains, or progress their lawsuit.
          </div>
        </div>

        {/* Right Column: Main dossier workspace & Auditing (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {activeClient ? (
            <div className="bg-white border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
              {/* Dossier Client Header Card */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-4 border-black pb-4">
                <div className="flex items-center gap-4">
                  <div className="p-1 bg-white border-2 border-black rounded">
                    <PixelAvatar id={activeClient.avatarId} size={54} />
                  </div>
                  <div className="font-mono">
                    <h5 className="font-bold text-lg text-black">{activeClient.name}</h5>
                    <div className="text-xs text-pink-600 font-black">
                      💼 COURT PREDICAMENT: {activeClient.caseType}
                    </div>
                  </div>
                </div>

                <div className="font-mono text-right flex flex-col items-end gap-1">
                  <span className="text-[10px] text-gray-500 font-semibold">Registered Status</span>
                  <span className="bg-pink-500 text-white font-bold text-xs px-2.5 py-1 border-2 border-black tracking-wider uppercase rounded shadow-[2px_2px_0_#000]">
                    {activeClient.caseStatus}
                  </span>
                </div>
              </div>

              {/* Dossier quick info details */}
              <div className="grid sm:grid-cols-3 gap-4 font-mono text-xs font-bold leading-normal">
                <div className="bg-white border-2 border-black p-3 rounded">
                  <span className="text-[10px] text-zinc-400 block mb-0.5">📞 PHONE SCROLL</span>
                  <span className="text-black">{activeClient.personalDetails?.phone || 'None'}</span>
                </div>
                <div className="bg-white border-2 border-black p-3 rounded">
                  <span className="text-[10px] text-zinc-400 block mb-0.5">🍪 FAVORITE SNACK</span>
                  <span className="text-black">{activeClient.personalDetails?.favoriteSnack || 'None'}</span>
                </div>
                <div className="bg-white border-2 border-black p-3 rounded">
                  <span className="text-[10px] text-zinc-400 block mb-0.5">👑 BOUNTY STATUS</span>
                  <span className={`text-[#7C2D12] text-xs font-black`}>
                    🛡️ {activeClient.personalDetails?.bountyStatus || 'Clean Sheet'}
                  </span>
                </div>
              </div>

              {/* Dynamic Legal RPG Progression workshop */}
              <div className="bg-yellow-50 border-4 border-dashed border-yellow-500 p-4 rounded-xl space-y-3 font-mono">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-amber-900 flex items-center gap-1">
                    <Award className="w-4 h-4 text-yellow-600" /> EXP WORKSHOP AND COURT STAGE MODIFIER
                  </span>
                  <span className="text-[#854D0E] font-black text-xs">Total XP: {activeClient.caseXp}/1000</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1.5">
                  <button
                    onClick={() => handleUpdateStatusAndXp(activeClient.caseStatus, 50)}
                    className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black font-bold text-[10px] rounded shadow-[2px_2px_0_#000] active:translate-x-px"
                  >
                    🍺 AWARD +50 XP (Minor Step)
                  </button>
                  <button
                    onClick={() => handleUpdateStatusAndXp(activeClient.caseStatus, 150)}
                    className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black font-bold text-[10px] rounded shadow-[2px_2px_0_#000] active:translate-x-px"
                  >
                    🔥 AWARD +150 XP (Quest Win)
                  </button>
                  <button
                    onClick={() => handleUpdateStatusAndXp(activeClient.caseStatus, 250)}
                    className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black font-bold text-[10px] rounded shadow-[2px_2px_0_#000] active:translate-x-px"
                  >
                    👑 AWARD +250 XP (Major Victory)
                  </button>
                </div>

                {/* Status Dropdowns */}
                <div className="grid sm:grid-cols-2 gap-4 border-t border-yellow-200 pt-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#854D0E] font-black">🏢 MANAGE LAW SUIT COURT STAGE</label>
                    <select
                      value={activeClient.caseStatus}
                      onChange={(e) => handleUpdateStatusAndXp(e.target.value as User['caseStatus'], 0)}
                      className="w-full bg-white border-2 border-black p-1.5 text-xs focus:outline-none"
                    >
                      <option value="Pre-Trial">Pre-Trial Lobby</option>
                      <option value="In Court">In Active Litigation / In Court</option>
                      <option value="Settled with Cookies">Settled with Cookie Escrow 🍪</option>
                      <option value="Dismissed (Too Cute)">Dismissed on Too Cute Technicalities 😻</option>
                      <option value="Quest Completed">Quest Accomplished / Dismissed with Honors</option>
                    </select>
                  </div>

                  <div className="text-[10px] text-[#A16207] flex items-center bg-yellow-100 p-2 border-2 border-yellow-200 rounded leading-relaxed">
                    *Changing court stages or awarding XP pushes dynamic live logs back into the user dashboard immediately. Turn sounds on to hear nested NES bleeps!
                  </div>
                </div>
              </div>

              {/* Dossier Document & Review Workspace (Audit Form) */}
              <div className="border-t-4 border-black pt-6 grid sm:grid-cols-12 gap-6 leading-normal font-mono">
                {/* Scroll Selector */}
                <div className="sm:col-span-5 space-y-3">
                  <span className="text-xs font-black text-black uppercase tracking-wider block">
                    📜 CLIENT EVIDENCE DOSSIER
                  </span>

                  {activeClientDocs.length === 0 ? (
                    <p className="text-[11px] text-gray-500 leading-relaxed italic border border-dashed border-gray-300 p-3 rounded bg-white text-center">
                      Client has not added any scrolls to the vault vault ledger yet.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                      {activeClientDocs.map((doc) => (
                        <button
                          key={doc.id}
                          onClick={() => {
                            playSound('click');
                            setSelectedDocId(doc.id);
                            setReviewComments(doc.reviewComments || '');
                            setReviewStatus(doc.status);
                          }}
                          className={`w-full p-2.5 bg-white border-2 border-black rounded text-left hover:bg-stone-50 text-[11px] flex flex-col tracking-tight duration-100 ${
                            selectedDocId === doc.id ? 'border-pink-500 border-2 select-none font-bold' : ''
                          }`}
                          id={`select-doc-${doc.id}`}
                        >
                          <div className="flex justify-between items-center w-full mb-1">
                            <span className="font-semibold truncate max-w-[120px]">
                              📄 {doc.title}
                            </span>
                            <span className="text-[8px] bg-neutral-100 px-1 py-0.25 rounded">
                              {doc.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-400 truncate max-w-[180px]">
                            {doc.content}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Audit Review input */}
                <form onSubmit={handleAuditDocument} className="sm:col-span-7 space-y-4 font-mono text-xs">
                  <span className="text-xs font-black text-black uppercase tracking-wider block">
                    ✍️ CASE AUDITING ENGINE
                  </span>

                  {selectedDocId ? (
                    <div className="space-y-3.5 bg-white p-3 border-2 border-black rounded leading-normal">
                      <div className="text-[10px] text-pink-600 font-bold uppercase pb-1 border-b">
                        Auditing: "{documents.find(d => d.id === selectedDocId)?.title}"
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-500 font-bold">RULING REACTION</label>
                        <select
                          value={reviewStatus}
                          onChange={(e) => setReviewStatus(e.target.value as Document['status'])}
                          className="w-full bg-stone-50 border border-black p-1 text-xs focus:outline-none"
                        >
                          <option value="Reviewed">Reviewed & Noted</option>
                          <option value="Evidence Accepted">Evidence Accepted (Verified) 🏆</option>
                          <option value="Objected">Objected & Excluded (Illegible) ❌</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-500 font-bold">COUNSEL COMMENTS / REVIEW CRITIQUE</label>
                        <textarea
                          rows={2.5}
                          value={reviewComments}
                          onChange={(e) => setReviewComments(e.target.value)}
                          placeholder="Type professional instructions or commentary regarding this submitted piece of code data..."
                          className="w-full bg-stone-50 border border-black p-1 text-xs focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-1.5 bg-pink-500 hover:bg-pink-400 text-white border-2 border-black rounded text-[10px] font-black shadow-[2px_2px_0_#000]"
                      >
                        🗳️ STAMP AUDITED RULING COMMENTS
                      </button>
                    </div>
                  ) : (
                    <div className="bg-stone-100 border-2 border-dashed border-gray-400 p-8 rounded text-center text-gray-450 text-[11px] leading-relaxed">
                      Select any document scroll from the client dossier checklist to open Gavel's master auditing console.
                    </div>
                  )}
                </form>
              </div>
            </div>
          ) : (
            <div className="bg-white border-4 border-black p-12 text-center rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              No active client dossiers found in mainframe DB. Please register.
            </div>
          )}

          {/* Broadcast announcements widget */}
          <div className="bg-white border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <h4 className="text-sm font-bold border-b-4 border-black pb-3 mb-4 flex items-center gap-2" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.7rem' }}>
              🎙️ ANNOUNCE LIVE BULLETIN TO ALL GUILD ADVENTURERS
            </h4>

            {announcementMsg && (
              <div className="bg-emerald-50 border-4 border-emerald-500 text-emerald-800 p-2.5 rounded-lg font-mono text-xs font-bold mb-4">
                {announcementMsg}
              </div>
            )}

            <form onSubmit={handleBroadcastAnnouncement} className="space-y-4 font-mono font-bold text-xs leading-normal">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-black block text-[10px]">🎙️ Bulletin Message Description</label>
                  <input
                    type="text"
                    placeholder="e.g. Double-jumping is now legally permitted in the library!"
                    value={announcementText}
                    onChange={(e) => setAnnouncementText(e.target.value)}
                    className="w-full bg-white border-2 border-black p-2 focus:outline-none text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black block text-[10px]">🧙 Author / Signature Badge</label>
                  <input
                    type="text"
                    value={announcementAuthor}
                    onChange={(e) => setAnnouncementAuthor(e.target.value)}
                    className="w-full bg-white border-2 border-black p-2 focus:outline-none text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-black hover:bg-neutral-800 text-white font-black rounded border-2 border-black shadow-[2px_2px_0_#999] active:translate-x-px duration-100 flex items-center justify-center gap-2 text-xs"
              >
                <Radio className="w-4 h-4 text-pink-500 animate-pulse" /> REPLICATE BULLETIN TO HOME BULLETINS BOARD
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
