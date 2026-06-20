import React, { useState } from 'react';
import { PixelAvatar, getAvailableUserAvatars } from './PixelAvatar';
import { playSound } from '../utils/audio';
import { loginUser, registerUser } from '../utils/storage';
import { LAWYERS, CASE_TYPES } from '../data';
import { User } from '../types';
import { LogIn, Key, HelpCircle, Gamepad2, UserPlus, Shield, X } from 'lucide-react';

interface AuthPortalProps {
  onAuthSuccess: (user: User, isAdmin: boolean) => void;
  onClose: () => void;
}

export const AuthPortal: React.FC<AuthPortalProps> = ({ onAuthSuccess, onClose }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [emailText, setEmailText] = useState('');
  
  // Registration States
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regAvatar, setRegAvatar] = useState('client_slime');
  const [regCaseType, setRegCaseType] = useState(CASE_TYPES[0]);
  const [regCaseDesc, setRegCaseDesc] = useState('');
  const [regLawyer, setRegLawyer] = useState(LAWYERS[0].id);

  const [errorText, setErrorText] = useState('');

  const submitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailText) {
      setErrorText('Please enter your legal identifier email!');
      playSound('error');
      return;
    }

    // Check special admin credentials/passphrase
    if (emailText.toLowerCase() === 'admin' || emailText.toLowerCase() === 'admin@pixelgavel.com' || emailText.toLowerCase() === 'gavel') {
      playSound('powerUp');
      const dummyAdminUser: User = {
        id: 'admin_gavel',
        email: 'admin@pixelgavel.com',
        name: 'Gavel G. Pixel (Admin)',
        avatarId: 'lawyer_gavel',
        avatarBg: 'bg-black',
        caseName: 'Mainframe Master Case',
        caseDescription: 'Mainframe superuser',
        caseType: 'Server Override',
        selectedLawyerId: 'lawyer_gavel',
        caseStatus: 'Quest Completed',
        caseXp: 1000,
        createdAt: new Date().toISOString(),
        personalDetails: {
          phone: '911-PIXEL',
          favoriteSnack: 'Admin Cookies',
          bountyStatus: 'No Bounty'
        }
      };
      onAuthSuccess(dummyAdminUser, true);
      return;
    }

    const user = loginUser(emailText);
    if (user) {
      playSound('powerUp');
      onAuthSuccess(user, false);
    } else {
      playSound('error');
      setErrorText('Identifier email not found in case vaults! Try a Quick Login profile or click REGISTER below!');
    }
  };

  const submitRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail) {
      setErrorText('Names and identifier emails are legally mandatory for scrolls!');
      playSound('error');
      return;
    }
    if (!regCaseDesc) {
      setErrorText('You must describe your predicament in detail for the guild partners!');
      playSound('error');
      return;
    }

    try {
      playSound('powerUp');
      const registered = registerUser(
        regEmail,
        regName,
        regAvatar,
        regCaseType,
        regCaseDesc,
        regLawyer
      );
      onAuthSuccess(registered, false);
    } catch (err) {
      setErrorText('Grid failure registering client profile. Try again.');
      playSound('error');
    }
  };

  const handleQuickLogin = (email: string, isAdmin: boolean = false) => {
    playSound('powerUp');
    if (isAdmin) {
      const dummyAdminUser: User = {
        id: 'admin_gavel',
        email: 'admin@pixelgavel.com',
        name: 'Gavel G. Pixel (Staff)',
        avatarId: 'lawyer_gavel',
        avatarBg: 'bg-black',
        caseName: 'Courtroom Administration',
        caseDescription: 'Staff console access',
        caseType: 'Server Admin',
        selectedLawyerId: 'lawyer_gavel',
        caseStatus: 'Quest Completed',
        caseXp: 1000,
        createdAt: new Date().toISOString(),
        personalDetails: {
          phone: '911-GAVEL',
          favoriteSnack: 'Admin Cookies',
          bountyStatus: 'No Bounty'
        }
      };
      onAuthSuccess(dummyAdminUser, true);
    } else {
      const user = loginUser(email);
      if (user) {
        onAuthSuccess(user, false);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4" id="auth-portal-dialog">
      <div className="w-full max-w-2xl bg-white border-8 border-black rounded-3xl overflow-hidden shadow-[10px_10px_0px_0px_rgba(255,20,147,0.95)] transform transition-all flex flex-col max-h-[90vh]">
        {/* CRT Arcade Header */}
        <div className="bg-black text-pink-500 font-mono p-4 flex items-center justify-between border-b-4 border-black">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 animate-bounce" />
            <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.75rem' }} className="tracking-wider">
              PIXEL_GAVEL_OS LOGIN
            </span>
          </div>
          <button
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="p-1 hover:bg-pink-950 rounded text-pink-500 hover:text-pink-300 transition-colors border border-transparent hover:border-pink-500"
            id="auth-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body with scrolling if tall */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Mode Switcher */}
          <div className="flex gap-2 p-1 bg-stone-200 border-4 border-black rounded-xl">
            <button
              onClick={() => {
                playSound('click');
                setMode('login');
                setErrorText('');
              }}
              className={`flex-1 py-2.5 font-mono font-black text-sm rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                mode === 'login'
                  ? 'bg-yellow-400 text-black border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-transparent text-gray-500 border-transparent hover:text-black'
              }`}
            >
              <LogIn className="w-4 h-4" /> INSERT SECURITY SCAN (LOGIN)
            </button>
            <button
              onClick={() => {
                playSound('click');
                setMode('register');
                setErrorText('');
              }}
              className={`flex-1 py-2.5 font-mono font-black text-sm rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                mode === 'register'
                  ? 'bg-yellow-400 text-black border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-transparent text-gray-500 border-transparent hover:text-black'
              }`}
            >
              <UserPlus className="w-4 h-4" /> CREATE FILE PORTAL (NEW CLIENT)
            </button>
          </div>

          {errorText && (
            <div className="bg-red-50 border-4 border-red-500 text-red-700 p-3 rounded-lg font-mono text-xs font-bold leading-normal">
              ⚠️ PROSECUTION BLOCK: {errorText}
            </div>
          )}

          {/* Login Form Mode */}
          {mode === 'login' && (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Form panel */}
              <form onSubmit={submitLogin} className="space-y-4 font-mono font-bold text-sm">
                <div className="space-y-2">
                  <label className="text-black block">📧 Your Case File ID / Email</label>
                  <input
                    type="text"
                    placeholder="e.g. yoshi@dino.com"
                    value={emailText}
                    onChange={(e) => setEmailText(e.target.value)}
                    className="w-full bg-white border-4 border-black p-3 focus:outline-none focus:bg-amber-50"
                  />
                  <span className="text-[10px] text-gray-400 font-semibold block">
                    Clients enter their registered case email. Staff enter "admin" or "admin@pixelgavel.com" for terminal console access.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-pink-500 hover:bg-pink-400 text-white border-4 border-black font-black text-sm rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                  id="auth-submit-login-btn"
                >
                  🚀 AUTHORIZE TERMINAL SCAN
                </button>
              </form>

              {/* Side: Quick-Login selector */}
              <div className="bg-stone-50 border-4 border-dashed border-stone-400 p-4 rounded-xl flex flex-col justify-between">
                <div>
                  <h4 className="font-mono font-black text-xs text-zinc-500 uppercase tracking-widest border-b border-stone-200 pb-2 mb-4">
                    ⏩ Quick Test Profiles
                  </h4>
                  <div className="space-y-3 font-mono">
                    <button
                      onClick={() => handleQuickLogin('yoshi@dino.com')}
                      className="w-full p-2 bg-white hover:bg-green-50 border-2 border-black rounded shadow-[2px_2px_0_#000] active:translate-x-px active:translate-y-px active:shadow-none flex items-center gap-3 transition-all"
                    >
                      <PixelAvatar id="client_alien" size={32} />
                      <div className="text-left">
                        <div className="text-xs font-black">Dino Client: Yoshi</div>
                        <div className="text-[10px] text-gray-400">melon@dino.com</div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleQuickLogin('cookie_thief@castle.com')}
                      className="w-full p-2 bg-white hover:bg-orange-50 border-2 border-black rounded shadow-[2px_2px_0_#000] active:translate-x-px active:translate-y-px active:shadow-none flex items-center gap-3 transition-all"
                    >
                      <PixelAvatar id="client_bandit" size={32} />
                      <div className="text-left">
                        <div className="text-xs font-black">Cookie Bandit: King Bowser</div>
                        <div className="text-[10px] text-gray-400">cookie_thief@castle.com</div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleQuickLogin('admin@pixelgavel.com', true)}
                      className="w-full p-2 bg-zinc-900 text-[#10B981] hover:bg-zinc-800 border-2 border-[#10B981] rounded shadow-[2px_2px_0_#10B981] active:translate-x-px active:translate-y-px active:shadow-none flex items-center gap-3 transition-all"
                    >
                      <PixelAvatar id="lawyer_gavel" size={32} />
                      <div className="text-left">
                        <div className="text-xs font-black text-white">Staff Admin: Gavel G. Pixel</div>
                        <div className="text-[10px] text-[#34D399]">Full Administrator Tools</div>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="bg-yellow-100 border-2 border-black text-[#854D0E] font-mono text-[10px] font-bold p-2.5 rounded mt-4">
                  💡 NO complex passwords required! Simply enter your case email ID, or select one of the Quick Test accounts above to play as a client or staff administrator.
                </div>
              </div>
            </div>
          )}

          {/* Registration Form Mode */}
          {mode === 'register' && (
            <form onSubmit={submitRegister} className="space-y-6 font-mono font-bold text-sm">
              <div className="grid md:grid-cols-2 gap-4">
                {/* Field Name */}
                <div className="space-y-1.5 animate-fade-in">
                  <label className="text-black block">👤 Your Adventurer Name (Client)</label>
                  <input
                    type="text"
                    placeholder="e.g. Princess Peach"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full bg-white border-4 border-black p-2.5 focus:outline-none focus:bg-amber-50"
                  />
                </div>

                {/* Field Email */}
                <div className="space-y-1.5">
                  <label className="text-black block">📧 Legal Identifier Email</label>
                  <input
                    type="email"
                    placeholder="peach@mushroom.gov"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full bg-white border-4 border-black p-2.5 focus:outline-none focus:bg-amber-50"
                  />
                </div>
              </div>

              {/* Avatar Picker */}
              <div className="space-y-3 border-4 border-black p-4 bg-white rounded-xl">
                <label className="text-black block">👾 Select Your Retro Character Avatar (Editable Later)</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {getAvailableUserAvatars().map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setRegAvatar(av.id);
                      }}
                      className={`p-2 border-2 text-center rounded-lg flex flex-col items-center gap-1.5 transition-all ${
                        regAvatar === av.id
                          ? 'bg-yellow-100 border-pink-500 scale-105 shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                          : 'bg-stone-50 hover:bg-stone-100 border-gray-300'
                      }`}
                    >
                      <PixelAvatar id={av.id} size={40} />
                      <span className="text-[9px] font-bold truncate w-full text-center">
                        {av.name.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Field Case Category */}
                <div className="space-y-1.5">
                  <label className="text-black block">🛡️ Match Case Predicament</label>
                  <select
                    value={regCaseType}
                    onChange={(e) => {
                      playSound('click');
                      setRegCaseType(e.target.value);
                    }}
                    className="w-full bg-white border-4 border-black p-2.5 focus:outline-none"
                  >
                    {CASE_TYPES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                {/* Field Lawyer Selection */}
                <div className="space-y-1.5">
                  <label className="text-black block">🦸 Select Lead Advocate Partner</label>
                  <select
                    value={regLawyer}
                    onChange={(e) => {
                      playSound('click');
                      setRegLawyer(e.target.value);
                    }}
                    className="w-full bg-white border-4 border-black p-2.5 focus:outline-none"
                  >
                    {LAWYERS.map(l => (
                      <option key={l.id} value={l.id}>
                        {l.name} ({l.title})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Field Description */}
              <div className="space-y-1.5">
                <label className="text-black block">💾 Describe Your Perplexing Predicament</label>
                <textarea
                  rows={3}
                  placeholder="e.g. Someone claimed I used an illicit jump-multiplier on their floating cloud tiles. I argue sandbox physics allowed fluid momentum..."
                  value={regCaseDesc}
                  onChange={(e) => setRegCaseDesc(e.target.value)}
                  className="w-full bg-white border-4 border-black p-2.5 focus:outline-none font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-white border-4 border-black font-black text-sm rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                id="auth-submit-register-btn"
              >
                📜 INITIALIZE CASE FILE QUEST (REGISTER)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
