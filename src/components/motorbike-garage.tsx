import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Key, Disc, Settings, Shield, Award } from "lucide-react";

// Types for smoke particles
interface SmokePuff {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
}

// Hotspot skill details
const HOTSPOTS = [
  {
    id: "engine",
    title: "V-TWIN ENGINE",
    category: "Backend & Logic",
    cx: 240,
    cy: 175,
    description: "The core power station. Drives logic and processes requests with efficiency.",
    skills: ["Node.js", "Python", "TypeScript", "Express / Hono", "RESTful APIs"],
    icon: Settings,
  },
  {
    id: "exhaust",
    title: "TUNED EXHAUST",
    category: "DevOps & Pipeline",
    cx: 140,
    cy: 220,
    description: "Channels waste efficiently, optimizing throughput, release cycles, and system monitoring.",
    skills: ["Docker & Containers", "Git & CI/CD Pipelines", "AWS / Cloudflare", "DevOps Workflows"],
    icon: Award,
  },
  {
    id: "chassis",
    title: "SLOPE TANK & FRAME",
    category: "Frontend UI",
    cx: 220,
    cy: 120,
    description: "The aesthetic structure holding everything together. Rigid, clean, and beautifully styled.",
    skills: ["React / JSX", "Tailwind CSS", "HTML5 & Semantic Structure", "Responsive Design"],
    icon: Shield,
  },
  {
    id: "suspension",
    title: "USD SUSPENSION & STEERING",
    category: "UX & Transitions",
    cx: 340,
    cy: 120,
    description: "Ensures a smooth, shock-absorbing ride. Dampens transitions and manages page flows gracefully.",
    skills: ["Framer Motion", "CSS Micro-animations", "User Interface Flow", "Figma Prototyping"],
    icon: Disc,
  },
  {
    id: "wheels",
    title: "HIGH-GRIP TIRES",
    category: "Data & Persistence",
    cx: 100,
    cy: 200,
    description: "Grounds the application in reality. Manages state, indexes, and reliable read/write grip.",
    skills: ["SQL / PostgreSQL", "MongoDB", "Data Modeling", "Cache Systems (Redis)"],
    icon: Disc,
  },
];

