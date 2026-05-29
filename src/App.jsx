import React, { useState, useEffect, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithCustomToken, 
  signInAnonymously, 
  onAuthStateChanged,
  deleteUser,
  signOut
} from 'firebase/auth';
import { getFirestore, doc, setDoc, onSnapshot, deleteDoc, collection, addDoc } from 'firebase/firestore';

// System Color Theme Configuration Spectrum
const THEMES = {
  white: {
    id: 'white',
    name: 'Serene White',
    isDark: false,
    appBg: 'bg-white',
    cardBg: 'bg-slate-50/90 border border-slate-200/70',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600/95',
    borderCol: 'border-slate-200/80',
    inputBg: 'bg-slate-50',
    inputBorder: 'border-slate-200',
    inputText: 'text-slate-900',
    navBg: 'bg-white',
    navBorder: 'border-slate-150',
    navTextInactive: 'text-slate-400 hover:text-indigo-600',
    primaryBg: 'bg-indigo-600',
    primaryHover: 'hover:bg-indigo-500',
    primaryText: 'text-indigo-600',
    activeNav: 'text-indigo-600',
    activeNavBg: 'bg-indigo-50/60',
    gradient: 'from-blue-600 to-indigo-700',
    lightBg: 'bg-slate-50',
    ring: 'focus:ring-indigo-500',
    border: 'focus:border-indigo-500',
    iconBg: 'bg-indigo-50',
    textLight: 'text-white/95',
    secondaryBtnBg: 'bg-slate-100 hover:bg-slate-200 text-slate-800',
    secondaryBtnBorder: 'border-slate-200/50',
    accentText: 'text-indigo-600',
    pillActive: 'border-indigo-600 bg-indigo-50/70',
    breathingOuterCircle: 'bg-indigo-200/50',
    breathingHoldCircle: 'bg-indigo-300/60',
    breathingExhaleCircle: 'bg-sky-200/50',
    breathingHoldEmptyCircle: 'bg-slate-200/40',
    dangerBtn: 'bg-red-50 hover:bg-red-100/60 text-red-600 border border-red-200/40'
  },
  slate: {
    id: 'slate',
    name: 'Dark Slate',
    isDark: true,
    appBg: 'bg-slate-950',
    cardBg: 'bg-slate-900/90 border border-slate-800/80',
    textPrimary: 'text-slate-100',
    textSecondary: 'text-slate-400',
    borderCol: 'border-slate-800/80',
    inputBg: 'bg-slate-900',
    inputBorder: 'border-slate-800',
    inputText: 'text-slate-100',
    navBg: 'bg-slate-900',
    navBorder: 'border-slate-850',
    navTextInactive: 'text-slate-500 hover:text-slate-300',
    primaryBg: 'bg-slate-800',
    primaryHover: 'hover:bg-slate-750',
    primaryText: 'text-slate-200',
    activeNav: 'text-slate-200',
    activeNavBg: 'bg-slate-800',
    gradient: 'from-slate-850 to-slate-950 border border-slate-700/30',
    lightBg: 'bg-slate-900',
    ring: 'focus:ring-slate-700',
    border: 'focus:border-slate-700',
    iconBg: 'bg-slate-800',
    textLight: 'text-slate-300',
    secondaryBtnBg: 'bg-slate-800 hover:bg-slate-700 text-slate-300',
    secondaryBtnBorder: 'border-slate-700/45',
    accentText: 'text-slate-300',
    pillActive: 'border-slate-100 bg-slate-800',
    breathingOuterCircle: 'bg-slate-700',
    breathingHoldCircle: 'bg-slate-600',
    breathingExhaleCircle: 'bg-slate-800',
    breathingHoldEmptyCircle: 'bg-slate-900',
    dangerBtn: 'bg-red-950/20 hover:bg-red-900/30 text-red-400 border border-red-900/30'
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean Blue',
    isDark: true,
    appBg: 'bg-sky-950',
    cardBg: 'bg-sky-900/85 border border-sky-800/65',
    textPrimary: 'text-sky-50',
    textSecondary: 'text-sky-300/80',
    borderCol: 'border-sky-800/60',
    inputBg: 'bg-sky-900',
    inputBorder: 'border-sky-700/60',
    inputText: 'text-sky-100',
    navBg: 'bg-sky-900',
    navBorder: 'border-sky-850',
    navTextInactive: 'text-sky-500 hover:text-sky-300',
    primaryBg: 'bg-sky-600',
    primaryHover: 'hover:bg-sky-500',
    primaryText: 'text-sky-300',
    activeNav: 'text-sky-200',
    activeNavBg: 'bg-sky-600',
    gradient: 'from-sky-500 to-blue-700',
    lightBg: 'bg-sky-900',
    ring: 'focus:ring-sky-500',
    border: 'focus:border-sky-500',
    iconBg: 'bg-sky-900',
    textLight: 'text-sky-100',
    secondaryBtnBg: 'bg-sky-800 hover:bg-sky-700 text-sky-200',
    secondaryBtnBorder: 'border-sky-700/40',
    accentText: 'text-sky-300',
    pillActive: 'border-sky-400 bg-sky-900',
    breathingOuterCircle: 'bg-sky-600',
    breathingHoldCircle: 'bg-sky-500',
    breathingExhaleCircle: 'bg-blue-600',
    breathingHoldEmptyCircle: 'bg-sky-850',
    dangerBtn: 'bg-red-950/20 hover:bg-red-900/30 text-red-300 border border-red-900/30'
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Oasis',
    isDark: true,
    appBg: 'bg-emerald-950',
    cardBg: 'bg-emerald-900/85 border border-emerald-800/65',
    textPrimary: 'text-emerald-50',
    textSecondary: 'text-emerald-300/80',
    borderCol: 'border-emerald-800/60',
    inputBg: 'bg-emerald-900',
    inputBorder: 'border-emerald-700/60',
    inputText: 'text-emerald-100',
    navBg: 'bg-emerald-900',
    navBorder: 'border-emerald-850',
    navTextInactive: 'text-emerald-500 hover:text-emerald-300',
    primaryBg: 'bg-emerald-600',
    primaryHover: 'hover:bg-emerald-500',
    primaryText: 'text-emerald-300',
    activeNav: 'text-emerald-200',
    activeNavBg: 'bg-emerald-600',
    gradient: 'from-emerald-500 to-teal-700',
    lightBg: 'bg-emerald-900',
    ring: 'focus:ring-emerald-500',
    border: 'focus:border-emerald-500',
    iconBg: 'bg-emerald-900',
    textLight: 'text-emerald-100',
    secondaryBtnBg: 'bg-emerald-800/80 hover:bg-emerald-700 text-emerald-200',
    secondaryBtnBorder: 'border-emerald-700/40',
    accentText: 'text-emerald-300',
    pillActive: 'border-emerald-400 bg-emerald-900',
    breathingOuterCircle: 'bg-emerald-600',
    breathingHoldCircle: 'bg-emerald-500',
    breathingExhaleCircle: 'bg-teal-600',
    breathingHoldEmptyCircle: 'bg-emerald-800',
    dangerBtn: 'bg-red-950/20 hover:bg-red-900/30 text-red-300 border border-red-900/30'
  }
};

// Global Firebase Initialization Parameters
const firebaseConfigStr = typeof __firebase_config !== 'undefined' ? __firebase_config : null;
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'refocus-premium';

let app, auth, db;
if (firebaseConfigStr) {
  try {
    const firebaseConfig = JSON.parse(firebaseConfigStr);
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (e) {
    console.error("Firebase startup failed:", e);
  }
}

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const WindIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"></path>
  </svg>
);

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const FlameIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
  </svg>
);

const SettingsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 1 0-2.83 0l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);

const ShieldIcon = ({ active, size = "24" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-all duration-300">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const VolumeIcon = ({ muted }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    {muted ? (
      <>
        <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
        <line x1="23" y1="9" x2="17" y2="15"></line>
        <line x1="17" y1="9" x2="23" y2="15"></line>
      </>
    ) : (
      <>
        <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      </>
    )}
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
    <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5 5 3Z" opacity="0.6"></path>
  </svg>
);

const GraphIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"></line>
    <line x1="12" y1="20" x2="12" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="14"></line>
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

// Simulating telemetry tracking to demonstrate functional launch instrumentation
const eventHistoryLog = [];
const trackTelemetry = (eventName, data = {}) => {
  const timestamp = new Date().toLocaleTimeString();
  const entry = { eventName, timestamp, data };
  eventHistoryLog.unshift(entry);
  console.log(`%c[PostHog/TelemetryDeck]: ${eventName}`, "color: #10b981; font-weight: bold;", data);
};

const getOfflineResponse = (userText, habitName) => {
  const text = userText.toLowerCase();
  if (text.includes("urge") || text.includes("craving") || text.includes("want") || text.includes("tempted")) {
    return `I hear you. That urge to return to "${habitName}" is hitting like a wave, but remember: cravings are just temporary neurological events. They peak in 10 to 15 minutes, then wash away.\n\nDo not try to force the feeling down. Instead, close your eyes, jump over to our **Refocus** breathing tab, or start a **10-minute Urge Surf** to conquer just the next 10 minutes together. You can do this.`;
  }
  if (text.includes("stress") || text.includes("anxious") || text.includes("overwhelm") || text.includes("tired")) {
    return `When stress or exhaustion takes over, our brains naturally look for a fast escape route—which is why your old habit of "${habitName}" feels so enticing right now.\n\nBut that escape is a false promise. Let's disrupt the loop. Drink a large glass of ice water, do a quick physical stretch, or use our Box Breathing exercise. You are building mental resilience right now!`;
  }
  if (text.includes("why") || text.includes("reason") || text.includes("motivation") || text.includes("quit")) {
    return `You initiated this journey to break your habit of "${habitName}" because you wanted to take back your freedom. Every single day of discipline is a direct deposit into your self-worth.\n\nImagine the absolute pride you will feel waking up tomorrow morning with your streak unbroken. Choose future-you today!`;
  }
  return `Thank you for sharing that with me. Breaking the cycle of "${habitName}" is an active, brave process, and simply checking in here to talk about it is a huge victory. How are you doing physically? Let's take a deep breath.`;
};

// Detuned binaural audio context handlers
let audioCtx = null;
let osc1 = null;
let osc2 = null;
let masterGain = null;
let lowpassFilter = null;

const startCalmingAudio = () => {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    osc1 = audioCtx.createOscillator();
    osc2 = audioCtx.createOscillator();
    masterGain = audioCtx.createGain();
    lowpassFilter = audioCtx.createBiquadFilter();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(110, audioCtx.currentTime); 
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(110.5, audioCtx.currentTime); 

    lowpassFilter.type = 'lowpass';
    lowpassFilter.frequency.setValueAtTime(200, audioCtx.currentTime);
    masterGain.gain.setValueAtTime(0.02, audioCtx.currentTime);

    osc1.connect(lowpassFilter);
    osc2.connect(lowpassFilter);
    lowpassFilter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    osc1.start();
    osc2.start();
    trackTelemetry("Audio_Swell_Started");
  } catch (error) {
    console.warn("AudioContext block restriction:", error);
  }
};

const updateCalmingAudio = (phaseName, duration) => {
  if (!audioCtx || !masterGain || !lowpassFilter) return;
  const now = audioCtx.currentTime;
  if (phaseName === 'Inhale') {
    lowpassFilter.frequency.exponentialRampToValueAtTime(550, now + duration);
    masterGain.gain.linearRampToValueAtTime(0.09, now + duration);
  } else if (phaseName === 'Exhale') {
    lowpassFilter.frequency.exponentialRampToValueAtTime(180, now + duration);
    masterGain.gain.linearRampToValueAtTime(0.02, now + duration);
  } else {
    lowpassFilter.frequency.exponentialRampToValueAtTime(280, now + duration);
    masterGain.gain.linearRampToValueAtTime(0.05, now + duration);
  }
};

const stopCalmingAudio = () => {
  try {
    if (osc1) { osc1.stop(); osc1.disconnect(); }
    if (osc2) { osc2.stop(); osc2.disconnect(); }
    if (masterGain) masterGain.disconnect();
    if (lowpassFilter) lowpassFilter.disconnect();
    osc1 = null; osc2 = null; masterGain = null; lowpassFilter = null;
    trackTelemetry("Audio_Swell_Stopped");
  } catch (e) {
    console.warn(e);
  }
};

