// Authentic 8-bit NES style audio synthesizer using Web Audio API

let isMuted = false; // Default should be on (unmuted)

export const setMuted = (muted: boolean) => {
  isMuted = muted;
};

export const getMuted = () => {
  return isMuted;
};

let sharedCtx: AudioContext | null = null;

const getAudioContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!sharedCtx) {
    sharedCtx = new AudioContextClass();
  }
  return sharedCtx;
};

// Pro iOS browser background-unlock mechanism
if (typeof window !== 'undefined') {
  const unlockAudioContext = () => {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().then(() => {
        // Clean up listeners once unlocked
        window.removeEventListener('click', unlockAudioContext);
        window.removeEventListener('touchstart', unlockAudioContext);
      }).catch(err => {
        console.warn('Failed to resume context on user gesture', err);
      });
    }
  };
  window.addEventListener('click', unlockAudioContext, { passive: true });
  window.addEventListener('touchstart', unlockAudioContext, { passive: true });
}

export const playSound = (type: 'coin' | 'click' | 'powerUp' | 'laser' | 'error') => {
  if (isMuted) return;

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    // Explicitly try calling resume in case browser starts context suspended
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    // Create oscillator
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'click') {
      // Short high-pitch retro blip
      osc.type = 'triangle'; // Retro square/triangle wave vibe
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.08);
      
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'coin') {
      // Classic Mario coin sound: two quick pulses (e.g., B5 -> E6)
      osc.type = 'square';
      osc.frequency.setValueAtTime(987.77, now); // B5
      osc.frequency.setValueAtTime(1318.51, now + 0.09); // E6
      
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'powerUp') {
      // Classic arpeggio level-up sound
      osc.type = 'square';
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C, E, G, C, E, G, C
      const noteLength = 0.06;
      
      notes.forEach((freq, idx) => {
        osc.frequency.setValueAtTime(freq, now + idx * noteLength);
      });
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.setValueAtTime(0.08, now + notes.length * noteLength - 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + notes.length * noteLength);
      
      osc.start(now);
      osc.stop(now + notes.length * noteLength);
    } else if (type === 'laser') {
      // Sweeping pitch down
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);
      
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'error') {
      // Dual oscillators or quick low failure buzz
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, now);
      osc.frequency.linearRampToValueAtTime(90, now + 0.18);
      
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.18);
      
      osc.start(now);
      osc.stop(now + 0.18);
    }
  } catch (err) {
    console.warn('Audio play failed', err);
  }
};
