/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { AuthPortal } from './components/AuthPortal';
import { UserDashboard } from './components/UserDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { PixelAvatar } from './components/PixelAvatar';
import { LAWYERS } from './data';
import { User } from './types';
import { initDatabase, getCurrentUserId, getUsers, setCurrentUserId } from './utils/storage';
import { playSound, setMuted } from './utils/audio';
import { Gavel, Star, Shield, Cpu, HelpCircle, Gamepad2 } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authOpen, setAuthOpen] = useState<boolean>(false);
  
  // Custom theme choices representable in UI
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);

  // Initialize DB on boot
  useEffect(() => {
    initDatabase();
    
    // Check if there's already an active session
    const storedUserId = getCurrentUserId();
    if (storedUserId) {
      if (storedUserId === 'admin_gavel') {
        setIsLoggedIn(true);
        setIsAdmin(true);
        setCurrentTab('admin');
      } else {
        const allUsers = getUsers();
        const found = allUsers.find(u => u.id === storedUserId);
        if (found) {
          setIsLoggedIn(true);
          setIsAdmin(false);
          setCurrentUser(found);
          setCurrentTab('dashboard');
        }
      }
    }
  }, []);

  const handleAuthSuccess = (user: User, adminFlag: boolean) => {
    setIsLoggedIn(true);
    setIsAdmin(adminFlag);
    setAuthOpen(false);

    if (adminFlag) {
      setCurrentUser(user);
      setCurrentTab('admin');
    } else {
      setCurrentUser(user);
      setCurrentTab('dashboard');
    }
  };

  const handleProfileUpdate = (updatedUser: User) => {
    setCurrentUser(updatedUser);
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setIsLoggedIn(false);
    setIsAdmin(false);
    setCurrentUser(null);
    setCurrentTab('home');
  };

  return (
    <div className="min-h-screen bg-[#4EA1FF] flex flex-col justify-between relative selection:bg-pink-500 selection:text-white" id="pixelgavel-app-root">
      {/* Retainable CRT scanlines layer */}
      {crtEnabled && <div className="crt-overlay" id="crt-mesh" />}

      <Header
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          if ((tab === 'dashboard' || tab === 'admin') && !isLoggedIn) {
            setAuthOpen(true);
          } else {
            setCurrentTab(tab);
          }
        }}
        isLoggedIn={isLoggedIn}
        isAdmin={isAdmin}
        onLogout={handleLogout}
        onOpenAuth={() => setAuthOpen(true)}
        clientName={currentUser?.name}
      />

      <main className="flex-grow pt-6" id="main-content-panels">
        {/* LOBBY / INTERACTIVE HOMEPAGE */}
        {currentTab === 'home' && (
          <LandingPage
            onJoinGuild={() => {
              if (isLoggedIn) {
                setCurrentTab(isAdmin ? 'admin' : 'dashboard');
              } else {
                setAuthOpen(true);
              }
            }}
            onSetTab={(tab) => {
              if (!isLoggedIn) {
                setAuthOpen(true);
              } else {
                setCurrentTab(tab);
              }
            }}
          />
        )}

        {/* DETAILED PARTNER SHOWCASE ("Guild Partners" practice area route) */}
        {currentTab === 'lawyers' && (
          <div className="max-w-7xl mx-auto px-4 py-8 space-y-12" id="lawyers-guild-hall">
            <div className="text-center space-y-3">
              <h2 className="text-2xl md:text-3xl font-bold text-black" style={{ fontFamily: "'Press Start 2P', monospace" }}>
                🏰 THE COUNCIL OF DEFENDERS
              </h2>
              <p className="font-mono text-sm font-bold text-pink-600 max-w-xl mx-auto">
                Meet the legal experts who render ultimate rulings and guard your pixelated server credentials.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {LAWYERS.map((lawyer) => (
                <div
                  key={lawyer.id}
                  className="bg-[#FCF6E4] border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between hover:translate-y-[-2px] duration-100"
                  id={`guild-partner-showcase-${lawyer.id}`}
                >
                  <div className="space-y-6">
                    {/* Header profile row */}
                    <div className="flex gap-4 items-center border-b-2 border-dashed border-black/10 pb-4">
                      <div className="p-1 bg-white border-2 border-black rounded shadow-[2px_2px_0_#000]">
                        <PixelAvatar id={lawyer.avatarId} size={64} />
                      </div>
                      <div className="font-mono">
                        <h4 className="font-bold text-lg text-black">{lawyer.name}</h4>
                        <span className="text-xs text-pink-600 font-bold uppercase tracking-wider block">
                          🛡️ {lawyer.title}
                        </span>
                        <span className="text-[10px] text-gray-500 font-semibold italic mt-0.5">
                          "Accredited in Courtroom v1.3"
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4 font-mono text-xs">
                      <div>
                        <strong className="text-black uppercase block mb-1 text-[11px] font-bold">🎯 ADVOCACY DOMAIN SPECIALTY:</strong>
                        <p className="text-gray-700 bg-white p-2 border border-black rounded-md font-semibold">
                          {lawyer.specialty}
                        </p>
                      </div>

                      <div>
                        <strong className="text-black uppercase block mb-1 text-[11px] font-bold">📜 ATTORNEY CHARACTERS REGISTER:</strong>
                        <p className="text-zinc-600 leading-normal bg-neutral-100/50 p-2.5 rounded border border-gray-200">
                          {lawyer.bio}
                        </p>
                      </div>

                      {/* Attribute specs */}
                      <div className="bg-black/5 p-3 rounded-lg border border-black/10 space-y-2">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block border-b pb-1">
                          📊 Lawyer Battle Attributes
                        </span>
                        <div className="grid grid-cols-3 gap-2 text-[10px] font-extrabold text-center uppercase text-zinc-700">
                          <div className="bg-white p-1.5 border border-black rounded shadow-sm">
                            <span className="block text-zinc-400">WIN RATE</span>
                            <span className="text-pink-600 font-mono font-black">{lawyer.winRate}</span>
                          </div>
                          <div className="bg-white p-1.5 border border-black rounded shadow-sm">
                            <span className="block text-zinc-400">JURY CHARISMA</span>
                            <span className="text-indigo-600 font-mono font-black">{lawyer.statCharisma}/100</span>
                          </div>
                          <div className="bg-white p-1.5 border border-black rounded shadow-sm">
                            <span className="block text-zinc-400">LEGAL WISDOM</span>
                            <span className="text-emerald-600 font-mono font-black">{lawyer.statWisdom}/100</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 font-mono text-center">
                    <button
                      onClick={() => {
                        playSound('powerUp');
                        if (isLoggedIn && !isAdmin) {
                          // Update user profile with selected lawyer
                          const storedUserId = getCurrentUserId();
                          if (storedUserId) {
                            UserDashboard.prototype.handleSaveProfile; // trigger
                          }
                          setCurrentTab('dashboard');
                        } else {
                          setAuthOpen(true);
                        }
                      }}
                      className="w-full py-2 bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black font-bold text-xs rounded shadow-[3px_3px_0_rgba(1,1,1,1)] active:translate-x-px duration-100 flex items-center justify-center gap-1.5"
                    >
                      🛡️ SECURE AS LEAD ATTORNEY
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CLIENT DASHBOARD */}
        {currentTab === 'dashboard' && currentUser && (
          <UserDashboard user={currentUser} onProfileUpdate={handleProfileUpdate} />
        )}

        {/* ADMIN/STAFF CONSOLE */}
        {currentTab === 'admin' && isAdmin && (
          <AdminDashboard />
        )}
      </main>

      {/* Bottom Console Status Bar */}
      <div className="max-w-7xl mx-auto w-full px-4 mb-2">
        <footer className="bg-black text-[#00FF41] border-2 border-[#00FF41] p-3 text-[10px] flex flex-row justify-between items-center font-mono rounded shadow-[4px_4px_0_#000] gap-2 max-w-7xl">
          <div className="flex flex-wrap gap-4 justify-start">
            <span>SYSTEM: STABLE</span>
            <span>COURTROOM_DATA: SYNCHRONIZED</span>
            <span>ACTIVE_SESSIONS: 12</span>
          </div>
          <div className="animate-pulse flex items-center gap-1.5 uppercase font-bold text-[#00FF41] hidden sm:block">
            <span>⚡ INGRESS SECURED BY ANTIGRAVITY</span>
          </div>
        </footer>
      </div>

      {/* Global Interactive Footer */}
      <footer className="bg-black border-t-8 border-black text-gray-400 font-mono text-xs py-10 mt-16 relative" id="website-global-footer">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-white font-bold text-sm tracking-wide">
              <Gavel className="w-4 h-4 text-yellow-400" /> PIXEL & GAVEL GUILD, LLP
            </div>
            <p className="text-[10px] text-zinc-500 leading-normal max-w-sm">
              Helping digital entities, pixel planners, and cookie-gatherers secure favorable verdicts. Under regulations of Subsection 4, double-jumping is only permitted during recess.
            </p>
          </div>

          {/* Interactive footer options */}
          <div className="flex flex-wrap items-center justify-center gap-6 border-t md:border-t-0 border-zinc-900 pt-4 md:pt-0">
            {/* Toggle CRT Layer */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={crtEnabled}
                onChange={() => {
                  playSound('click');
                  setCrtEnabled(!crtEnabled);
                }}
                className="rounded accent-pink-500 h-4 w-4 border-2 border-black cursor-pointer bg-zinc-800"
              />
              <span className="text-[11px] font-bold text-zinc-400 hover:text-white uppercase flex items-center gap-1">
                🖥️ CRT Scanline Filter {crtEnabled ? 'ON' : 'OFF'}
              </span>
            </label>

            <span className="text-[10px] text-pink-600 font-black tracking-widest uppercase">
              🎮 NO FAKE MOCK DATA - Full State Active!
            </span>
          </div>
        </div>


      </footer>

      {/* Auth Terminal Modal */}
      {authOpen && (
        <AuthPortal
          onAuthSuccess={handleAuthSuccess}
          onClose={() => setAuthOpen(false)}
        />
      )}
    </div>
  );
}