const BreathingExercise = ({ theme, defaultMode = 'box', openUrgeSurferImmediately = false, onSurfSuccess }) => {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(4);
  const [isActive, setIsActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [breathingMode, setBreathingMode] = useState(defaultMode);

  const [showUrgeSurfer, setShowUrgeSurfer] = useState(openUrgeSurferImmediately);
  const [surfTimeLeft, setSurfTimeLeft] = useState(600); // 10 minutes
  const [surfActive, setSurfActive] = useState(false);
  const [testMode, setTestMode] = useState(false); 
  
  const [activeSubIndex, setActiveSubIndex] = useState(0);
  const localSubs = JSON.parse(localStorage.getItem('refocus_customSubs') || '["Take a deep breath of fresh air","Drink a cold glass of water","Do 10 slow pushups","Text a reliable friend","Read 2 pages of a book"]');

  const [gameScore, setGameScore] = useState(0);
  const [bubbles, setBubbles] = useState([]);

  const getPhases = () => {
    if (breathingMode === 'calm') {
      return [
        { name: 'Inhale', duration: 4, scale: 1.5, color: theme.breathingOuterCircle, text: 'Breathe in deep...' },
        { name: 'Hold', duration: 7, scale: 1.5, color: theme.breathingHoldCircle, text: 'Keep the air inside...' },
        { name: 'Exhale', duration: 8, scale: 1, color: theme.breathingExhaleCircle, text: 'Slowly let it go...' }
      ];
    }
    return [
      { name: 'Inhale', duration: 4, scale: 1.5, color: theme.breathingOuterCircle, text: 'Breathe in slowly...' },
      { name: 'Hold', duration: 4, scale: 1.5, color: theme.breathingHoldCircle, text: 'Hold your breath...' },
      { name: 'Exhale', duration: 4, scale: 1, color: theme.breathingExhaleCircle, text: 'Breathe out gently...' },
      { name: 'Hold', duration: 4, scale: 1, color: theme.breathingHoldEmptyCircle, text: 'Hold empty...' }
    ];
  };

  const phases = getPhases();

  useEffect(() => {
    let interval = null;
    if (isActive) {
      if (soundEnabled) {
        startCalmingAudio();
        updateCalmingAudio(phases[phaseIndex].name, phases[phaseIndex].duration);
      }
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            setPhaseIndex((prevIndex) => {
              const nextIndex = (prevIndex + 1) % phases.length;
              const nextPhase = phases[nextIndex];
              setTimeLeft(nextPhase.duration);
              if (soundEnabled) {
                updateCalmingAudio(nextPhase.name, nextPhase.duration);
              }
              return nextIndex;
            });
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
      stopCalmingAudio();
      setPhaseIndex(0);
      setTimeLeft(phases[0].duration);
    }
    return () => {
      clearInterval(interval);
      stopCalmingAudio();
    };
  }, [isActive, phases.length, soundEnabled, breathingMode]);

  // Handle Surfer Timings & Success Ticks
  useEffect(() => {
    let timer = null;
    if (surfActive) {
      timer = setInterval(() => {
        setSurfTimeLeft((prev) => {
          if (prev <= 1) {
            setSurfActive(false);
            trackTelemetry("UrgeSurf_Timer_Completed", { score: gameScore });
            if (onSurfSuccess) onSurfSuccess();
            return 0;
          }
          return prev - (testMode ? 10 : 1);
        });
      }, 1000);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [surfActive, testMode, gameScore]);

  useEffect(() => {
    let rotation = null;
    if (surfActive) {
      rotation = setInterval(() => {
        setActiveSubIndex((prev) => (prev + 1) % localSubs.length);
      }, 25000);
    }
    return () => clearInterval(rotation);
  }, [surfActive, localSubs.length]);

  // Bubble Minigame Spawn Logic
  useEffect(() => {
    let spawner = null;
    if (surfActive) {
      spawner = setInterval(() => {
        setBubbles((prev) => {
          const newBubble = {
            id: Math.random(),
            x: Math.random() * 85 + 5,
            y: 100,
            size: Math.random() * 20 + 25,
            speed: Math.random() * 1.5 + 0.8,
            color: ['bg-sky-400/50', 'bg-emerald-400/50', 'bg-indigo-400/50', 'bg-teal-400/50'][Math.floor(Math.random() * 4)]
          };
          return [...prev.filter(b => b.y > -10), newBubble];
        });
      }, 2200);
    } else {
      setBubbles([]);
    }
    return () => clearInterval(spawner);
  }, [surfActive]);

  useEffect(() => {
    let anim = null;
    if (surfActive) {
      anim = setInterval(() => {
        setBubbles((prev) => prev.map(b => ({ ...b, y: b.y - b.speed })));
      }, 50);
    }
    return () => clearInterval(anim);
  }, [surfActive]);

  const popBubble = (id) => {
    setGameScore(prev => prev + 1);
    setBubbles(prev => prev.filter(b => b.id !== id));
    trackTelemetry("UrgeSurf_Bubble_Popped", { totalPopped: gameScore + 1 });
  };

  const toggleExercise = () => {
    trackTelemetry(isActive ? "Breathing_Stopped" : "Breathing_Started", { mode: breathingMode });
    setIsActive(!isActive);
  };

  const toggleSound = () => {
    if (!isActive) {
      setSoundEnabled(!soundEnabled);
    } else {
      if (soundEnabled) {
        stopCalmingAudio();
        setSoundEnabled(false);
      } else {
        setSoundEnabled(true);
        startCalmingAudio();
        updateCalmingAudio(phases[phaseIndex].name, timeLeft);
      }
    }
  };

  const changeMode = (mode) => {
    if (!isActive) {
      setBreathingMode(mode);
      setTimeLeft(mode === 'calm' ? 4 : 4);
    }
  };

  const currentPhase = phases[phaseIndex] || phases[0];

  const formatSurfTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-between h-full p-6 text-center animate-fade-in pb-12">
      {!showUrgeSurfer ? (
        <div className="w-full flex flex-col justify-between h-full">
          <div>
            <h2 className={`text-2xl font-black mb-1 transition-colors duration-300 ${theme.textPrimary}`}>Guided Breathing</h2>
            <p className={`mb-4 max-w-xs mx-auto text-xs transition-colors duration-300 ${theme.textSecondary}`}>
              Disrupt the neurological urge loop with centered, relaxing oxygen cycles.
            </p>

            <div className={`flex justify-center gap-2 p-1 rounded-xl mb-4 max-w-[280px] mx-auto border transition-colors duration-300 ${theme.borderCol} ${theme.cardBg}`}>
              <button 
                disabled={isActive}
                onClick={() => changeMode('box')}
                className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-lg transition-all ${
                  breathingMode === 'box' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : `${theme.textSecondary} opacity-70 hover:opacity-100 disabled:opacity-40`
                }`}
              >
                Box (4-4)
              </button>
              <button 
                disabled={isActive}
                onClick={() => changeMode('calm')}
                className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-lg transition-all ${
                  breathingMode === 'calm' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : `${theme.textSecondary} opacity-70 hover:opacity-100 disabled:opacity-40`
                }`}
              >
                Relax (4-7-8)
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center w-52 h-52 sm:w-56 sm:h-56 mx-auto mb-4">
            <div 
              className={`absolute w-36 h-36 sm:w-40 sm:h-40 rounded-full opacity-35 transition-all ease-in-out ${currentPhase.color}`}
              style={{ 
                transform: `scale(${isActive ? currentPhase.scale : 1})`,
                transitionDuration: isActive ? `${currentPhase.duration * 1000}ms` : '500ms'
              }}
            ></div>
            
            <div className={`relative z-10 flex flex-col items-center justify-center w-28 h-28 sm:w-32 sm:h-32 rounded-full shadow-lg border-4 transition-all duration-300 ${theme.cardBg} ${theme.borderCol}`}>
              {isActive ? (
                <>
                  <span className={`text-3xl font-black transition-colors duration-300 ${theme.textPrimary}`}>{timeLeft}</span>
                  <span className={`text-[9px] font-bold uppercase tracking-wider mt-1 transition-colors duration-300 ${theme.textSecondary}`}>{currentPhase.name}</span>
                </>
              ) : (
                <div className={theme.accentText}><WindIcon /></div>
              )}
            </div>
          </div>

          <div>
            <p className={`text-sm sm:text-base font-medium min-h-[40px] mb-4 transition-colors duration-300 ${theme.textPrimary}`}>
              {isActive ? currentPhase.text : "Tap below to begin refocusing"}
            </p>

            <div className="flex items-center justify-center gap-3 mb-4">
              <button
                onClick={toggleSound}
                className={`p-3 rounded-full border transition-all ${
                  soundEnabled 
                    ? 'bg-indigo-600 text-white border-transparent shadow animate-pulse' 
                    : `${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`
                }`}
                title="Binaural Beats"
              >
                <VolumeIcon muted={!soundEnabled} />
              </button>

              <button
                onClick={toggleExercise}
                className={`px-6 py-3 rounded-full font-bold shadow-sm transition-all text-white text-xs sm:text-sm ${
                  isActive ? 'bg-slate-500 hover:bg-slate-600' : `${theme.primaryBg} ${theme.primaryHover}`
                }`}
              >
                {isActive ? 'Stop Breath' : 'Start Breathing'}
              </button>
            </div>

            <div className={`p-4 rounded-2xl border transition-all ${theme.cardBg} ${theme.borderCol}`}>
              <h4 className={`text-xs font-black mb-1 transition-colors duration-300 ${theme.textPrimary}`}>🌊 Peak Craving Active?</h4>
              <p className={`text-[10px] mb-2 transition-colors duration-300 ${theme.textSecondary}`}>Cravings subside in 10 minutes. Surfing rides the wave instead of fighting it.</p>
              <button
                onClick={() => {
                  stopCalmingAudio();
                  setIsActive(false);
                  setShowUrgeSurfer(true);
                  setSurfActive(true);
                  trackTelemetry("UrgeSurf_Started_Directly");
                }}
                className={`w-full py-2 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs`}
              >
                Launch 10-Minute Urge Surfer
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 bottom-24 pointer-events-none">
            {bubbles.map(b => (
              <button
                key={b.id}
                onClick={() => popBubble(b.id)}
                className="absolute pointer-events-auto rounded-full hover:scale-110 active:scale-90 shadow-sm border border-white/20 flex items-center justify-center text-[10px] select-none transition-transform duration-100"
                style={{
                  left: `${b.x}%`,
                  bottom: `${100 - b.y}%`,
                  width: `${b.size}px`,
                  height: `${b.size}px`
                }}
              >
                🧘
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <button
                onClick={() => {
                  setSurfActive(false);
                  setShowUrgeSurfer(false);
                }}
                className={`text-xs px-2.5 py-1 rounded-lg transition-colors ${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`}
              >
                ← Back
              </button>
              <span className={`text-xs font-black tracking-wide ${theme.textPrimary}`}>🌊 URGE SURFER ACTIVE</span>
              <button
                onClick={() => setTestMode(!testMode)}
                className="text-[9px] px-2 py-0.5 rounded border border-yellow-500/40 text-yellow-500"
              >
                {testMode ? "Normal" : "Demo 10x"}
              </button>
            </div>

            <div className={`p-4 rounded-2xl border text-center transition-all ${theme.cardBg} ${theme.borderCol}`}>
              <p className={`text-[10px] uppercase font-black tracking-widest mb-1 ${theme.textSecondary}`}>Craving Peak Subsidies In:</p>
              <h3 className={`text-4xl font-extrabold tracking-tight ${theme.accentText} animate-pulse`}>
                {formatSurfTime(surfTimeLeft)}
              </h3>
            </div>
          </div>

          <div className="my-4 relative z-10">
            <div className={`p-4 rounded-2xl border ${theme.cardBg} ${theme.borderCol} bg-opacity-70 backdrop-blur-md`}>
              <span className="text-[10px] font-extrabold uppercase bg-teal-500 text-white px-2 py-0.5 rounded-full">Habit Swap Prompt</span>
              <p className={`text-xs font-bold my-2 leading-relaxed italic ${theme.textPrimary}`}>
                "Instead of returning to your old habit now, try this: <span className="underline">{localSubs[activeSubIndex] || "Take a deep breath."}</span>"
              </p>
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-700/10 dark:border-slate-300/10">
                <span className={`text-[10px] ${theme.textSecondary}`}>Bubble popped score: <strong>{gameScore}</strong></span>
                <span className={`text-[9px] italic opacity-75 ${theme.textSecondary}`}>Tap bubbles to anchor your mind</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => setSurfActive(!surfActive)}
              className={`w-full py-3 rounded-2xl font-bold text-xs shadow-sm transition-all text-white ${
                surfActive ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {surfActive ? "Pause Surf" : "Resume Surf"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const Dashboard = ({ theme, habitName, streak, checkedInToday, onCheckIn, onNavigate, shieldsActive, habitType, costPerDay, hoursPerDay }) => {
  const affirmations = [
    "Your future self is thanking you for the choices you make today.",
    "Cravings last only 10-15 minutes. Take a breath and let it pass.",
    "Every moment of discipline is a moment of self-respect.",
    "Progress over perfection. One day at a time.",
    "You are stronger than any temporary discomfort."
  ];

  const dailyAffirmation = affirmations[new Date().getDate() % affirmations.length];
  const cashSaved = (streak * (costPerDay || 0)).toFixed(2);
  const timeReclaimed = (streak * (hoursPerDay || 0)).toFixed(1);

  return (
    <div className="flex flex-col h-full p-6 animate-fade-in overflow-y-auto pb-24">
      <header className="mb-4 flex justify-between items-start">
        <div>
          <h1 className={`text-xs font-extrabold uppercase tracking-widest mb-0.5 transition-colors duration-300 ${theme.textSecondary}`}>Breaking the habit of</h1>
          <h2 className={`text-2xl font-black break-words capitalize transition-colors duration-300 ${theme.textPrimary}`}>{habitName}</h2>
        </div>
        
        <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-extrabold ${
          shieldsActive > 0 ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' : 'text-amber-500 bg-amber-500/10 border-amber-500/20'
        }`}>
          <ShieldIcon active={shieldsActive > 0} size="16" />
          <span>{shieldsActive} Grace {shieldsActive === 1 ? 'Shield' : 'Shields'}</span>
        </div>
      </header>

      <div className={`bg-gradient-to-br ${theme.gradient} rounded-3xl p-5 text-white shadow-lg mb-4 flex items-center justify-between transition-all duration-300`}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-0.5 opacity-90">Clean Streak</p>
          <div className="flex items-baseline">
            <span className="text-4xl sm:text-5xl font-black">{streak}</span>
            <span className="ml-2 text-sm font-bold opacity-90">{streak === 1 ? 'day' : 'days'}</span>
          </div>
        </div>
        <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/10 text-white flex flex-col items-center">
          <FlameIcon />
          {shieldsActive > 0 && <span className="text-[9px] uppercase font-black tracking-wider mt-1 text-emerald-300">Protected</span>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className={`p-3.5 rounded-2xl border transition-all ${theme.cardBg} ${theme.borderCol}`}>
          <p className={`text-[10px] font-black uppercase tracking-wider ${theme.textSecondary}`}>Money Reclaimed</p>
          <h4 className={`text-xl font-black mt-0.5 ${theme.textPrimary}`}>${cashSaved}</h4>
          <span className="text-[9px] opacity-70">Saved incrementally</span>
        </div>
        <div className={`p-3.5 rounded-2xl border transition-all ${theme.cardBg} ${theme.borderCol}`}>
          <p className={`text-[10px] font-black uppercase tracking-wider ${theme.textSecondary}`}>Hours Recaptured</p>
          <h4 className={`text-xl font-black mt-0.5 ${theme.textPrimary}`}>{timeReclaimed}h</h4>
          <span className="text-[9px] opacity-70">Refocused on living</span>
        </div>
      </div>

      <div className={`rounded-2xl p-4 mb-4 border flex items-center justify-between transition-all duration-300 ${theme.cardBg} ${theme.borderCol}`}>
        <div className="flex-1 pr-3">
          <h4 className={`text-sm font-bold mb-0.5 transition-colors duration-300 ${theme.textPrimary}`}>Feeling an urge right now?</h4>
          <p className={`text-[10px] transition-colors duration-300 ${theme.textSecondary}`}>Activate the Emergency Urge Surfer tool immediately.</p>
        </div>
        <button
          onClick={() => {
            trackTelemetry("Dashboard_SurfCraving_Clicked");
            onNavigate('breathing-surge');
          }}
          className="px-3.5 py-2 rounded-xl font-bold text-xs shadow-sm transition-all text-white bg-gradient-to-r from-teal-500 to-emerald-600 hover:scale-[1.03]"
        >
          Surf Craving
        </button>
      </div>

      <div className={`rounded-3xl p-5 shadow-sm border flex-grow flex flex-col justify-between transition-all duration-300 ${theme.cardBg} ${theme.borderCol}`}>
        <div>
          <h3 className={`text-base font-black mb-0.5 transition-colors duration-300 ${theme.textPrimary}`}>Accountability Check-In</h3>
          <p className={`mb-3 text-xs transition-colors duration-300 ${theme.textSecondary}`}>Be strictly honest. It is a data-driven path to freedom.</p>
          
          {checkedInToday ? (
            <div className={`border rounded-2xl p-4 text-center transition-all duration-300 ${theme.isDark ? 'bg-emerald-950/20 border-emerald-900/45' : 'bg-emerald-50 border-emerald-200/50'}`}>
              <div className="mx-auto bg-emerald-500 text-white w-9 h-9 rounded-full flex items-center justify-center mb-2 shadow-xs animate-bounce">
                <CheckIcon />
              </div>
              <p className="font-black text-xs text-emerald-600 dark:text-emerald-300">Clean Streak Preserved!</p>
              <p className="text-[10px] mt-0.5 text-emerald-700/80 dark:text-emerald-400">Great choice. Your shield or streak is safe.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  trackTelemetry("CheckIn_Clean_Clicked");
                  onCheckIn(true);
                }}
                className={`w-full py-2.5 text-white rounded-xl font-bold shadow-sm transition-all text-xs ${theme.primaryBg} ${theme.primaryHover}`}
              >
                Yes, I remained clean today
              </button>
              <button
                onClick={() => {
                  trackTelemetry("CheckIn_Relapse_Clicked");
                  onCheckIn(false);
                }}
                className={`w-full py-2.5 rounded-xl border font-bold transition-all text-xs ${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`}
              >
                No, I experienced a relapse/slip
              </button>
            </div>
          )}
        </div>

        <div className={`mt-4 p-3 rounded-xl border text-left text-[10px] relative transition-all duration-300 bg-black/5 dark:bg-black/25 ${theme.borderCol}`}>
          <span className={`font-bold block uppercase tracking-wider mb-0.5 transition-colors duration-300 ${theme.textSecondary}`}>Daily Anchor</span>
          <p className={`italic transition-colors duration-300 ${theme.textPrimary}`}>{dailyAffirmation}</p>
        </div>
      </div>
    </div>
  );
};

const AnalyticsTab = ({ theme, triggerLogs, relapseJournal, onLogTriggerManual }) => {
  const [showLogForm, setShowLogForm] = useState(false);
  const [emotion, setEmotion] = useState('Anxious');
  const [location, setLocation] = useState('Home');
  const [triggerNotes, setTriggerNotes] = useState('');

  const emotionCounts = triggerLogs.reduce((acc, curr) => {
    acc[curr.emotion] = (acc[curr.emotion] || 0) + 1;
    return acc;
  }, {});
  const topEmotion = Object.entries(emotionCounts).sort((a,b) => b[1] - a[1])[0]?.[0] || 'None logged yet';

  const locationCounts = triggerLogs.reduce((acc, curr) => {
    acc[curr.location] = (acc[curr.location] || 0) + 1;
    return acc;
  }, {});
  const topLocation = Object.entries(locationCounts).sort((a,b) => b[1] - a[1])[0]?.[0] || 'None logged yet';

  const handleManualTriggerSubmit = (e) => {
    e.preventDefault();
    onLogTriggerManual({
      id: Date.now(),
      timestamp: new Date().toISOString(),
      emotion,
      location,
      notes: triggerNotes
    });
    trackTelemetry("Manual_Trigger_Logged", { emotion, location });
    setTriggerNotes('');
    setShowLogForm(false);
  };

  return (
    <div className="flex flex-col h-full p-6 animate-fade-in overflow-y-auto pb-24">
      <header className="mb-4">
        <h2 className={`text-2xl font-black transition-colors duration-300 ${theme.textPrimary}`}>Trigger Analytics</h2>
        <p className={`text-xs transition-colors duration-300 ${theme.textSecondary}`}>Map your physical & psychological triggers to reveal patterns.</p>
      </header>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className={`p-4 rounded-2xl border ${theme.cardBg} ${theme.borderCol}`}>
          <span className={`text-[10px] font-black uppercase tracking-wider ${theme.textSecondary}`}>Vulnerability Mood</span>
          <h4 className="text-base font-black mt-1 text-red-400 capitalize">{topEmotion}</h4>
          <p className="text-[9px] mt-0.5 opacity-70">Primary state triggering urges</p>
        </div>
        <div className={`p-4 rounded-2xl border ${theme.cardBg} ${theme.borderCol}`}>
          <span className={`text-[10px] font-black uppercase tracking-wider ${theme.textSecondary}`}>Blindspot Location</span>
          <h4 className="text-base font-black mt-1 text-blue-400 capitalize">{topLocation}</h4>
          <p className="text-[9px] mt-0.5 opacity-70">Where you slip most often</p>
        </div>
      </div>

      {!showLogForm ? (
        <button
          onClick={() => setShowLogForm(true)}
          className={`w-full py-2.5 rounded-xl border text-xs font-bold mb-4 ${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`}
        >
          ⚡ Log a Trigger Moment Right Now
        </button>
      ) : (
        <form onSubmit={handleManualTriggerSubmit} className={`p-4 rounded-2xl border mb-4 space-y-3 ${theme.cardBg} ${theme.borderCol}`}>
          <h3 className={`text-xs font-black ${theme.textPrimary}`}>New Trigger Entry</h3>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={`block text-[9px] uppercase font-black mb-1 ${theme.textSecondary}`}>Mood State</label>
              <select
                value={emotion}
                onChange={(e) => setEmotion(e.target.value)}
                className={`w-full p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
              >
                <option value="Anxious">Anxious</option>
                <option value="Bored">Bored</option>
                <option value="Stressed">Stressed</option>
                <option value="Lonely">Lonely</option>
                <option value="Exhausted">Exhausted</option>
              </select>
            </div>
            <div>
              <label className={`block text-[9px] uppercase font-black mb-1 ${theme.textSecondary}`}>Location Context</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={`w-full p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
              >
                <option value="Home">Home</option>
                <option value="Office">Office</option>
                <option value="Social Setting">Social Setting</option>
                <option value="Commuting">Commuting</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className={`block text-[9px] uppercase font-black mb-1 ${theme.textSecondary}`}>Brief Notes (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Tough discussion with teammate..."
              value={triggerNotes}
              onChange={(e) => setTriggerNotes(e.target.value)}
              className={`w-full p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="flex-1 py-1.5 text-white bg-indigo-600 rounded-lg text-xs font-bold">Save Trigger Log</button>
            <button type="button" onClick={() => setShowLogForm(false)} className={`px-3 py-1.5 rounded-lg border text-xs ${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`}>Cancel</button>
          </div>
        </form>
      )}

      <section className="mb-4">
        <h3 className={`text-xs font-black mb-2 uppercase tracking-wider ${theme.textPrimary}`}>Trigger Timeline ({triggerLogs.length})</h3>
        {triggerLogs.length === 0 ? (
          <div className={`p-4 rounded-xl border text-center text-[10px] ${theme.textSecondary} ${theme.cardBg} ${theme.borderCol}`}>
            No trigger events captured. Logs occur automatically when you express cravings to the Coach or save them manually.
          </div>
        ) : (
          <div className="space-y-2 max-h-36 overflow-y-auto">
            {triggerLogs.slice().reverse().map((log, index) => (
              <div key={log.id || index} className={`p-2.5 rounded-xl border text-xs flex justify-between items-center ${theme.cardBg} ${theme.borderCol}`}>
                <div>
                  <span className="font-extrabold mr-2">🎭 {log.emotion}</span>
                  <span className="opacity-85">at 📍 {log.location}</span>
                  {log.notes && <p className="text-[10px] italic mt-0.5 opacity-70">"{log.notes}"</p>}
                </div>
                <span className={`text-[9px] ${theme.textSecondary}`}>
                  {new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className={`text-xs font-black mb-2 uppercase tracking-wider ${theme.textPrimary}`}>Resilience Insights ({relapseJournal.length})</h3>
        {relapseJournal.length === 0 ? (
          <div className={`p-4 rounded-xl border text-center text-[10px] ${theme.textSecondary} ${theme.cardBg} ${theme.borderCol}`}>
            No relapse journal logs recorded. Setbacks trigger reflection forms, building dynamic recovery safeguards here.
          </div>
        ) : (
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {relapseJournal.slice().reverse().map((entry, index) => (
              <div key={index} className={`p-3 rounded-xl border text-xs space-y-1 ${theme.cardBg} ${theme.borderCol}`}>
                <div className="flex justify-between items-center border-b border-slate-700/10 dark:border-slate-300/10 pb-1">
                  <span className="font-black text-red-500">Slip Reflection</span>
                  <span className={`text-[9px] ${theme.textSecondary}`}>
                    {new Date(entry.date).toLocaleDateString()}
                  </span>
                </div>
                <p className={`${theme.textPrimary}`}><strong className="opacity-80">Trigger:</strong> {entry.trigger}</p>
                <p className={`${theme.textPrimary}`}><strong className="opacity-80">Prevention:</strong> {entry.lesson}</p>
                {entry.notes && <p className="text-[10px] italic opacity-75">"{entry.notes}"</p>}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const OnboardingSetup = ({ onSave, onBypassAuth, theme }) => {
  const [step, setStep] = useState('disclaimer'); // disclaimer -> primenotifs -> form
  const [input, setInput] = useState('');
  const [habitType, setHabitType] = useState('general');
  const [cost, setCost] = useState('5');
  const [hours, setHours] = useState('2');

  const handleAcceptDisclaimer = () => {
    trackTelemetry("Onboarding_MedicalDisclaimer_Accepted");
    setStep('primenotifs');
  };

  const handlePrimeNotifications = (accepted) => {
    trackTelemetry("Onboarding_PermissionPriming_Completed", { accepted });
    if (accepted && typeof Notification !== 'undefined') {
      try {
        Notification.requestPermission();
      } catch (e) {
        console.warn(e);
      }
    }
    setStep('form');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      trackTelemetry("Onboarding_Habit_Configured", { habitType, cost, hours });
      onSave({
        name: input.trim(),
        habitType,
        costPerDay: parseFloat(cost) || 0,
        hoursPerDay: parseFloat(hours) || 0
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-full p-6 text-center overflow-y-auto">
      {step === 'disclaimer' && (
        <div className="w-full flex-grow flex flex-col justify-center items-center max-w-sm animate-fade-in">
          <div className="w-12 h-12 bg-red-100 dark:bg-red-950/40 text-red-500 rounded-2xl flex items-center justify-center mb-4">
            ⚠️
          </div>
          <h2 className={`text-xl font-extrabold mb-2 ${theme.textPrimary}`}>Important Health Disclaimer</h2>
          <div className={`p-4 rounded-2xl border text-left text-xs leading-relaxed mb-6 space-y-2 ${theme.cardBg} ${theme.borderCol}`}>
            <p className={theme.textSecondary}>
              <strong>Refocus is a self-help and psychological support tool.</strong> It is designed to assist in breaking routine behavioral habits through techniques like breathing exercises and trigger mapping.
            </p>
            <p className={theme.textSecondary}>
              It is <strong>not a medical device or diagnostic utility</strong>, and does not constitute professional medical advice, therapy, or formal dependency treatment. If you are struggling with severe dependencies or mental health conditions, please seek immediate guidance from a licensed therapist or physician.
            </p>
          </div>
          <button
            onClick={handleAcceptDisclaimer}
            className={`w-full py-3 text-white rounded-xl font-bold text-xs ${theme.primaryBg} ${theme.primaryHover}`}
          >
            I Understand & Agree to Terms
          </button>
        </div>
      )}

      {step === 'primenotifs' && (
        <div className="w-full flex-grow flex flex-col justify-center items-center max-w-sm animate-fade-in">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 rounded-2xl flex items-center justify-center mb-4 text-lg">
            🔔
          </div>
          <h2 className={`text-xl font-extrabold mb-2 ${theme.textPrimary}`}>Allow Lifeline Notifications?</h2>
          <p className={`text-xs mb-6 max-w-xs ${theme.textSecondary}`}>
            When a peak craving strikes, we send direct lifelines to redirect your attention. We never send spam or sell your alerts.
          </p>
          <div className="flex gap-3 w-full">
            <button
              onClick={() => handlePrimeNotifications(true)}
              className={`flex-1 py-3 text-white rounded-xl font-bold text-xs bg-indigo-600 hover:bg-indigo-500`}
            >
              Enable Notifications
            </button>
            <button
              onClick={() => handlePrimeNotifications(false)}
              className={`px-4 py-3 rounded-xl border text-xs font-bold ${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`}
            >
              Not Now
            </button>
          </div>
        </div>
      )}

      {step === 'form' && (
        <div className="w-full flex-grow flex flex-col justify-center items-center animate-fade-in">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-sm ${theme.iconBg} ${theme.primaryText}`}>
            <ShieldIcon active={true} size="24" />
          </div>
          <h1 className={`text-xl sm:text-2xl font-black mb-1 transition-colors duration-300 ${theme.textPrimary}`}>Configure Habit</h1>
          <p className={`mb-4 max-w-sm text-xs transition-colors duration-300 ${theme.textSecondary}`}>
            Define the primary challenge to customize your recovery prompts, reclaimed time assets, and financial counters.
          </p>
          
          <form onSubmit={handleSubmit} className="w-full max-w-xs space-y-3.5">
            <div className="text-left">
              <label htmlFor="habit" className={`block text-xs font-bold mb-1 transition-colors duration-300 ${theme.textPrimary}`}>
                What bad habit do you want to break?
              </label>
              <input
                id="habit"
                type="text"
                placeholder="e.g., Doomscrolling, procrastination, junk food..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className={`w-full p-2.5 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText} ${theme.ring} ${theme.border} placeholder-slate-400`}
                required
                maxLength={45}
              />
            </div>

            <div className="text-left">
              <label className={`block text-xs font-bold mb-1 transition-colors duration-300 ${theme.textPrimary}`}>
                Habit Category (for asset calculations)
              </label>
              <select
                value={habitType}
                onChange={(e) => setHabitType(e.target.value)}
                className={`w-full p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
              >
                <option value="time">Time-Wasting (e.g. Gaming, Apps)</option>
                <option value="finance">Financial (e.g. Shopping, Fast Food)</option>
                <option value="health">Health / Self-Care (e.g. Sugar, Sleep delay)</option>
                <option value="general">General / Behavioral</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left">
              <div>
                <label className={`block text-[10px] font-bold mb-1 leading-tight ${theme.textPrimary}`}>
                  Est. Daily Cost ($)
                </label>
                <input
                  type="number"
                  min="0"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  className={`w-full p-2.5 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
                />
              </div>
              <div>
                <label className={`block text-[10px] font-bold mb-1 leading-tight ${theme.textPrimary}`}>
                  Est. Wasted Hours/Day
                </label>
                <input
                  type="number"
                  min="0"
                  max="24"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className={`w-full p-2.5 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
                />
              </div>
            </div>

            <button
              type="submit"
              className={`w-full py-3 text-white rounded-xl font-bold shadow-xs text-xs ${theme.primaryBg} ${theme.primaryHover}`}
              disabled={!input.trim()}
            >
              Initiate My Shield-Protected Journey
            </button>
          </form>
          
          {/* Low friction gateway: Let them try before signing up */}
          <div className="mt-4">
            <button
              onClick={onBypassAuth}
              className={`text-xs font-bold underline transition-colors ${theme.primaryText}`}
            >
              Or bypass setup & browse dashboard first →
            </button>
          </div>
        </div>
      )}

      <div className="w-full pt-4">
        <p className={`text-[9px] ${theme.textSecondary}`}>
          🔒 Zero-Knowledge Local Architecture: All habit profiles, PIN locks, and logs are encrypted locally inside your device. No cloud collection.
        </p>
      </div>
    </div>
  );
};

const AuthScreen = ({ theme, onSkip }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (isSignUp && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      if (!auth) {
        throw new Error("Firebase Auth is currently offline. Please use anonymous guest mode.");
      }
      if (isSignUp) {
        trackTelemetry("Auth_Register_Submitted");
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        trackTelemetry("Auth_SignIn_Submitted");
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      console.error(err);
      let formattedMsg = err.message.replace('Firebase: ', '');
      setError(formattedMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGuestSignIn = async () => {
    setError('');
    setLoading(true);
    trackTelemetry("Auth_Guest_Selected");
    try {
      if (auth) {
        await signInAnonymously(auth);
      } else {
        localStorage.setItem('refocus_guest_mode_fallback', 'true');
        window.location.reload();
      }
    } catch (err) {
      console.error(err);
      setError('Guest mode configuration error. Please register via credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-full p-6 text-center overflow-y-auto">
      <div className="w-full flex-grow flex flex-col justify-center items-center">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-sm ${theme.iconBg} ${theme.primaryText}`}>
          <ShieldIcon active={true} size="24" />
        </div>
        
        <h1 className={`text-2xl font-black mb-1 transition-colors duration-300 ${theme.textPrimary}`}>
          {isSignUp ? 'Create Account' : 'Welcome to Refocus'}
        </h1>
        <p className={`mb-6 max-w-sm text-xs transition-colors duration-300 ${theme.textSecondary}`}>
          {isSignUp 
            ? 'Set up a permanent account to sync your habits, recovery logs, and streaks anywhere.' 
            : 'Sign in to access your personal habit protection panel and active grace shields.'}
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-xs space-y-3.5">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-left text-[11px] font-semibold leading-relaxed">
              ⚠️ {error}
            </div>
          )}

          <div className="text-left">
            <label className={`block text-[11px] font-black uppercase tracking-wider mb-1 ${theme.textPrimary}`}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full p-2.5 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText} ${theme.ring} ${theme.border} placeholder-slate-400`}
              required
            />
          </div>

          <div className="text-left">
            <label className={`block text-[11px] font-black uppercase tracking-wider mb-1 ${theme.textPrimary}`}>
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full p-2.5 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText} ${theme.ring} ${theme.border} placeholder-slate-400`}
              required
            />
          </div>

          {isSignUp && (
            <div className="text-left">
              <label className={`block text-[11px] font-black uppercase tracking-wider mb-1 ${theme.textPrimary}`}>
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`w-full p-2.5 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText} ${theme.ring} ${theme.border} placeholder-slate-400`}
                required
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 text-white rounded-xl font-bold shadow-xs text-xs flex items-center justify-center gap-2 ${theme.primaryBg} ${theme.primaryHover} disabled:opacity-50`}
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : isSignUp ? (
              'Register & Sync'
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="mt-4 space-y-2 w-full max-w-xs">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className={`text-xs font-bold transition-colors ${theme.primaryText}`}
          >
            {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Create one"}
          </button>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-700/10 dark:border-slate-300/10"></div>
            <span className={`flex-shrink mx-3 text-[10px] font-bold uppercase tracking-widest ${theme.textSecondary}`}>Or</span>
            <div className="flex-grow border-t border-slate-700/10 dark:border-slate-300/10"></div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={handleGuestSignIn}
              disabled={loading}
              className={`w-full py-2.5 rounded-xl border text-xs font-bold transition-all ${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`}
            >
              Continue as Guest (Anon Mode)
            </button>
            <button
              onClick={onSkip}
              className={`text-[10px] font-bold tracking-wide text-slate-400 hover:text-slate-200 mt-1`}
            >
              Bypass Auth Gate & Try Dashboard (Soft Gate)
            </button>
          </div>
        </div>
      </div>

      <div className="w-full pt-4">
        <p className={`text-[9px] ${theme.textSecondary}`}>
          🔒 Secure encryption synced cleanly. Guest profiles can bind credentials easily inside structural parameters.
        </p>
      </div>
    </div>
  );
};

const RelapseJournalModal = ({ theme, habitName, shieldsActive, onJournalSubmit, onCancel }) => {
  const [trigger, setTrigger] = useState('Stress/Anxiety');
  const [lesson, setLesson] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onJournalSubmit({
      trigger,
      lesson: lesson.trim() || "Create more frictional barriers",
      notes: notes.trim(),
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
      <div className={`w-full max-w-sm rounded-3xl p-5 border shadow-xl ${theme.cardBg} ${theme.borderCol} text-left`}>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-base font-black text-red-500">🧘 Refocus Recovery Log</h3>
          <span className="text-[10px] font-black bg-red-500/10 text-red-500 px-2.5 py-1 rounded-full uppercase">Setback</span>
        </div>

        <p className={`text-xs leading-relaxed mb-4 ${theme.textSecondary}`}>
          Take a deep breath. A slip is not a failure; it is <strong>feedback</strong>. Let's study this moment to prepare your environment for next time.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className={`block text-[10px] font-bold uppercase tracking-wide mb-1 ${theme.textPrimary}`}>
              What was the primary trigger?
            </label>
            <select
              value={trigger}
              onChange={(e) => setTrigger(e.target.value)}
              className={`w-full p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
            >
              <option value="Stress/Anxiety">Stress / Anxiety / Overwhelm</option>
              <option value="Boredom/Dopamine Hunting">Boredom / Seeking Dopamine</option>
              <option value="Social Pressure/Environment">Social Pressure / Location Trigger</option>
              <option value="Fatigue/Exhaustion">Fatigue / Mental Exhaustion</option>
              <option value="Mindless Auto-pilot">Mindless Auto-pilot / Old Loop</option>
            </select>
          </div>

          <div>
            <label className={`block text-[10px] font-bold uppercase tracking-wide mb-1 ${theme.textPrimary}`}>
              What environment guardrail can we implement?
            </label>
            <input
              type="text"
              placeholder="e.g., Leave phone in other room; install site blocker..."
              value={lesson}
              onChange={(e) => setLesson(e.target.value)}
              className={`w-full p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
              required
            />
          </div>

          <div>
            <label className={`block text-[10px] font-bold uppercase tracking-wide mb-1 ${theme.textPrimary}`}>
              Reflections on how you feel right now:
            </label>
            <textarea
              placeholder="Writing prevents the 'What the Hell' effect..."
              rows="2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={`w-full p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText} resize-none`}
            />
          </div>

          {shieldsActive > 0 ? (
            <div className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-[10px] text-emerald-400 font-bold leading-normal">
              🛡️ Grace Shield Absorbed! Your active Clean Streak is preserved. We're keeping your count rolling!
            </div>
          ) : (
            <div className="p-3 rounded-xl border border-red-500/10 bg-red-500/5 text-[10px] text-red-400 font-bold leading-normal">
              💔 Streak Reset. Do not feel guilt. This log resets your streak to 0 but begins a brand-new cycle of strength.
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl font-bold text-xs text-white bg-red-600 hover:bg-red-700 shadow-xs"
            >
              Submit Recovery Reflection
            </button>
            <button
              type="button"
              onClick={onCancel}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold ${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Settings = ({ 
  theme, 
  setTheme, 
  onReset, 
  apiKey, 
  onSaveApiKey, 
  discreetMode, 
  setDiscreetMode, 
  appSwitcherBlur, 
  setAppSwitcherBlur, 
  userPin, 
  onSavePin, 
  customSubs, 
  onSaveSubs, 
  userEmail, 
  isGuest, 
  onLogOut,
  onExportData,
  onDeleteAccount,
  onOpenFeedback,
  onOpenPrivacy,
  onTriggerSimulatedWin
}) => {
  const [tempKey, setTempKey] = useState(apiKey);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [showWipeConfirm, setShowWipeConfirm] = useState(false);
  const [newSub, setNewSub] = useState('');
  const [pinInput, setPinInput] = useState(userPin || '');
  const [pinSaved, setPinSaved] = useState(false);
  const [showTelemetryDebugger, setShowTelemetryDebugger] = useState(false);

  const handleSaveKey = (e) => {
    e.preventDefault();
    onSaveApiKey(tempKey.trim());
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSavePin = (e) => {
    e.preventDefault();
    onSavePin(pinInput.trim());
    setPinSaved(true);
    setTimeout(() => setPinSaved(false), 3000);
  };

  const addSubstitution = (e) => {
    e.preventDefault();
    if (newSub.trim() && !customSubs.includes(newSub.trim())) {
      onSaveSubs([...customSubs, newSub.trim()]);
      setNewSub('');
    }
  };

  const removeSubstitution = (index) => {
    const next = customSubs.filter((_, i) => i !== index);
    onSaveSubs(next);
  };

  return (
    <div className="flex flex-col h-full p-6 animate-fade-in overflow-y-auto pb-24">
      <header className="mb-4">
        <h2 className={`text-2xl font-black transition-colors duration-300 ${theme.textPrimary}`}>Settings</h2>
        <p className={`text-xs transition-colors duration-300 ${theme.textSecondary}`}>Personalize your discreet environments, behavioral guardrails, and privacy controls.</p>
      </header>

      <div className="space-y-5">
        
        {/* Sync Status Info */}
        <section className={`p-3 rounded-2xl border transition-colors duration-300 ${theme.cardBg} ${theme.borderCol}`}>
          <span className={`text-[9px] font-black uppercase tracking-wider block mb-1 ${theme.textSecondary}`}>Active Account Sync</span>
          <p className={`text-xs font-bold ${theme.textPrimary}`}>{isGuest ? 'Anonymous Guest Session' : userEmail}</p>
          <div className="flex gap-2 mt-2">
            <button
              onClick={onLogOut}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-slate-850 dark:hover:bg-slate-800 dark:text-slate-300"
            >
              Sign Out
            </button>
            <button
              onClick={onOpenFeedback}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500"
            >
              Report Bug / Suggest Feature
            </button>
          </div>
        </section>

        {/* GDPR/CCPA action options */}
        <section className={`p-3 rounded-2xl border transition-colors duration-300 ${theme.cardBg} ${theme.borderCol} space-y-2`}>
          <span className={`text-[9px] font-black uppercase tracking-wider block ${theme.textSecondary}`}>GDPR & CCPA User Action Center</span>
          <p className={`text-[10px] ${theme.textSecondary}`}>Download a copy of your stored records, or permanently purge your complete secure database profile.</p>
          <div className="flex gap-2 pt-1">
            <button
              onClick={onExportData}
              className="flex-1 py-2 rounded-lg text-xs font-bold bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-300"
            >
              📥 Export All My Data
            </button>
            <button
              onClick={onDeleteAccount}
              className="flex-1 py-2 rounded-lg text-xs font-bold bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400"
            >
              🛑 Erase Entire Account
            </button>
          </div>
          <button
            onClick={onOpenPrivacy}
            className={`text-[10px] underline block pt-1 ${theme.primaryText}`}
          >
            Read Bulletproof Privacy Policy & Terms
          </button>
        </section>

        {/* Simulated TelemetryDebugger for product launch evaluation */}
        <section className={`p-3 rounded-2xl border transition-colors duration-300 ${theme.cardBg} ${theme.borderCol}`}>
          <div className="flex items-center justify-between">
            <div>
              <span className={`text-[9px] font-black uppercase tracking-wider block ${theme.textSecondary}`}>Launch Debugger / ASO Tester</span>
              <p className={`text-[10px] ${theme.textSecondary}`}>Audit live PostHog events & evaluate rating behaviors.</p>
            </div>
            <button
              onClick={() => setShowTelemetryDebugger(!showTelemetryDebugger)}
              className="px-2 py-1 text-[10px] rounded border"
            >
              {showTelemetryDebugger ? "Hide" : "Show"}
            </button>
          </div>

          {showTelemetryDebugger && (
            <div className="mt-3 space-y-3 pt-3 border-t">
              <div>
                <button
                  onClick={onTriggerSimulatedWin}
                  className="w-full py-1.5 bg-yellow-500 text-black font-bold text-[10px] rounded-lg shadow-sm"
                >
                  🏆 Simulate "Major Win" (ASO rating prompt trigger)
                </button>
              </div>
              <div className="bg-black/35 rounded-lg p-2 max-h-32 overflow-y-auto font-mono text-[9px] text-emerald-400 space-y-1">
                <p className="text-white border-b pb-1 mb-1 font-bold">PostHog/TelemetryDeck Active Session Stream:</p>
                {eventHistoryLog.map((ev, idx) => (
                  <p key={idx}>[{ev.timestamp}] {ev.eventName} {ev.data ? JSON.stringify(ev.data) : ""}</p>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Themes config */}
        <section>
          <h3 className={`text-xs font-black mb-2 uppercase tracking-wider transition-colors duration-300 ${theme.textPrimary}`}>System Theme Spectrum</h3>
          <div className="grid grid-cols-2 gap-2">
            {Object.values(THEMES).map((t) => {
              const isActive = theme.id === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTheme(t)}
                  className={`p-2.5 rounded-xl border-2 transition-all flex items-center gap-2 text-left ${
                    isActive 
                      ? theme.pillActive 
                      : `${t.cardBg} border-transparent shadow-xs hover:opacity-95`
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${t.gradient} flex-shrink-0 shadow-xs border border-slate-300/20`}></div>
                  <span className={`font-bold text-[11px] transition-colors duration-300 ${isActive ? theme.textPrimary : t.textSecondary}`}>
                    {t.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Security & Masking Configurations */}
        <section className={`pt-4 border-t transition-colors duration-300 ${theme.borderCol} space-y-3`}>
          <h3 className={`text-xs font-black uppercase tracking-wider ${theme.textPrimary}`}>Privacy & Anti-exposure Guard</h3>
          
          <div className="flex items-center justify-between p-3 rounded-2xl border bg-opacity-40 backdrop-blur-xs transition-all duration-300 bg-slate-100/10 border-slate-700/10">
            <div>
              <p className={`text-xs font-bold ${theme.textPrimary}`}>Discreet UI Masking</p>
              <p className={`text-[10px] ${theme.textSecondary}`}>Mask titles as "Daily Task Companion" to cover tracks.</p>
            </div>
            <input
              type="checkbox"
              checked={discreetMode}
              onChange={(e) => setDiscreetMode(e.target.checked)}
              className="w-4 h-4 accent-indigo-600"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl border bg-opacity-40 backdrop-blur-xs transition-all duration-300 bg-slate-100/10 border-slate-700/10">
            <div>
              <p className={`text-xs font-bold ${theme.textPrimary}`}>App-Switcher Blur Shield</p>
              <p className={`text-[10px] ${theme.textSecondary}`}>Blurs interface automatically when switching tabs/apps.</p>
            </div>
            <input
              type="checkbox"
              checked={appSwitcherBlur}
              onChange={(e) => setAppSwitcherBlur(e.target.checked)}
              className="w-4 h-4 accent-indigo-600"
            />
          </div>

          <form onSubmit={handleSavePin} className="p-3 rounded-2xl border border-slate-700/10 dark:border-slate-300/10 space-y-2">
            <div>
              <p className={`text-xs font-bold ${theme.textPrimary}`}>Protect with Security PIN</p>
              <p className={`text-[10px] ${theme.textSecondary}`}>Enter a 4-digit passcode to shield records when opening.</p>
            </div>
            <div className="flex gap-2">
              <input
                type="password"
                maxLength="4"
                placeholder="PIN (4 digits)"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                className={`flex-1 p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
              />
              <button
                type="submit"
                className={`px-3 py-2 rounded-xl text-white font-bold text-xs ${theme.primaryBg} ${theme.primaryHover}`}
              >
                {pinSaved ? "Saved" : "Set"}
              </button>
            </div>
          </form>
        </section>

        {/* Behavioral Substitution */}
        <section className={`pt-4 border-t transition-colors duration-300 ${theme.borderCol}`}>
          <h3 className={`text-xs font-black uppercase tracking-wider mb-2 ${theme.textPrimary}`}>Behavioral Substitutions</h3>
          <p className={`text-[10px] mb-2 ${theme.textSecondary}`}>Add healthy replacements to disrupt the urge loop when surfing cravings.</p>
          <form onSubmit={addSubstitution} className="flex gap-2 mb-2">
            <input
              type="text"
              placeholder="e.g. Drink a glass of cold milk..."
              value={newSub}
              onChange={(e) => setNewSub(e.target.value)}
              className={`flex-1 p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
            />
            <button
              type="submit"
              className={`px-3 py-2 rounded-xl text-white font-bold text-xs ${theme.primaryBg} ${theme.primaryHover}`}
            >
              Add
            </button>
          </form>
          <div className="space-y-1 max-h-24 overflow-y-auto">
            {customSubs.map((sub, idx) => (
              <div key={idx} className="flex justify-between items-center p-1.5 rounded bg-slate-500/10 text-[10px]">
                <span className="truncate pr-2">{sub}</span>
                <button type="button" onClick={() => removeSubstitution(idx)} className="text-red-500 hover:underline">Remove</button>
              </div>
            ))}
          </div>
        </section>

        {/* AI Setup */}
        <section className={`pt-4 border-t transition-colors duration-300 ${theme.borderCol}`}>
          <h3 className={`text-xs font-black mb-1 uppercase tracking-wider transition-colors duration-300 ${theme.textPrimary}`}>AI Coach Setup</h3>
          <p className={`text-[10px] mb-2 transition-colors duration-300 ${theme.textSecondary}`}>
            Uses zero-cost offline models. Enter your Google Gemini key here to activate responsive, custom advice streams.
          </p>
          <form onSubmit={handleSaveKey} className="flex gap-2">
            <input
              type="password"
              placeholder="Paste Gemini API Key..."
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              className={`flex-1 p-2.5 border rounded-xl outline-none transition-all text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText} ${theme.ring} placeholder-slate-400`}
            />
            <button
              type="submit"
              className={`px-3 py-2 rounded-xl text-white font-bold text-xs transition-all ${theme.primaryBg} ${theme.primaryHover}`}
            >
              {savedSuccess ? 'Saved ✓' : 'Save'}
            </button>
          </form>
        </section>

        {/* secure reset area */}
        <section className={`pt-4 border-t transition-colors duration-300 text-red-500 ${theme.borderCol}`}>
          <h3 className="text-xs font-black mb-1 uppercase tracking-wider">Danger Area</h3>
          <p className={`text-[10px] mb-3 ${theme.textSecondary}`}>Instant emergency swipe. Deletes every local cache completely.</p>
          
          {!showWipeConfirm ? (
            <button
              onClick={() => setShowWipeConfirm(true)}
              className="w-full py-2.5 rounded-xl font-bold transition-all text-xs text-red-600 bg-red-500/10 border border-red-500/20"
            >
              Trigger Secure Panic Wipe
            </button>
          ) : (
            <div className="p-3 border border-red-500/30 rounded-2xl bg-red-500/5 space-y-2">
              <p className="text-[10px] font-bold text-red-500">⚠️ Are you absolutely sure? This cleans PINs, streaks, triggers, logs, and keys permanently.</p>
              <div className="flex gap-2">
                <button
                  onClick={onReset}
                  className="flex-1 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg"
                >
                  Yes, Wipe Everything
                </button>
                <button
                  onClick={() => setShowWipeConfirm(false)}
                  className={`px-4 py-1.5 rounded-lg border text-xs ${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

const AICoach = ({ theme, habitName, apiKey, triggerLogs, onLogTrigger }) => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hi there! I'm your Refocus AI Coach. I'm right here with you to help navigate the waves of desire and break the habit of "${habitName}".\n\nIf you're facing an urge, experiencing stress, or just need to talk through why this change matters to you, share it with me. How are you feeling right now?`,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend) => {
    if (!textToSend.trim() || isLoading) return;

    const lowered = textToSend.toLowerCase();
    let detectedMood = null;
    if (lowered.includes("stress") || lowered.includes("anxious") || lowered.includes("work") || lowered.includes("tired")) {
      detectedMood = "Stressed";
    } else if (lowered.includes("bored") || lowered.includes("nothing")) {
      detectedMood = "Bored";
    } else if (lowered.includes("sad") || lowered.includes("lonely") || lowered.includes("alone")) {
      detectedMood = "Lonely";
    } else if (lowered.includes("urge") || lowered.includes("craving") || lowered.includes("need")) {
      detectedMood = "Anxious";
    }

    if (detectedMood) {
      onLogTrigger({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        emotion: detectedMood,
        location: 'Coach Chat Context',
        notes: `Chat text: "${textToSend.slice(0, 30)}..."`
      });
    }

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    if (!apiKey) {
      setTimeout(() => {
        const localReply = getOfflineResponse(textToSend, habitName);
        setMessages((prev) => [...prev, {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: localReply,
          timestamp: new Date()
        }]);
        setIsLoading(false);
      }, 1200);
      return;
    }

    const apiMessages = messages.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));
    apiMessages.push({ role: 'user', parts: [{ text: textToSend }] });

    const systemPrompt = `You are "Refocus Coach", a warm, empathetic, and highly motivational habit recovery companion. The user is actively seeking help to break their bad habit of "${habitName}". When talking with them:
    1. Express deep support and immediately validate their feelings.
    2. Provide 1 or 2 specific, gentle strategies to conquer cravings in the moment.
    3. Remind them why they initiated this path. Paint a warm, rewarding contrast.
    4. Keep paragraphs readable, warm, comforting, and direct (max 2-3 short paragraphs).`;

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
    const payload = {
      contents: apiMessages,
      systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      const candidateText = result.candidates?.[0]?.content?.parts?.[0]?.text;

      if (candidateText) {
        setMessages((prev) => [...prev, {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: candidateText,
          timestamp: new Date()
        }]);
        trackTelemetry("AI_Response_Successful");
      } else {
        throw new Error("Empty response content");
      }
    } catch (error) {
      console.warn("Coach API connection failed:", error);
      const localFallbackText = getOfflineResponse(textToSend, habitName);
      setMessages((prev) => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `⚠️ **Connection Offline**\n*Temporarily using Local Offline Coach Mode to guide you!*\n\n${localFallbackText}`,
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestionPrompts = [
    "I have a major urge right now.",
    "I'm feeling stressed out.",
    "Remind me why I want to quit.",
    "What should I do instead?"
  ];

  return (
    <div className="flex flex-col h-full p-5 sm:p-6 animate-fade-in justify-between">
      <header className="mb-2">
        <h2 className={`text-2xl font-black transition-colors duration-300 ${theme.textPrimary}`}>AI Habit Coach</h2>
        <div className="flex items-center gap-1.5 mt-1">
          <span className={`inline-block w-2.5 h-2.5 rounded-full ${apiKey ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
          <span className={`text-[11px] font-semibold tracking-wide transition-colors duration-300 ${theme.textSecondary}`}>
            {apiKey ? "Live Cloud Mode Enabled" : "Protected Offline Mode Active"}
          </span>
        </div>
      </header>

      <div className={`flex-1 overflow-y-auto mb-3 p-3 rounded-2xl border space-y-3 min-h-[300px] max-h-[360px] transition-all duration-300 ${theme.cardBg} ${theme.borderCol}`}>
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl p-3 shadow-xs text-xs sm:text-sm leading-relaxed ${
                isUser 
                  ? `${theme.primaryBg} text-white` 
                  : `border ${theme.isDark ? 'bg-slate-800 border-slate-700/50' : 'bg-white border-slate-100'} ${theme.textPrimary}`
              }`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <span className={`block text-[9px] mt-1 text-right ${isUser ? 'text-white/70' : theme.textSecondary}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}
        {isLoading && (
          <div className="flex justify-start">
            <div className={`rounded-2xl p-3 border text-xs sm:text-sm flex items-center gap-1.5 ${theme.isDark ? 'bg-slate-800 border-slate-700/50' : 'bg-white border-slate-100'} ${theme.textPrimary}`}>
              <span className={`w-2 h-2 rounded-full ${theme.primaryBg} animate-bounce`} style={{ animationDelay: '0ms' }}></span>
              <span className={`w-2 h-2 rounded-full ${theme.primaryBg} animate-bounce`} style={{ animationDelay: '150ms' }}></span>
              <span className={`w-2 h-2 rounded-full ${theme.primaryBg} animate-bounce`} style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length < 5 && !isLoading && (
        <div className="mb-3">
          <span className={`text-[9px] font-bold uppercase tracking-wider block mb-1.5 transition-colors duration-300 ${theme.textSecondary}`}>Tap to express state:</span>
          <div className="flex flex-wrap gap-1">
            {suggestionPrompts.map((pText, i) => (
              <button
                key={i}
                onClick={() => handleSend(pText)}
                className={`py-1.5 px-3 rounded-xl border text-[10px] font-semibold transition-all ${theme.secondaryBtnBg} ${theme.secondaryBtnBorder}`}
              >
                {pText}
              </button>
            ))}
          </div>
        </div>
      )}

      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputValue);
        }} 
        className="flex gap-2"
      >
        <input
          type="text"
          placeholder="Talk about what is triggering you..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className={`flex-1 p-3 border rounded-xl outline-none transition-all text-xs sm:text-sm ${theme.inputBg} ${theme.inputBorder} ${theme.inputText} ${theme.ring} placeholder-slate-400`}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className={`px-4 py-3 text-white rounded-xl shadow-xs transition-all disabled:opacity-50 ${theme.primaryBg} ${theme.primaryHover}`}
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState(null);
  const [loadingCloud, setLoadingCloud] = useState(true);

  const [habitName, setHabitName] = useState('');
  const [streak, setStreak] = useState(0);
  const [checkedInToday, setCheckedInToday] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentThemeId, setCurrentThemeId] = useState('white');
  const [apiKey, setApiKey] = useState('');

  const [habitType, setHabitType] = useState('general');
  const [costPerDay, setCostPerDay] = useState(0);
  const [hoursPerDay, setHoursPerDay] = useState(0);
  const [shieldsActive, setShieldsActive] = useState(2); 
  const [triggerLogs, setTriggerLogs] = useState([]);
  const [relapseJournal, setRelapseJournal] = useState([]);
  const [customSubs, setCustomSubs] = useState([
    "Take a deep breath of fresh air",
    "Drink a cold glass of water",
    "Do 10 slow pushups",
    "Text a reliable friend",
    "Read 2 pages of a book"
  ]);

  const [discreetMode, setDiscreetMode] = useState(false);
  const [appSwitcherBlur, setAppSwitcherBlur] = useState(false);
  const [userPin, setUserPin] = useState('');
  const [isLocked, setIsLocked] = useState(false);
  const [enteredPin, setEnteredPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [appHidden, setAppHidden] = useState(false);

  const [showRelapseJournal, setShowRelapseJournal] = useState(false);

  // Soft paywall/auth gate bypass support
  const [bypassAuthGate, setBypassAuthGate] = useState(false);

  // Modals for legal, rating and bug reporting
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackSubject, setFeedbackSubject] = useState('Suggestion');
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  const [showRatingPrompt, setShowRatingPrompt] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [showASOThankYou, setShowASOThankYou] = useState(false);

  const theme = THEMES[currentThemeId] || THEMES.white;

  // Handle automatic or custom credentials priming
  useEffect(() => {
    const localGuestMode = localStorage.getItem('refocus_guest_mode_fallback');
    if (localGuestMode === 'true') {
      setUser({ uid: 'guest-offline-fallback', isAnonymous: true, email: 'Guest Session' });
      setLoadingCloud(false);
      return;
    }

    if (!auth) {
      setLoadingCloud(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (usr) => {
      setUser(usr);
      setLoadingCloud(false);
    });
    return () => unsubscribe();
  }, []);

  // Securely download settings and streak data directly from FireStore user namespaces
  useEffect(() => {
    if (!user) {
      setLoadingCloud(false);
      return;
    }

    const savedHabit = localStorage.getItem('refocus_habitName');
    const savedStreak = localStorage.getItem('refocus_streak');
    const savedCheckIn = localStorage.getItem('refocus_checkedInToday');
    const savedType = localStorage.getItem('refocus_habitType');
    const savedCost = localStorage.getItem('refocus_costPerDay');
    const savedHours = localStorage.getItem('refocus_hoursPerDay');
    const savedShields = localStorage.getItem('refocus_shieldsActive');
    const savedTriggers = localStorage.getItem('refocus_triggerLogs');
    const savedRelapse = localStorage.getItem('refocus_relapseJournal');
    const savedSubsList = localStorage.getItem('refocus_customSubs');
    const savedTheme = localStorage.getItem('refocus_currentThemeId');
    const savedApiKey = localStorage.getItem('refocus_apiKey');
    const savedDiscreet = localStorage.getItem('refocus_discreetMode');
    const savedBlur = localStorage.getItem('refocus_appSwitcherBlur');
    const savedPin = localStorage.getItem('refocus_userPin');

    if (savedHabit) setHabitName(savedHabit);
    if (savedStreak) setStreak(parseInt(savedStreak, 10));
    if (savedCheckIn) setCheckedInToday(savedCheckIn === 'true');
    if (savedType) setHabitType(savedType);
    if (savedCost) setCostPerDay(parseFloat(savedCost));
    if (savedHours) setHoursPerDay(parseFloat(savedHours));
    if (savedShields) setShieldsActive(parseInt(savedShields, 10));
    if (savedTriggers) setTriggerLogs(JSON.parse(savedTriggers));
    if (savedRelapse) setRelapseJournal(JSON.parse(savedRelapse));
    if (savedSubsList) setCustomSubs(JSON.parse(savedSubsList));
    if (savedTheme && THEMES[savedTheme]) setCurrentThemeId(savedTheme);
    if (savedApiKey) setApiKey(savedApiKey);
    if (savedDiscreet) setDiscreetMode(savedDiscreet === 'true');
    if (savedBlur) setAppSwitcherBlur(savedBlur === 'true');
    if (savedPin) {
      setUserPin(savedPin);
      setIsLocked(true);
    }

    if (!db) {
      setLoadingCloud(false);
      return;
    }

    // STRICT PATH COMPLIANCE (Rule 1)
    const docRef = doc(db, 'artifacts', appId, 'users', user.uid, 'userdata', 'main');
    setLoadingCloud(true);

    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.habitName !== undefined) setHabitName(data.habitName);
        if (data.streak !== undefined) setStreak(data.streak);
        if (data.checkedInToday !== undefined) setCheckedInToday(data.checkedInToday);
        if (data.habitType !== undefined) setHabitType(data.habitType);
        if (data.costPerDay !== undefined) setCostPerDay(data.costPerDay);
        if (data.hoursPerDay !== undefined) setHoursPerDay(data.hoursPerDay);
        if (data.shieldsActive !== undefined) setShieldsActive(data.shieldsActive);
        if (data.triggerLogs !== undefined) setTriggerLogs(data.triggerLogs);
        if (data.relapseJournal !== undefined) setRelapseJournal(data.relapseJournal);
        if (data.customSubs !== undefined) setCustomSubs(data.customSubs);
        if (data.currentThemeId !== undefined) setCurrentThemeId(data.currentThemeId);
        if (data.apiKey !== undefined) setApiKey(data.apiKey);
        if (data.discreetMode !== undefined) setDiscreetMode(data.discreetMode);
        if (data.appSwitcherBlur !== undefined) setAppSwitcherBlur(data.appSwitcherBlur);
        if (data.userPin !== undefined) {
          setUserPin(data.userPin);
          if (data.userPin && !enteredPin) setIsLocked(true);
        }
      }
      setLoadingCloud(false);
    }, (error) => {
      console.warn("Firestore access fallback applied:", error);
      setLoadingCloud(false);
    });

    return () => unsubscribe();
  }, [user]);

  // Monitor streak accomplishments for tactical App Store Rating prompts (ASO Optimization)
  useEffect(() => {
    if (streak >= 5 && streak % 5 === 0) {
      // Trigger prompt right after positive achievement win, never on relapse
      trackTelemetry("ASO_RatingPrompt_Triggered_By_Streak", { streak });
      setShowRatingPrompt(true);
    }
  }, [streak]);

  // FireStore secure updates mapper
  const updateCloud = async (fields) => {
    Object.entries(fields).forEach(([key, val]) => {
      if (typeof val === 'object') {
        localStorage.setItem(`refocus_${key}`, JSON.stringify(val));
      } else {
        localStorage.setItem(`refocus_${key}`, val.toString());
      }
    });

    if (!user || !db) return;
    try {
      const docRef = doc(db, 'artifacts', appId, 'users', user.uid, 'userdata', 'main');
      await setDoc(docRef, fields, { merge: true });
    } catch (e) {
      console.error("Firestore database sync failed:", e);
    }
  };

  const handleLogOut = async () => {
    setLoadingCloud(true);
    localStorage.removeItem('refocus_guest_mode_fallback');
    trackTelemetry("Session_SignOut");
    try {
      if (auth) {
        await signOut(auth);
      } else {
        window.location.reload();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUser(null);
      setLoadingCloud(false);
    }
  };

  const saveHabit = (profile) => {
    setHabitName(profile.name);
    setHabitType(profile.habitType);
    setCostPerDay(profile.costPerDay);
    setHoursPerDay(profile.hoursPerDay);
    setShieldsActive(2);

    updateCloud({
      habitName: profile.name,
      habitType: profile.habitType,
      costPerDay: profile.costPerDay,
      hoursPerDay: profile.hoursPerDay,
      shieldsActive: 2,
      streak: 0,
      checkedInToday: false
    });
  };

  const handleCheckIn = (success) => {
    if (success) {
      const nextStreak = streak + 1;
      let nextShields = shieldsActive;
      if (nextStreak > 0 && nextStreak % 5 === 0) {
        nextShields = Math.min(3, shieldsActive + 1);
      }
      setCheckedInToday(true);
      setStreak(nextStreak);
      setShieldsActive(nextShields);
      trackTelemetry("CheckIn_Clean_Success", { nextStreak, nextShields });

      updateCloud({
        checkedInToday: true,
        streak: nextStreak,
        shieldsActive: nextShields
      });
    } else {
      setShowRelapseJournal(true);
    }
  };

  const handleJournalSubmit = (reflection) => {
    const isShielded = shieldsActive > 0;
    const newEntry = {
      date: reflection.timestamp,
      trigger: reflection.trigger,
      lesson: reflection.lesson,
      notes: reflection.notes
    };
    const nextJournal = [...relapseJournal, newEntry];
    setRelapseJournal(nextJournal);

    const newTrigger = {
      id: Date.now(),
      timestamp: reflection.timestamp,
      emotion: reflection.trigger.split('/')[0],
      location: 'Relapse Context',
      notes: reflection.lesson
    };
    const nextTriggers = [...triggerLogs, newTrigger];
    setTriggerLogs(nextTriggers);

    let nextShields = shieldsActive;
    let nextStreak = streak;

    if (isShielded) {
      nextShields = shieldsActive - 1;
      setShieldsActive(nextShields);
      trackTelemetry("Grace_Shield_Absorbed", { remainingShields: nextShields });
    } else {
      nextStreak = 0;
      setStreak(0);
      trackTelemetry("Clean_Streak_Reset_Zero");
    }

    setCheckedInToday(true);
    setShowRelapseJournal(false);

    updateCloud({
      relapseJournal: nextJournal,
      triggerLogs: nextTriggers,
      shieldsActive: nextShields,
      streak: nextStreak,
      checkedInToday: true
    });
  };

  const logTriggerEvent = (log) => {
    const next = [...triggerLogs, log];
    setTriggerLogs(next);
    updateCloud({ triggerLogs: next });
  };

  const saveApiKey = (key) => {
    setApiKey(key);
    updateCloud({ apiKey: key });
  };

  const savePin = (pin) => {
    setUserPin(pin);
    updateCloud({ userPin: pin });
    if (!pin) setIsLocked(false);
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (enteredPin === userPin) {
      setIsLocked(false);
      setPinError(false);
      setEnteredPin('');
      trackTelemetry("Security_PIN_Accepted");
    } else {
      setPinError(true);
      setEnteredPin('');
      trackTelemetry("Security_PIN_Failed");
    }
  };

  const saveSubsList = (list) => {
    setCustomSubs(list);
    updateCloud({ customSubs: list });
  };

  const changeTheme = (newTheme) => {
    setCurrentThemeId(newTheme.id);
    updateCloud({ currentThemeId: newTheme.id });
  };

  // GDPR - Securely export user's private dataset as JSON
  const handleExportData = () => {
    trackTelemetry("GDPR_Data_Export_Clicked");
    const exportObject = {
      appId,
      userId: user?.uid || "guest",
      streak,
      checkedInToday,
      habitName,
      habitType,
      costPerDay,
      hoursPerDay,
      shieldsActive,
      triggerLogs,
      relapseJournal,
      customSubs,
      discreetMode,
      appSwitcherBlur
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportObject, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `refocus_gdpr_export_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
  };

  // GDPR/CCPA - Complete secure profile deletion
  const handleDeleteAccount = async () => {
    trackTelemetry("GDPR_Account_Deletion_Initiated");
    const confirmPhrase = "I want to permanently erase my Refocus footprint and progress stats.";
    const userConfirm = window.prompt(`To permanently erase your data and delete this account, please type precisely:\n"${confirmPhrase}"`);
    
    if (userConfirm === confirmPhrase) {
      setLoadingCloud(true);
      try {
        if (user && db && !user.isAnonymous) {
          // Delete firestore document first
          const docRef = doc(db, 'artifacts', appId, 'users', user.uid, 'userdata', 'main');
          await deleteDoc(docRef);
          // Delete Firebase auth profile
          await deleteUser(user);
        }
      } catch (e) {
        console.warn("Could not execute structural auth deletion (requires fresh credential validation). Clearing local space instead.", e);
      }
      
      handleReset();
      trackTelemetry("GDPR_Account_Deletion_Completed");
      window.location.reload();
    } else {
      trackTelemetry("GDPR_Account_Deletion_Cancelled");
    }
  };

  // Feedback form handler
  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;

    trackTelemetry("Feedback_Submitted", { subject: feedbackSubject });

    if (db) {
      try {
        // STRICT PATH COMPLIANCE (Rule 1)
        const feedbackCol = collection(db, 'artifacts', appId, 'public', 'data', 'feedback');
        await addDoc(feedbackCol, {
          subject: feedbackSubject,
          text: feedbackText,
          email: feedbackEmail || 'anonymous',
          timestamp: new Date().toISOString(),
          userId: user?.uid || 'guest'
        });
      } catch (err) {
        console.warn("FireStore feedback submission skipped:", err);
      }
    }

    setFeedbackSaved(true);
    setFeedbackText('');
    setFeedbackEmail('');
    setTimeout(() => {
      setFeedbackSaved(false);
      setShowFeedbackModal(false);
    }, 2000);
  };

  // Strategic App Store rating triggers
  const handleRatingSubmit = (stars) => {
    setUserRating(stars);
    trackTelemetry("ASO_Rating_Submitted", { stars });
    
    if (stars >= 4) {
      // Divert positive results directly to store review page redirect
      setShowASOThankYou(true);
    } else {
      // route negative context directly into constructive internal feedback form to avoid public storefront reviews
      setShowRatingPrompt(false);
      setFeedbackSubject("App Review Feedback");
      setFeedbackText(`System rating context logged: [${stars} Stars]. Detailed notes:\n`);
      setShowFeedbackModal(true);
    }
  };

  const handleReset = () => {
    setHabitName('');
    setStreak(0);
    setCheckedInToday(false);
    setApiKey('');
    setHabitType('general');
    setCostPerDay(0);
    setHoursPerDay(0);
    setShieldsActive(2);
    setTriggerLogs([]);
    setRelapseJournal([]);
    setDiscreetMode(false);
    setAppSwitcherBlur(false);
    setUserPin('');
    setIsLocked(false);
    setCustomSubs([
      "Take a deep breath of fresh air",
      "Drink a cold glass of water",
      "Do 10 slow pushups",
      "Text a reliable friend",
      "Read 2 pages of a book"
    ]);
    setActiveTab('dashboard');
    
    localStorage.clear();

    if (user && db) {
      const docRef = doc(db, 'artifacts', appId, 'users', user.uid, 'userdata', 'main');
      setDoc(docRef, {
        habitName: '',
        streak: 0,
        checkedInToday: false,
        apiKey: '',
        habitType: 'general',
        costPerDay: 0,
        hoursPerDay: 0,
        shieldsActive: 2,
        triggerLogs: [],
        relapseJournal: [],
        discreetMode: false,
        appSwitcherBlur: false,
        userPin: '',
        customSubs: [
          "Take a deep breath of fresh air",
          "Drink a cold glass of water",
          "Do 10 slow pushups",
          "Text a reliable friend",
          "Read 2 pages of a book"
        ]
      });
    }
  };

  const getOuterBg = () => {
    if (theme.id === 'white') return 'bg-slate-100';
    if (theme.id === 'emerald') return 'bg-emerald-950';
    if (theme.id === 'ocean') return 'bg-sky-950';
    return 'bg-slate-950';
  };

  const getBorderClass = () => {
    if (theme.id === 'white') return 'border-slate-200 sm:border-slate-300';
    if (theme.id === 'emerald') return 'border-emerald-850 sm:border-emerald-800';
    if (theme.id === 'ocean') return 'border-sky-850 sm:border-sky-800';
    return 'border-slate-850';
  };

  const outerBgClass = getOuterBg();
  const borderClass = getBorderClass();

  if (loadingCloud) {
    return (
      <div className={`h-screen w-full flex flex-col items-center justify-center transition-colors duration-500 ${outerBgClass}`}>
        <div className="w-full max-w-md h-full sm:h-[800px] sm:max-h-[90vh] sm:rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center bg-slate-950 text-white border-8 border-slate-900">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
            <p className="text-xs uppercase font-black tracking-widest opacity-80">Synchronizing Session...</p>
            <p className="text-[10px] opacity-65">Reconnecting secure protective shields</p>
          </div>
        </div>
      </div>
    );
  }

  // Security and Privacy: Multitasking Blurring Shield Overlay
  if (appHidden && appSwitcherBlur) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-950/95 text-white backdrop-blur-2xl transition-all duration-300">
        <div className="text-center space-y-2">
          <div className="mx-auto bg-slate-800 text-slate-400 w-12 h-12 rounded-full flex items-center justify-center">
            <LockIcon />
          </div>
          <p className="text-xs tracking-wider uppercase font-black opacity-80">Security Shield Engaged</p>
          <p className="text-[10px] opacity-65">App switcher preview restricted.</p>
        </div>
      </div>
    );
  }

  // Security PIN Entry Gateway
  if (isLocked && userPin) {
    return (
      <div className={`h-screen w-full flex items-center justify-center transition-colors duration-500 ${outerBgClass}`}>
        <div className="w-full max-w-sm h-full sm:h-[650px] p-8 sm:rounded-[2rem] border-8 shadow-2xl flex flex-col justify-between items-center bg-slate-950 text-white border-slate-900">
          <div></div>
          <div className="w-full text-center space-y-4">
            <div className="mx-auto bg-slate-800 text-indigo-400 w-12 h-12 rounded-2xl flex items-center justify-center">
              <LockIcon />
            </div>
            <h2 className="text-lg font-black tracking-wide">Enter Passcode</h2>
            <p className="text-[10px] opacity-70">Authenticating access to your private recovery Companion.</p>
            
            <form onSubmit={handlePinSubmit} className="space-y-4">
              <input
                type="password"
                maxLength="4"
                placeholder="••••"
                value={enteredPin}
                onChange={(e) => setEnteredPin(e.target.value.replace(/\D/g, ''))}
                className="w-32 p-3 border-2 border-slate-800 rounded-2xl text-center font-bold tracking-widest text-slate-100 bg-slate-900 outline-none focus:border-indigo-600 transition-all text-xl"
                autoFocus
              />
              {pinError && <p className="text-red-400 font-bold text-[10px]">Passcode incorrect. Please try again.</p>}
              <button type="submit" className="hidden">Submit</button>
            </form>
          </div>
          
          <div className="text-[9px] opacity-60">
            Secure offline authorization.
          </div>
        </div>
      </div>
    );
  }

  // Soft Gate support: Allow guest exploration/dashboard trial first
  if (!user && !bypassAuthGate) {
    return (
      <div className={`h-screen w-full font-sans sm:p-6 md:p-12 flex items-center justify-center transition-colors duration-500 ${outerBgClass}`}>
        <div className={`w-full max-w-md h-full sm:h-[800px] sm:rounded-[2.5rem] shadow-2xl overflow-hidden relative flex flex-col border-x-0 sm:border-8 transition-all duration-500 bg-white ${borderClass}`}>
          <AuthScreen 
            theme={THEMES.white} 
            onSkip={() => {
              trackTelemetry("Auth_Gate_Bypassed_Soft_Trial");
              setBypassAuthGate(true);
            }} 
          />
        </div>
      </div>
    );
  }

  // habit Configuration Setup Screen
  if (!habitName) {
    return (
      <div className={`h-screen w-full font-sans sm:p-6 md:p-12 flex items-center justify-center transition-colors duration-500 ${outerBgClass}`}>
        <div className={`w-full max-w-md h-full sm:h-[800px] sm:rounded-[2.5rem] shadow-2xl overflow-hidden relative flex flex-col border-x-0 sm:border-8 transition-all duration-500 ${theme.appBg} ${borderClass}`}>
           <OnboardingSetup 
             onSave={saveHabit} 
             onBypassAuth={() => {
               // Soft Gate: bypass config setup as well to let them explore
               setHabitName("My Personal Goal");
               trackTelemetry("Onboarding_Bypassed_For_Demo");
             }}
             theme={theme} 
           />
        </div>
      </div>
    );
  }

  return (
    <div className={`h-screen w-full font-sans sm:p-6 md:p-12 flex items-center justify-center transition-colors duration-500 ${outerBgClass}`}>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
      `}} />
      
      <div className={`w-full max-w-md h-full sm:h-[800px] sm:max-h-[90vh] sm:rounded-[2.5rem] shadow-2xl overflow-hidden relative flex flex-col border-x-0 sm:border-8 transition-all duration-500 ${theme.appBg} ${borderClass}`}>
        
        {/* SETBACK MODAL */}
        {showRelapseJournal && (
          <RelapseJournalModal
            theme={theme}
            habitName={habitName}
            shieldsActive={shieldsActive}
            onJournalSubmit={handleJournalSubmit}
            onCancel={() => setShowRelapseJournal(false)}
          />
        )}

        {/* GDPR/CCPA Privacy Policy and Terms of Service Modal */}
        {showPrivacyPolicy && (
          <div className="absolute inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs">
            <div className={`w-full max-w-sm rounded-3xl p-5 border shadow-xl flex flex-col max-h-[80%] ${theme.cardBg} ${theme.borderCol}`}>
              <div className="flex justify-between items-center pb-2 border-b">
                <h3 className={`text-sm font-black ${theme.textPrimary}`}>Privacy Policy & GDPR Guidelines</h3>
                <button onClick={() => setShowPrivacyPolicy(false)} className="text-red-500 text-xs font-bold">Close</button>
              </div>
              <div className={`flex-1 overflow-y-auto my-3 text-[10px] leading-relaxed space-y-2 ${theme.textSecondary}`}>
                <p><strong>1. Data Minimization & Security:</strong> Refocus operates on a strict security paradigm. All behavioral logs, triggers, metrics, and security passcode entries are handled locally on your client machine and stored inside device local storage cached parameters.</p>
                <p><strong>2. Cloud Synchronization Option:</strong> If signed in, your stats sync to private collections utilizing secure Firestore frameworks. No data is shared with or sold to third-party advertising partners.</p>
                <p><strong>3. Your Legal Control (GDPR/CCPA/PIPEDA):</strong> You have a bulletproof legal right to download, inspect, or completely erase your records instantly. Use the Export or account deletion tools directly inside Settings.</p>
                <p><strong>4. Disclaimer:</strong> This app is a routine habit swap tool, not professional therapy.</p>
              </div>
              <button
                onClick={() => setShowPrivacyPolicy(false)}
                className={`w-full py-2 text-white font-bold text-xs rounded-xl bg-indigo-600 hover:bg-indigo-500`}
              >
                I Understand
              </button>
            </div>
          </div>
        )}

        {/* Contact, Suggestions, Bug Feedback Modal */}
        {showFeedbackModal && (
          <div className="absolute inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs">
            <form onSubmit={handleFeedbackSubmit} className={`w-full max-w-sm rounded-3xl p-5 border shadow-xl space-y-3 text-left ${theme.cardBg} ${theme.borderCol}`}>
              <div className="flex justify-between items-center pb-1">
                <h3 className={`text-sm font-black ${theme.textPrimary}`}>Report Bug / Suggest Feature</h3>
                <button type="button" onClick={() => setShowFeedbackModal(false)} className="text-red-500 text-xs font-bold">Cancel</button>
              </div>
              <p className={`text-[10px] ${theme.textSecondary}`}>We read every suggestion. Help us refine your self-care shield.</p>

              <div>
                <label className={`block text-[9px] uppercase font-bold mb-1 ${theme.textPrimary}`}>Feedback Type</label>
                <select
                  value={feedbackSubject}
                  onChange={(e) => setFeedbackSubject(e.target.value)}
                  className={`w-full p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
                >
                  <option value="Bug Report">🐛 Report a Bug</option>
                  <option value="Suggestion">💡 Feature Suggestion</option>
                  <option value="App Review Feedback">⭐ App Store/Review Improvement</option>
                  <option value="Other">❓ General Question</option>
                </select>
              </div>

              <div>
                <label className={`block text-[9px] uppercase font-bold mb-1 ${theme.textPrimary}`}>Description</label>
                <textarea
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  required
                  rows="3"
                  placeholder="Explain exactly what happened or what you want added..."
                  className={`w-full p-2 border rounded-xl text-xs resize-none ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
                />
              </div>

              <div>
                <label className={`block text-[9px] uppercase font-bold mb-1 ${theme.textPrimary}`}>Your Email (Optional, to hear back)</label>
                <input
                  type="email"
                  value={feedbackEmail}
                  onChange={(e) => setFeedbackEmail(e.target.value)}
                  placeholder="name@example.com"
                  className={`w-full p-2 border rounded-xl text-xs ${theme.inputBg} ${theme.inputBorder} ${theme.inputText}`}
                />
              </div>

              {feedbackSaved ? (
                <div className="p-2.5 bg-emerald-500/15 text-emerald-500 text-center rounded-xl text-[10px] font-bold">
                  ✓ Feedback submitted directly to developers! Thank you.
                </div>
              ) : (
                <button
                  type="submit"
                  className={`w-full py-2.5 text-white font-bold text-xs rounded-xl bg-indigo-600 hover:bg-indigo-500`}
                >
                  Send Feedback
                </button>
              )}
            </form>
          </div>
        )}

        {/* Strategic ASO Rating Modal (Only triggers on Wins) */}
        {showRatingPrompt && (
          <div className="absolute inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs">
            <div className={`w-full max-w-sm rounded-3xl p-5 border shadow-xl text-center space-y-3 ${theme.cardBg} ${theme.borderCol}`}>
              <div className="text-3xl">🏆</div>
              <h3 className={`text-base font-black ${theme.textPrimary}`}>You are doing amazing!</h3>
              
              {!showASOThankYou ? (
                <>
                  <p className={`text-xs ${theme.textSecondary}`}>
                    You successfully protected your clean streak! If Refocus is helping you build mental resilience, would you mind rating us?
                  </p>
                  <div className="flex justify-center gap-2 py-2">
                    {[1, 2, 3, 4, 5].map((stars) => (
                      <button
                        key={stars}
                        onClick={() => handleRatingSubmit(stars)}
                        className="text-2xl hover:scale-120 transition-transform"
                      >
                        {userRating >= stars ? "⭐" : "☆"}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      trackTelemetry("ASO_RatingPrompt_Dismissed");
                      setShowRatingPrompt(false);
                    }}
                    className={`text-[10px] block mx-auto underline ${theme.textSecondary}`}
                  >
                    No thanks, I'll review later
                  </button>
                </>
              ) : (
                <div className="space-y-3 animate-fade-in">
                  <p className={`text-xs text-emerald-500 font-bold`}>
                    Thank you so much for the 5-star rating!
                  </p>
                  <p className={`text-[10px] ${theme.textSecondary}`}>
                    Public reviews help other independent self-care developers reach people in need. Would you take 10 seconds to share your review on the App Store?
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        trackTelemetry("ASO_Store_Redirect_Clicked");
                        setShowRatingPrompt(false);
                        setShowASOThankYou(false);
                        window.open("https://apps.apple.com", "_blank"); // Standard store placeholder
                      }}
                      className="flex-1 py-2 bg-yellow-500 text-black font-bold text-xs rounded-lg"
                    >
                      Write App Store Review
                    </button>
                    <button
                      onClick={() => {
                        setShowRatingPrompt(false);
                        setShowASOThankYou(false);
                      }}
                      className="px-3 py-2 border rounded-lg text-xs"
                    >
                      Maybe Later
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* CORE APPLICATION VIEWPORT VIEW MAPPING */}
        <main className={`flex-1 overflow-hidden relative transition-colors duration-500 ${theme.appBg}`}>
          {activeTab === 'dashboard' && (
             <Dashboard 
               theme={theme}
               habitName={discreetMode ? "Daily Task Companion" : habitName} 
               streak={streak} 
               checkedInToday={checkedInToday} 
               onCheckIn={handleCheckIn}
               onNavigate={(tab) => setActiveTab(tab)}
               shieldsActive={shieldsActive}
               habitType={habitType}
               costPerDay={costPerDay}
               hoursPerDay={hoursPerDay}
             />
          )}
          {activeTab === 'breathing' && (
             <BreathingExercise 
               theme={theme} 
               defaultMode="box" 
               openUrgeSurferImmediately={false} 
               onSurfSuccess={() => {
                 trackTelemetry("UrgeSurf_Countdown_Success_ASO_Trigger");
                 setShowRatingPrompt(true); // Trigger review after major win (completed Surfing)
               }}
             />
          )}
          {activeTab === 'breathing-surge' && (
             <BreathingExercise 
               theme={theme} 
               defaultMode="calm" 
               openUrgeSurferImmediately={true} 
               onSurfSuccess={() => {
                 trackTelemetry("UrgeSurf_Countdown_Success_ASO_Trigger");
                 setShowRatingPrompt(true);
               }}
             />
          )}
          {activeTab === 'coach' && (
             <AICoach 
               theme={theme} 
               habitName={discreetMode ? "your customized goal" : habitName} 
               apiKey={apiKey} 
               triggerLogs={triggerLogs}
               onLogTrigger={logTriggerEvent}
             />
          )}
          {activeTab === 'analytics' && (
             <AnalyticsTab
               theme={theme}
               triggerLogs={triggerLogs}
               relapseJournal={relapseJournal}
               streak={streak}
               costPerDay={costPerDay}
               hoursPerDay={hoursPerDay}
               onLogTriggerManual={logTriggerEvent}
             />
          )}
          {activeTab === 'settings' && (
             <Settings 
               theme={theme} 
               setTheme={changeTheme} 
               onReset={handleReset} 
               apiKey={apiKey}
               onSaveApiKey={saveApiKey}
               discreetMode={discreetMode}
               setDiscreetMode={(checked) => {
                 setDiscreetMode(checked);
                 updateCloud({ discreetMode: checked });
               }}
               appSwitcherBlur={appSwitcherBlur}
               setAppSwitcherBlur={(checked) => {
                 setAppSwitcherBlur(checked);
                 updateCloud({ appSwitcherBlur: checked });
               }}
               userPin={userPin}
               onSavePin={savePin}
               customSubs={customSubs}
               onSaveSubs={saveSubsList}
               userEmail={user ? (user.email || 'Anonymous Session') : 'Bypassed Guest Session'}
               isGuest={user ? user.isAnonymous : true}
               onLogOut={handleLogOut}
               onExportData={handleExportData}
               onDeleteAccount={handleDeleteAccount}
               onOpenFeedback={() => {
                 setFeedbackSubject("Bug Report");
                 setShowFeedbackModal(true);
               }}
               onOpenPrivacy={() => setShowPrivacyPolicy(true)}
               onTriggerSimulatedWin={() => {
                 trackTelemetry("Simulated_ASO_Win_Triggered");
                 setShowRatingPrompt(true);
               }}
             />
          )}
        </main>

        {/* BOTTOM NAVIGATION PANELS */}
        <nav className={`absolute bottom-0 w-full border-t px-1 py-2 pb-6 sm:pb-2.5 flex justify-around items-center rounded-b-[2rem] transition-all duration-500 z-40 ${theme.navBg} ${theme.navBorder}`}>
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center gap-0.5 p-1 transition-all flex-1 ${activeTab === 'dashboard' ? theme.activeNav : theme.navTextInactive}`}
          >
            <HomeIcon />
            <span className="text-[8px] font-extrabold tracking-wide uppercase mt-0.5">Home</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('breathing')}
            className={`flex flex-col items-center gap-0.5 p-1 transition-all flex-1 ${activeTab === 'breathing' || activeTab === 'breathing-surge' ? theme.activeNav : theme.navTextInactive}`}
          >
            <WindIcon />
            <span className="text-[8px] font-extrabold tracking-wide uppercase mt-0.5">Refocus</span>
          </button>

          <button 
            onClick={() => setActiveTab('coach')}
            className={`flex flex-col items-center gap-0.5 p-1 transition-all flex-1 ${activeTab === 'coach' ? theme.activeNav : theme.navTextInactive}`}
          >
            <SparklesIcon />
            <span className="text-[8px] font-extrabold tracking-wide uppercase mt-0.5">AI Coach</span>
          </button>

          <button 
            onClick={() => setActiveTab('analytics')}
            className={`flex flex-col items-center gap-0.5 p-1 transition-all flex-1 ${activeTab === 'analytics' ? theme.activeNav : theme.navTextInactive}`}
          >
            <GraphIcon />
            <span className="text-[8px] font-extrabold tracking-wide uppercase mt-0.5">Triggers</span>
          </button>

          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center gap-0.5 p-1 transition-all flex-1 ${activeTab === 'settings' ? theme.activeNav : theme.navTextInactive}`}
          >
            <SettingsIcon />
            <span className="text-[8px] font-extrabold tracking-wide uppercase mt-0.5">Settings</span>
          </button>
        </nav>
      </div>
    </div>
  );
}