export function MotorbikeGarage() {
  const [engineOn, setEngineOn] = useState(false);
  const [rpm, setRpm] = useState(1000); // Idle RPM: 1000, Max: 10000
  const [muted, setMuted] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<typeof HOTSPOTS[0] | null>(HOTSPOTS[0]);
  const [smokePuffs, setSmokePuffs] = useState<SmokePuff[]>([]);
  const [gear, setGear] = useState(1);

  // Web Audio refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const lfoGainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  
  // Animation refs for loop
  const requestRef = useRef<number | null>(null);
  const lastSmokeTimeRef = useRef<number>(0);
  const smokeIdRef = useRef<number>(0);

  // --- AUDIO SYNTHESIS USING WEB AUDIO API ---
  const initAudio = () => {
    if (audioCtxRef.current) return;
    
    // Create AudioContext
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    // Filter - cut off harsh highs for a throatier engine rumble
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(140, ctx.currentTime);
    filter.Q.setValueAtTime(3, ctx.currentTime);
    filterRef.current = filter;

    // Cylinder 1 oscillator (Sawtooth for mechanical buzz)
    const osc1 = ctx.createOscillator();
    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(35, ctx.currentTime); // 35Hz base at idle

    // Cylinder 2 oscillator (Triangular/Sawtooth pitched slightly differently for V-twin chord)
    const osc2 = ctx.createOscillator();
    osc2.type = "sawtooth";
    osc2.frequency.setValueAtTime(35.5, ctx.currentTime); // Slightly detuned

    // Main Gain
    const mainGain = ctx.createGain();
    mainGain.gain.setValueAtTime(0.0, ctx.currentTime); // Start silent
    gainNodeRef.current = mainGain;

    // V-Twin unequal stroke simulator (LFO modulating gain to make the "potato-potato" rhythm)
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(7.5, ctx.currentTime); // Modulate at 7.5Hz (idle cylinder beats)

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(0.65, ctx.currentTime); // Depth of engine pulses
    lfoGainRef.current = lfoGain;

    // Connect LFO to gain node parameter
    lfo.connect(lfoGain);
    lfoGain.connect(mainGain.gain);

    // Connect audio path
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(mainGain);
    mainGain.connect(ctx.destination);

    // Start oscillators
    osc1.start();
    osc2.start();
    lfo.start();

    osc1Ref.current = osc1;
    osc2Ref.current = osc2;
    lfoRef.current = lfo;
  };

  // Start engine logic
  const handleIgnition = () => {
    if (!engineOn) {
      // Start Engine
      initAudio();
      setEngineOn(true);
      setRpm(1000);
      setGear(1);
      
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }

      // Vroom start sound sequence
      if (gainNodeRef.current && audioCtxRef.current && !muted) {
        const now = audioCtxRef.current.currentTime;
        gainNodeRef.current.gain.cancelScheduledValues(now);
        gainNodeRef.current.gain.setValueAtTime(0, now);
        
        // Key ignition crank sounds (whir whir)
        gainNodeRef.current.gain.linearRampToValueAtTime(0.08, now + 0.1);
        gainNodeRef.current.gain.linearRampToValueAtTime(0.01, now + 0.2);
        gainNodeRef.current.gain.linearRampToValueAtTime(0.08, now + 0.3);
        gainNodeRef.current.gain.linearRampToValueAtTime(0.01, now + 0.4);
        
        // VROOM! ignition catch
        gainNodeRef.current.gain.linearRampToValueAtTime(0.4, now + 0.6);
        if (osc1Ref.current && osc2Ref.current && lfoRef.current && filterRef.current) {
          osc1Ref.current.frequency.setValueAtTime(32, now);
          osc1Ref.current.frequency.exponentialRampToValueAtTime(95, now + 0.65);
          osc1Ref.current.frequency.exponentialRampToValueAtTime(38, now + 1.2);
          
          osc2Ref.current.frequency.setValueAtTime(32.3, now);
          osc2Ref.current.frequency.exponentialRampToValueAtTime(96, now + 0.65);
          osc2Ref.current.frequency.exponentialRampToValueAtTime(38.5, now + 1.2);
          
          lfoRef.current.frequency.setValueAtTime(6, now);
          lfoRef.current.frequency.linearRampToValueAtTime(15, now + 0.65);
          lfoRef.current.frequency.linearRampToValueAtTime(8, now + 1.2);

          filterRef.current.frequency.setValueAtTime(130, now);
          filterRef.current.frequency.exponentialRampToValueAtTime(280, now + 0.65);
          filterRef.current.frequency.exponentialRampToValueAtTime(150, now + 1.2);
        }
        // Settle to idle volume
        gainNodeRef.current.gain.linearRampToValueAtTime(0.18, now + 1.2);
      }
    } else {
      // Kill Engine
      setEngineOn(false);
      setRpm(0);
      if (gainNodeRef.current && audioCtxRef.current) {
        const now = audioCtxRef.current.currentTime;
        gainNodeRef.current.gain.cancelScheduledValues(now);
        gainNodeRef.current.gain.linearRampToValueAtTime(0.0, now + 0.3);
      }
    }
  };

  // Toggle Mute
  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);

    if (!audioCtxRef.current) {
      initAudio();
    }

    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }

    if (gainNodeRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      if (nextMuted || !engineOn) {
        gainNodeRef.current.gain.setValueAtTime(0, now);
      } else {
        // Unmuting: Fade in to idle volume
        gainNodeRef.current.gain.linearRampToValueAtTime(0.18, now + 0.2);
      }
    }
  };

  // Map RPM updates to synthesizer parameters (oscillator frequency and fire rate)
  useEffect(() => {
    if (!engineOn || !audioCtxRef.current || muted) return;

    const ctx = audioCtxRef.current;
    const now = ctx.currentTime;

    // RPM runs 1000 - 10000. Pitch frequency: 35Hz at idle, up to 130Hz at redline.
    const pitchRatio = (rpm - 1000) / 9000; // 0 to 1
    const baseFreq = 35 + pitchRatio * 90; // 35Hz to 125Hz
    const filterFreq = 140 + pitchRatio * 320; // 140Hz to 460Hz (opens filter for brighter buzz when revving)
    const lfoFreq = 7.5 + pitchRatio * 24.5; // Modulate gain speed (engine cycles): 7.5Hz to 32Hz
    const engineGain = 0.16 + pitchRatio * 0.16; // Louder when revved

    // Smoothly transition frequencies
    if (osc1Ref.current) osc1Ref.current.frequency.setTargetAtTime(baseFreq, now, 0.05);
    if (osc2Ref.current) osc2Ref.current.frequency.setTargetAtTime(baseFreq * 1.015, now, 0.05);
    if (lfoRef.current) lfoRef.current.frequency.setTargetAtTime(lfoFreq, now, 0.08);
    if (filterRef.current) filterRef.current.frequency.setTargetAtTime(filterFreq, now, 0.05);
    if (gainNodeRef.current) gainNodeRef.current.gain.setTargetAtTime(engineGain, now, 0.04);
  }, [rpm, engineOn, muted]);

  // Clean up audio nodes on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  // --- AUTOMATIC ENGINE DECAY (THROTTLE RETURN) & GEAR CALC & EXHAUST PUFFS ---
  useEffect(() => {
    const interval = setInterval(() => {
      // Throttle returns to idle naturally if user isn't overriding
      if (engineOn && rpm > 1000) {
        setRpm((prev) => Math.max(1000, prev - 380));
      }
    }, 30);

    return () => clearInterval(interval);
  }, [engineOn, rpm]);

  // Shift virtual gear based on RPM speed
  useEffect(() => {
    if (!engineOn) return;
    if (rpm > 6500 && gear < 6) {
      // Auto upshift at high revs for visual effect
      const timer = setTimeout(() => setGear((g) => Math.min(6, g + 1)), 600);
      return () => clearTimeout(timer);
    } else if (rpm < 2200 && gear > 1) {
      // Auto downshift
      const timer = setTimeout(() => setGear((g) => Math.max(1, g - 1)), 600);
      return () => clearTimeout(timer);
    }
  }, [rpm, gear, engineOn]);

  // --- EXHAUST SMOKE GRAPHICS PARTICLE SYSTEM ---
  const emitSmokePuff = () => {
    // Pipe outlet coordinate is approx (105, 206) in SVG space (back wheel area/pipe end)
    const pipeX = 85;
    const pipeY = 205;
    
    smokeIdRef.current += 1;
    const isRevving = rpm > 3000;
    const intensity = (rpm - 1000) / 9000;

    const newPuff: SmokePuff = {
      id: smokeIdRef.current,
      x: pipeX,
      y: pipeY,
      size: 4 + Math.random() * 4 + intensity * 6,
      opacity: 0.25 + intensity * 0.25,
      vx: -1.2 - Math.random() * 1.5 - intensity * 2.5, // Shoot out backwards
      vy: -0.2 - (Math.random() - 0.5) * 0.8 - intensity * 1.0, // Slight vertical drift
    };

    setSmokePuffs((prev) => [...prev.slice(-30), newPuff]); // Cap at 30 particles
  };

  const updateParticles = (time: number) => {
    // Generate exhaust puffs based on RPM rate
    if (engineOn) {
      const timeSinceLastPuff = time - lastSmokeTimeRef.current;
      const puffInterval = Math.max(50, 280 - (rpm / 10000) * 230); // emit faster at high RPMs
      if (timeSinceLastPuff > puffInterval) {
        emitSmokePuff();
        lastSmokeTimeRef.current = time;
      }
    }

    setSmokePuffs((prev) =>
      prev
        .map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy - 0.04, // Float upwards slowly (acceleration)
          vx: p.vx * 0.96, // Decelerate horizontal velocity
          size: p.size + 0.28, // Grow larger as it dissipates
          opacity: p.opacity - 0.015, // Fade out
        }))
        .filter((p) => p.opacity > 0)
    );

    requestRef.current = requestAnimationFrame(updateParticles);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateParticles);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [engineOn, rpm]);

  // Calculate speed based on gear and RPM
  const calculateSpeed = () => {
    if (!engineOn) return 0;
    const baseSpeed = (rpm / 1000) * 1.8;
    const gearMultiplier = gear * 2.3;
    return Math.round(baseSpeed * gearMultiplier);
  };

  // Big engine rev blip
  const blipThrottle = () => {
    if (!engineOn) {
      handleIgnition(); // Start engine if off
    }
    // Boost RPM immediately
    setRpm((prev) => Math.min(10000, prev + 3400 + Math.random() * 1000));
  };

  const handleThrottleSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!engineOn) {
      setEngineOn(true);
      initAudio();
      if (audioCtxRef.current) audioCtxRef.current.resume();
    }
    setRpm(Number(e.target.value));
  };

  // Screen shake variables based on RPM
  const getShakeStyle = () => {
    if (!engineOn || rpm <= 1000) return {};
    const intensity = (rpm - 1000) / 9000;
    const speed = 0.08 - intensity * 0.055; // 0.08s down to 0.025s oscillation
    const amp = 0.2 + intensity * 2.3; // 0.2px to 2.5px shake displacement
    return {
      "--rumble-speed": `${speed}s`,
      "--rumble-x": `${-amp}px`,
      "--rumble-y": `${amp}px`,
      "--rumble-r": `${-amp * 0.06}deg`,
      "--rumble-x-alt": `${amp}px`,
      "--rumble-y-alt": `${-amp}px`,
      "--rumble-r-alt": `${amp * 0.06}deg`,
    } as React.CSSProperties;
  };

  // Wheels rotation duration calculation
  const wheelSpinClass = () => {
    if (!engineOn) return "";
    const intensity = rpm / 10000;
    if (intensity < 0.15) return "animate-[spin_4s_linear_infinite]";
    if (intensity < 0.4) return "animate-[spin_1.5s_linear_infinite]";
    if (intensity < 0.7) return "animate-[spin_0.5s_linear_infinite]";
    return "animate-[spin_0.15s_linear_infinite]";
  };

  // Piston movement stroke
  const getPistonOffset = () => {
    if (!engineOn) return 0;
    // Calculate oscillating stroke based on simple sine wave driven by timestamp
    const cycleSpeed = rpm / 60; // cycles per second
    const time = Date.now() / 1000;
    return Math.sin(time * cycleSpeed * Math.PI * 2) * 8; // 8px stroke length
  };

  const pistonVal = getPistonOffset();

  return (
    <div 
      className={`paper-card p-6 md:p-8 rounded-sm overflow-hidden border border-blueprint/30 ${
        engineOn && rpm > 1000 ? "motor-rumble" : ""
      }`}
      style={getShakeStyle()}
    >
      <div className="flex items-center justify-between border-b border-blueprint/25 pb-4 mb-6">
        <div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.4em] text-blueprint/70">
            ENGINEERING BAY & SCHEMATICS
          </div>
          <h3 className="font-serif text-2xl md:text-3xl text-ink mt-1">
            Interactive Blueprint <em className="text-blueprint">Motorcycle</em>
          </h3>
        </div>
        
        {/* Audio / Control toolbar */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleMute}
            className={`p-2 border rounded-sm transition-colors cursor-pointer ${
              muted 
                ? "border-blueprint/40 text-blueprint/50 hover:bg-blueprint/10" 
                : "border-blueprint text-ink bg-blueprint/15 hover:bg-blueprint/20"
            }`}
            title={muted ? "Unmute Engine Sound" : "Mute Sound"}
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          
          <button
            onClick={handleIgnition}
            className={`px-4 py-1.5 border rounded-sm font-mono-tech text-[10px] uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              engineOn 
                ? "border-destructive text-destructive bg-destructive/5 hover:bg-destructive/10" 
                : "border-blueprint text-ink hover:bg-blueprint hover:text-background"
            }`}
          >
            <Key size={11} className={engineOn ? "animate-spin" : ""} />
            {engineOn ? "KILL ENGINE" : "IGNITION KEY"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Animated SVG blueprint drawing */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative w-full max-w-[550px] aspect-[500/280] bg-background/40 rounded-sm border border-blueprint/15 blueprint-grid-fine p-2 overflow-visible select-none">
            
            {/* Corner Blueprint Ticks */}
            <div className="absolute top-1 left-1 font-mono-tech text-[8px] text-blueprint/40">REF: MMXXVI-MOTO-S1</div>
            <div className="absolute bottom-1 right-2 font-mono-tech text-[8px] text-blueprint/40">DRAFT: SUBIKSHAN D.</div>
            
            {/* SVG MECHANICAL MOTORCYCLE */}
            <svg viewBox="0 0 500 280" className="w-full h-full text-blueprint overflow-visible">
              
              {/* Exhaust Smoke Puffs Rendered inside SVG */}
              <g className="smoke-puffs pointer-events-none">
                {smokePuffs.map((p) => (
                  <circle
                    key={p.id}
                    cx={p.x}
                    cy={p.y}
                    r={p.size}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    strokeDasharray="2 1"
                    opacity={p.opacity}
                  />
                ))}
              </g>

              {/* Floor/Ground guideline */}
              <line x1="20" y1="250" x2="480" y2="250" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
              
              {/* DRIVE CHAIN - moves when engine is on */}
              <path
                d="M 100 200 Q 160 196, 230 196 L 230 204 Q 160 204, 100 200 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="6 4"
                style={{
                  strokeDashoffset: engineOn ? (rpm / 1000) * -25 : 0,
                  transition: "stroke-dashoffset 0.05s linear",
                }}
              />

              {/* EXHAUST PIPE */}
              <g id="exhaust-pipe">
                {/* Headers coming from cylinders */}
                <path d="M 225 180 Q 215 225, 230 230 L 250 230" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <path d="M 255 180 Q 255 220, 240 228" fill="none" stroke="currentColor" strokeWidth="2.5" />
                {/* Main pipe silencer muffler */}
                <path d="M 230 230 Q 180 230, 120 222 L 85 205 L 80 208 L 120 226 Q 180 234, 230 232 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
                {/* Bracket hanger */}
                <line x1="160" y1="230" x2="160" y2="185" stroke="currentColor" strokeWidth="1" />
              </g>

              {/* REAR SHOCK / SWINGARM */}
              <path d="M 100 200 L 190 195 L 210 165 Z" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="120" y1="198" x2="185" y2="155" stroke="currentColor" strokeWidth="4" />
              <line x1="120" y1="198" x2="185" y2="155" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

              {/* MAIN CHASSIS FRAME */}
              <path d="M 100 200 L 195 195 L 230 160 L 330 110 L 230 115 L 180 145 L 120 145 Z" fill="none" stroke="currentColor" strokeWidth="3" />
              <path d="M 195 195 L 225 125 M 230 160 L 330 110" stroke="currentColor" strokeWidth="2" />

              {/* FUEL TANK */}
              <path
                d="M 190 140 C 190 110, 290 90, 320 110 C 322 118, 300 140, 280 142 C 250 143, 205 143, 190 140 Z"
                fill={activeHotspot?.id === "chassis" ? "currentColor" : "none"}
                fillOpacity="0.08"
                stroke="currentColor"
                strokeWidth="1.8"
                className="transition-colors duration-300"
              />
              <circle cx="295" cy="103" r="2.5" fill="currentColor" /> {/* Tank cap */}

              {/* SEAT */}
              <path d="M 140 145 C 150 140, 180 140, 195 142 L 188 148 C 170 148, 145 148, 140 145 Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />

              {/* V-TWIN ENGINE CYLINDERS */}
              <g id="v-twin-engine">
                <rect x="210" y="165" width="55" height="28" rx="2" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="2" />
                
                {/* Cylinder 1 (Left tilt 20deg) */}
                <g transform="translate(225, 168) rotate(-15)">
                  <rect x="-8" y="-45" width="16" height="42" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  {/* Cooling Fins */}
                  <line x1="-12" y1="-38" x2="12" y2="-38" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="-12" y1="-32" x2="12" y2="-32" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="-12" y1="-26" x2="12" y2="-26" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="-12" y1="-20" x2="12" y2="-20" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="-12" y1="-14" x2="12" y2="-14" stroke="currentColor" strokeWidth="1.5" />
                  {/* Spark plug */}
                  <path d="M -2 -48 L -2 -45 M 2 -48 L 2 -45" stroke="currentColor" strokeWidth="1" />
                  
                  {/* Moving Piston pistonVal */}
                  <motion.g style={{ y: -15 + pistonVal }}>
                    <rect x="-6" y="-8" width="12" height="6" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1" />
                    <line x1="0" y1="-2" x2="0" y2="18" stroke="currentColor" strokeWidth="2" />
                  </motion.g>
                </g>

                {/* Cylinder 2 (Right tilt 20deg) */}
                <g transform="translate(250, 168) rotate(15)">
                  <rect x="-8" y="-45" width="16" height="42" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  {/* Cooling Fins */}
                  <line x1="-12" y1="-38" x2="12" y2="-38" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="-12" y1="-32" x2="12" y2="-32" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="-12" y1="-26" x2="12" y2="-26" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="-12" y1="-20" x2="12" y2="-20" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="-12" y1="-14" x2="12" y2="-14" stroke="currentColor" strokeWidth="1.5" />
                  {/* Spark plug */}
                  <path d="M -2 -48 L -2 -45 M 2 -48 L 2 -45" stroke="currentColor" strokeWidth="1" />
                  
                  {/* Moving Piston 2 (anti-phase) */}
                  <motion.g style={{ y: -15 - pistonVal }}>
                    <rect x="-6" y="-8" width="12" height="6" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1" />
                    <line x1="0" y1="-2" x2="0" y2="18" stroke="currentColor" strokeWidth="2" />
                  </motion.g>
                </g>
                
                {/* Engine Crank center wheel */}
                <circle cx="237" cy="180" r="9" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="237" cy="180" r="2" fill="currentColor" />
              </g>

              {/* REAR WHEEL ASSEMBLY */}
              <g id="rear-wheel" className={wheelSpinClass()} style={{ transformOrigin: "100px 200px" }}>
                {/* Rim and tire */}
                <circle cx="100" cy="200" r="50" fill="none" stroke="currentColor" strokeWidth="4.5" />
                <circle cx="100" cy="200" r="44" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="100" cy="200" r="16" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="100" cy="200" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                {/* Spokes */}
                {Array.from({ length: 16 }).map((_, i) => {
                  const angle = (i * 360) / 16;
                  const rad = (angle * Math.PI) / 180;
                  const x2 = 100 + 44 * Math.cos(rad);
                  const y2 = 200 + 44 * Math.sin(rad);
                  return (
                    <line
                      key={i}
                      x1="100"
                      y1="200"
                      x2={x2}
                      y2={y2}
                      stroke="currentColor"
                      strokeWidth="0.5"
                      opacity="0.6"
                    />
                  );
                })}
                {/* Sprocket teeth details */}
                <circle cx="100" cy="200" r="12" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1" />
              </g>

              {/* FRONT FORK & HANDLEBARS */}
              <g id="front-fork">
                <line x1="330" y1="110" x2="400" y2="200" stroke="currentColor" strokeWidth="2.8" />
                {/* Triple tree clamps */}
                <rect x="323" y="103" width="14" height="6" fill="currentColor" stroke="currentColor" strokeWidth="1" />
                <rect x="330" y="117" width="14" height="6" fill="currentColor" stroke="currentColor" strokeWidth="1" />
                {/* Suspension spring outer outline (USD shock sleeves) */}
                <path d="M 345 130 L 375 168 M 348 128 L 378 166" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
                
                {/* Handlebar stem & grips */}
                <path d="M 330 110 L 322 92 L 305 92" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="302" y="90" width="10" height="4" fill="currentColor" rx="1" /> {/* Grip */}
                <path d="M 326 102 L 320 98" stroke="currentColor" strokeWidth="1.5" /> {/* Brake lever */}
              </g>

              {/* FRONT WHEEL ASSEMBLY */}
              <g id="front-wheel" className={wheelSpinClass()} style={{ transformOrigin: "400px 200px" }}>
                {/* Rim and tire */}
                <circle cx="400" cy="200" r="50" fill="none" stroke="currentColor" strokeWidth="4.5" />
                <circle cx="400" cy="200" r="44" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="400" cy="200" r="14" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="400" cy="200" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                {/* Spokes */}
                {Array.from({ length: 16 }).map((_, i) => {
                  const angle = (i * 360) / 16;
                  const rad = (angle * Math.PI) / 180;
                  const x2 = 400 + 44 * Math.cos(rad);
                  const y2 = 200 + 44 * Math.sin(rad);
                  return (
                    <line
                      key={i}
                      x1="400"
                      y1="200"
                      x2={x2}
                      y2={y2}
                      stroke="currentColor"
                      strokeWidth="0.5"
                      opacity="0.6"
                    />
                  );
                })}
                {/* Dual Disc Brake schematic */}
                <circle cx="400" cy="200" r="22" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="400" cy="200" r="25" fill="none" stroke="currentColor" strokeWidth="0.8" />
              </g>

              {/* INTERACTIVE DRAFTING HOTSPOTS */}
              {HOTSPOTS.map((spot) => {
                const isActive = activeHotspot?.id === spot.id;
                return (
                  <g 
                    key={spot.id} 
                    className="cursor-pointer group/hotspot pointer-events-auto"
                    onClick={() => setActiveHotspot(spot)}
                  >
                    {/* Ring aura */}
                    <circle
                      cx={spot.cx}
                      cy={spot.cy}
                      r={isActive ? 16 : 10}
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="1"
                      className="transition-all duration-300 group-hover/hotspot:r-16"
                      opacity={isActive ? 0.9 : 0.3}
                      strokeDasharray={isActive ? "none" : "3 3"}
                    />
                    {/* Solid pulsing core */}
                    <circle
                      cx={spot.cx}
                      cy={spot.cy}
                      r={4}
                      fill="var(--color-accent)"
                      className="transition-transform duration-300 group-hover/hotspot:scale-125"
                    />
                    {/* Technical text reference label */}
                    <text
                      x={spot.cx}
                      y={spot.cy - 16}
                      textAnchor="middle"
                      className="font-mono-tech text-[8px] uppercase tracking-wider fill-ink opacity-0 group-hover/hotspot:opacity-100 transition-opacity duration-300 pointer-events-none"
                    >
                      {spot.title.split(" ")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="mt-2 text-center text-xs font-mono-tech text-blueprint/50">
            [✦ CLICK THE RED HOTSPOTS ON THE MOTORCYCLE TO ANATOMIZE DEVELOPMENT SKILLS]
          </div>
        </div>

        {/* Right Side: Interactive Controls Dashboard */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* DIALS BOARD: Tachometer & Speedometer */}
          <div className="grid grid-cols-2 gap-4">
            {/* TACHOMETER (RPM GAUGE) */}
            <div className="paper-card rounded-sm p-4 blueprint-grid-fine flex flex-col items-center border border-blueprint/20">
              <span className="font-mono-tech text-[9px] uppercase tracking-widest text-blueprint/70 mb-2">
                TACHOMETER
              </span>
              <div className="relative h-28 w-28 flex items-center justify-center border border-blueprint/30 rounded-full">
                
                {/* Dial ticks */}
                {Array.from({ length: 11 }).map((_, i) => {
                  const angle = -120 + i * 24; // Sweep from -120 to 120deg
                  return (
                    <div
                      key={i}
                      className={`absolute bottom-1/2 left-1/2 w-0.5 h-12 origin-bottom -translate-x-1/2`}
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      <div className={`w-full h-1.5 ${i >= 8 ? "bg-accent" : "bg-blueprint/60"}`} />
                      {i % 2 === 0 && (
                        <span 
                          className="absolute -top-3.5 left-1/2 -translate-x-1/2 font-mono-tech text-[7px] font-semibold text-ink"
                          style={{ transform: `rotate(${-angle}deg)` }}
                        >
                          {i}
                        </span>
                      )}
                    </div>
                  );
                })}
                
                {/* Redline Zone Marker */}
                <div className="absolute inset-2 border-r-2 border-t-2 border-accent/40 rounded-full rotate-[70deg] pointer-events-none" />

                {/* Sweeping Needle */}
                <div 
                  className="absolute bottom-1/2 left-1/2 w-0.5 h-11 bg-accent origin-bottom -translate-x-1/2 transition-transform duration-75 ease-out"
                  style={{ transform: `rotate(${-120 + ((rpm - 1000) / 9000) * 240}deg)` }}
                />
                <div className="absolute h-3 w-3 bg-ink rounded-full border border-paper z-10" />

                {/* Digital Readout */}
                <div className="absolute bottom-4 font-mono-tech text-[9px] tracking-wider text-ink font-semibold">
                  {engineOn ? rpm : 0} RPM
                </div>
              </div>
            </div>

            {/* SPEEDOMETER */}
            <div className="paper-card rounded-sm p-4 blueprint-grid-fine flex flex-col items-center border border-blueprint/20">
              <span className="font-mono-tech text-[9px] uppercase tracking-widest text-blueprint/70 mb-2">
                SPEEDOMETER
              </span>
              <div className="relative h-28 w-28 flex items-center justify-center border border-blueprint/30 rounded-full">
                
                {/* Dial ticks */}
                {Array.from({ length: 9 }).map((_, i) => {
                  const angle = -120 + i * 30; // Sweep from -120 to 120deg
                  return (
                    <div
                      key={i}
                      className="absolute bottom-1/2 left-1/2 w-0.5 h-12 origin-bottom -translate-x-1/2"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      <div className="w-full h-1.5 bg-blueprint/60" />
                      <span 
                        className="absolute -top-3.5 left-1/2 -translate-x-1/2 font-mono-tech text-[7px] font-semibold text-ink"
                        style={{ transform: `rotate(${-angle}deg)` }}
                      >
                        {i * 20}
                      </span>
                    </div>
                  );
                })}

                {/* Speed Sweeping Needle */}
                <div 
                  className="absolute bottom-1/2 left-1/2 w-0.5 h-11 bg-ink origin-bottom -translate-x-1/2 transition-transform duration-300 ease-out"
                  style={{ transform: `rotate(${-120 + (calculateSpeed() / 140) * 240}deg)` }}
                />
                <div className="absolute h-3 w-3 bg-ink rounded-full border border-paper z-10" />

                {/* Digital Speed & Gear readout */}
                <div className="absolute bottom-4 flex flex-col items-center leading-none">
                  <span className="font-mono-tech text-[10px] tracking-widest text-ink font-bold">
                    {calculateSpeed()} <span className="text-[7px]">MPH</span>
                  </span>
                  <span className="font-mono-tech text-[7px] text-blueprint/60 uppercase tracking-widest mt-0.5">
                    GEAR: {engineOn ? gear : "N"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ENGINE THROTTLE CONTROL INTERACTOR */}
          <div className="paper-card rounded-sm p-5 border border-blueprint/25">
            <div className="flex items-center justify-between mb-3">
              <label 
                htmlFor="throttle-grip"
                className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-ink font-semibold"
              >
                TWIST THROTTLE (RPM CONTROL)
              </label>
              <span className="font-mono-tech text-[9px] text-accent font-bold">
                {engineOn ? (rpm > 8000 ? "REDLINE!" : rpm > 4000 ? "ACCELERATING" : "IDLE RUMBLE") : "OFF"}
              </span>
            </div>
            
            <div className="flex gap-4 items-center">
              <input
                id="throttle-grip"
                type="range"
                min="1000"
                max="10000"
                value={engineOn ? rpm : 1000}
                onChange={handleThrottleSlider}
                className="flex-1 accent-accent h-1 bg-blueprint/20 rounded-lg cursor-pointer"
              />
              
              {/* Blip engine trigger */}
              <button
                onClick={blipThrottle}
                className="px-4 py-2 border border-ink bg-ink text-background font-mono-tech text-[9px] uppercase tracking-widest hover:bg-ink/90 active:scale-95 transition-all duration-75 cursor-pointer shrink-0"
              >
                BLIP THROTTLE ⚡
              </button>
            </div>
          </div>

          {/* DYNAMIC SKILL ANATOMY CARD (HOTSPOT READER) */}
          <div className="relative min-h-[170px]">
            <AnimatePresence mode="wait">
              {activeHotspot ? (
                <motion.div
                  key={activeHotspot.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="paper-card rounded-sm p-5 border border-accent/40 bg-accent/5"
                >
                  <div className="flex items-center justify-between border-b border-blueprint/20 pb-2 mb-3">
                    <div className="flex items-center gap-2">
                      <activeHotspot.icon className="h-4 w-4 text-accent" />
                      <span className="font-display text-xl tracking-[0.1em] text-ink">
                        {activeHotspot.title}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[8px] uppercase tracking-[0.25em] text-accent font-semibold border border-accent/30 px-1.5 py-0.5 rounded-sm">
                      {activeHotspot.category}
                    </span>
                  </div>

                  <p className="font-body text-base italic text-ink/80 leading-relaxed mb-4">
                    “{activeHotspot.description}”
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {activeHotspot.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono-tech text-[9px] uppercase tracking-[0.15em] text-ink bg-background border border-blueprint/20 px-2 py-1 rounded-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="paper-card rounded-sm p-6 border border-blueprint/20 flex items-center justify-center italic text-blueprint/60 text-sm h-full">
                  Click a mechanical component hotspot to view skills.
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
