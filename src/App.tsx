import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function App() {
  const { scrollY } = useScroll();
  
  // === Mouse Tracking for 3D Hero ===
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20, mass: 0.5 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set(clientX / innerWidth - 0.5);
    mouseY.set(clientY / innerHeight - 0.5);
  };

  // Hero Parallax
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const heroY = useTransform(scrollY, [0, 800], [0, 200]);
  const waterfallScale = useTransform(scrollY, [0, 600], [1, 0.8]);
  const waterfallY = useTransform(scrollY, [0, 800], [0, 300]);
  const waterfallOpacity = useTransform(scrollY, [0, 600], [1, 0.3]);

  return (
    <div className="bg-[#3A4032] text-[#e8e6e1] selection:bg-[#788265]/40 font-sans relative" onMouseMove={handleMouseMove}>
      <FloatingEmblem />

      {/* ================= 1. HERO SECTION ================= */}
      <div className="relative h-screen overflow-hidden flex items-center sticky top-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-[#788265]/10 rounded-full blur-[120px] opacity-60 pointer-events-none" />
        <div className="max-w-[1600px] mx-auto w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-12 lg:gap-20 relative z-10 h-full items-center">
          <motion.div style={{ opacity: heroOpacity, y: heroY }} className="flex flex-col justify-center max-w-2xl relative z-20">
            <motion.div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#e8e6e1]/30 text-[#e8e6e1] text-xs uppercase tracking-widest font-medium mb-8 w-fit">
              <span>Culinary Discovery</span>
            </motion.div>
            <div className="mb-6 flex flex-col gap-2">
              <RevealText text="Cook With Purpose" className="text-6xl lg:text-[5.5rem] font-heading font-medium tracking-tight text-[#e8e6e1]" delay={0.1} />
            </div>
            <motion.p className="text-xl text-[#b5bba8] mb-12 max-w-md leading-relaxed font-light">
              Transform the ingredients you already have into extraordinary, elegant meals without leaving your home.
            </motion.p>
            <motion.div className="w-fit flex gap-4">
              <MagneticButton>
                <span className="relative z-10 flex items-center gap-3 uppercase tracking-wider text-sm font-semibold">
                  Begin Journey <ArrowRight className="w-4 h-4" />
                </span>
              </MagneticButton>
            </motion.div>
          </motion.div>

          <div className="relative h-[80vh] hidden lg:block perspective-[1000px] z-10">
            <motion.div style={{ rotateX, rotateY, scale: waterfallScale, y: waterfallY, opacity: waterfallOpacity, transformStyle: "preserve-3d" }} className="w-full h-full relative">
              <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-[#3A4032] via-transparent to-[#3A4032]" />
              <div className="grid grid-cols-2 gap-4 h-full overflow-hidden absolute inset-0 -top-[50%] -bottom-[50%] transform-gpu">
                <WaterfallColumn items={col1Items} speed={35} direction="up" />
                <WaterfallColumn items={col2Items} speed={45} direction="down" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ================= 2. KINETIC SURPRISE ZONE ================= */}
      <div className="relative z-10 bg-[#161912]">
        <InteractiveSurpriseZone />
      </div>

      {/* ================= 3. THE CINEMATIC ARCH REVEAL (NEW REPLACEMENT) ================= */}
      <CinematicArchReveal />

      {/* ================= 4. THE MACRO ZOOM TRANSITION ================= */}
      <MacroZoomTransition />

      {/* ================= 5. MAGNETIC WAVE FOOTER ================= */}
      <MagneticWaveFooter />

    </div>
  );
}

/* --- 3. THE CINEMATIC ARCH REVEAL (Replaces the Split Door) --- */
function CinematicArchReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({ 
    target: containerRef, 
    offset: ["start start", "end end"] 
  });

  // Animate from full screen (100%) to an elegant editorial portrait card (30%)
  const wrapperWidth = useTransform(scrollYProgress, [0, 0.4], ["100%", "30%"]);
  const wrapperHeight = useTransform(scrollYProgress, [0, 0.4], ["100%", "70%"]);
  
  // Animate border radius to create the "Arch" look
  const wrapperRadius = useTransform(scrollYProgress, [0, 0.4], ["0px 0px 0px 0px", "400px 400px 16px 16px"]);
  
  // Parallax zoom effect inside the shrinking window
  const imgScale = useTransform(scrollYProgress, [0, 0.4], [1, 1.2]);
  
  // Background lightens drastically to reveal the editorial layout
  const bg = useTransform(scrollYProgress, [0.1, 0.4], ["#161912", "#f9f8f4"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.2], [0.3, 0]);

  // Massive Typography fades in behind the shrinking image
  const textOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
  const textScale = useTransform(scrollYProgress, [0.2, 0.5], [0.95, 1]);
  const textY = useTransform(scrollYProgress, [0.2, 0.5], [50, 0]);

  const archImage = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop";

  return (
    <div className="relative">
      
      {/* Scrollable track for the sticky animation */}
      <div ref={containerRef} className="h-[250vh] relative z-20">
        <motion.div 
          style={{ backgroundColor: bg }} 
          className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
        >
          
          {/* Huge Editorial Typography (Hidden at start, revealed as image shrinks) */}
          <motion.div 
            style={{ opacity: textOpacity, scale: textScale, y: textY }}
            className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
          >
            <h3 className="text-[12vw] font-heading leading-[0.8] text-[#2c3026] text-center tracking-tighter whitespace-nowrap">
              THE <span className="italic text-[#788265]">ESSENCE</span>
            </h3>
            <p className="mt-8 text-[#5a6054] tracking-widest uppercase text-sm font-medium">Of Pure Ingredients</p>
          </motion.div>

          {/* The Morphing Image Mask (Full Screen -> Arch Window) */}
          <motion.div 
            style={{ 
              width: wrapperWidth, 
              height: wrapperHeight, 
              borderRadius: wrapperRadius,
              minWidth: "min(85vw, 400px)" // Ensures it doesn't get too thin on mobile
            }}
            className="relative z-20 shadow-2xl overflow-hidden"
          >
            <motion.img 
              style={{ scale: imgScale }} 
              src={archImage} 
              className="absolute inset-0 w-full h-full object-cover origin-center" 
            />
            <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-black pointer-events-none" />
          </motion.div>

        </motion.div>
      </div>

      {/* Editorial Content Below (Natively scrolls into view after sticky unpins) */}
      <div className="relative z-10 bg-[#f9f8f4] text-[#2c3026] pt-12 pb-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <span className="text-[#a3af8c] tracking-widest text-sm uppercase mb-4 block font-semibold">01 // Philosophy</span>
              <h3 className="text-5xl lg:text-7xl font-heading leading-[1.1] mb-6">Return to <br/><span className="italic text-[#788265]">Nature.</span></h3>
              <p className="text-lg text-[#5a6054] font-light leading-relaxed mb-8">
                The most profound culinary experiences are often the most fundamental. We strip away the unnecessary, focusing purely on the dialogue between earth, fire, and palate.
              </p>
              <div className="h-[1px] w-full bg-[#2c3026]/10 mb-8" />
              <p className="text-sm text-[#5a6054] uppercase tracking-widest font-medium">Established MMXXVI</p>
            </div>
          </div>
          <div className="lg:w-2/3 flex flex-col gap-32 pt-20">
            <ParallaxBlock 
              image="https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2070&auto=format&fit=crop"
              title="Sourcing"
              text="Our process begins before dawn. We hand-select ingredients from local artisans whose dedication to the soil matches our dedication to the plate."
              blockSpeed={30}
            />
            <ParallaxBlock 
              image="https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1974&auto=format&fit=crop"
              title="Technique"
              text="Precision meets intuition. Every cut, every degree of heat is calculated to elevate the natural essence of the ingredient without overpowering it."
              blockSpeed={60}
            />
          </div>
        </div>
      </div>
    </div>
  );
}


/* --- 4. THE MACRO ZOOM TRANSITION --- */
function MacroZoomTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const clipPath = useTransform(scrollYProgress, [0, 0.4], ["circle(5% at 50% 50%)", "circle(100% at 50% 50%)"]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [1.5, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0.5, 0.8], [0, 0.7]);
  const textOpacity = useTransform(scrollYProgress, [0.6, 0.9], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.6, 1], [100, 0]);

  const zoomImage = "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2070&auto=format&fit=crop";

  return (
    <div ref={containerRef} className="relative h-[300vh] bg-[#f9f8f4]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0a0a0a]">
        <motion.div style={{ clipPath }} className="absolute inset-0 w-full h-full flex items-center justify-center bg-[#f9f8f4]">
          <motion.img style={{ scale }} src={zoomImage} className="w-full h-full object-cover" />
        </motion.div>
        <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-black pointer-events-none" />
        <motion.div style={{ opacity: textOpacity, y: textY }} className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
          <span className="text-[#c6d1b1] tracking-[0.5em] text-sm uppercase mb-6 font-semibold">The Conclusion</span>
          <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-heading text-white leading-none tracking-tight">
            SAVOR <span className="italic text-[#a3af8c]">EVERY</span><br/>MOMENT.
          </h2>
        </motion.div>
      </div>
    </div>
  );
}

/* --- 5. MAGNETIC WAVE FOOTER --- */
function MagneticWaveFooter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(Infinity);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
  };

  const handleMouseLeave = () => mouseX.set(Infinity);

  const word = "EXPERIENCE";
  const letters = word.split("");

  return (
    <footer ref={containerRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="relative bg-[#0a0a0a] text-white overflow-hidden py-32 flex flex-col items-center justify-center border-t border-white/5 cursor-crosshair">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-[#3A4032]/20 via-transparent to-transparent opacity-50" />
      <div className="text-center z-10 mb-16">
        <span className="text-[#a3af8c] tracking-widest text-sm uppercase font-semibold">Reserve Your Table</span>
      </div>
      <div className="flex justify-center z-10 w-full max-w-[1400px] px-6">
        {letters.map((letter, i) => (
          <WaveLetter key={i} letter={letter} mouseX={mouseX} letterPos={(i + 0.5) / letters.length} />
        ))}
      </div>
      <div className="mt-24 z-10 flex flex-col md:flex-row gap-8 items-center justify-between w-full max-w-[1400px] px-12 text-[#5a6054] text-sm uppercase tracking-widest">
        <span>© 2026 Ingredo</span>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function WaveLetter({ letter, mouseX, letterPos }: { letter: string, mouseX: any, letterPos: number }) {
  const distance = useTransform(mouseX, (val: number) => {
    if (val === Infinity) return 1;
    return Math.abs(val - letterPos);
  });
  const yTarget = useTransform(distance, [0, 0.15], [-60, 0]);
  const colorTarget = useTransform(distance, [0, 0.1], ["#c6d1b1", "#ffffff"]);
  const y = useSpring(yTarget, { stiffness: 150, damping: 12, mass: 0.5 });
  const color = useSpring(colorTarget as any, { stiffness: 100, damping: 20 });

  return (
    <motion.span style={{ y, color }} className="text-[12vw] font-heading font-medium leading-none tracking-tighter origin-bottom inline-block transition-colors duration-300">
      {letter}
    </motion.span>
  );
}

/* --- THE KINETIC IMAGE HOVER TRAIL --- */
function InteractiveSurpriseZone() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const imgIndex = useRef(0);
  const [trail, setTrail] = useState<{ id: number; x: number; y: number; src: string; rotation: number }[]>([]);

  const hoverImages = [
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop"
  ];

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const dist = Math.hypot(e.clientX - lastMousePos.current.x, e.clientY - lastMousePos.current.y);
    if (dist > 80) {
      lastMousePos.current = { x: e.clientX, y: e.clientY };
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const newId = Date.now();
      const rotation = Math.random() * 40 - 20;

      setTrail(prev => [...prev, { id: newId, x, y, src: hoverImages[imgIndex.current % hoverImages.length], rotation }]);
      imgIndex.current += 1;

      setTimeout(() => setTrail(prev => prev.filter(item => item.id !== newId)), 2000);
    }
  };

  return (
    <div ref={containerRef} onMouseMove={handleMouseMove} className="relative w-full h-[70vh] bg-[#161912] overflow-hidden flex items-center justify-center cursor-crosshair z-20">
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none opacity-5 select-none">
        <motion.div animate={{ x: [0, -1000] }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }} className="whitespace-nowrap">
          <h2 className="text-[15vw] font-heading font-bold text-white leading-none">TASTE THE UNEXPECTED • TASTE THE UNEXPECTED</h2>
        </motion.div>
        <motion.div animate={{ x: [-1000, 0] }} transition={{ repeat: Infinity, duration: 25, ease: "linear" }} className="whitespace-nowrap mt-4">
          <h2 className="text-[15vw] font-heading font-bold text-white leading-none italic">MOVE YOUR CURSOR • MOVE YOUR CURSOR</h2>
        </motion.div>
      </div>
      <div className="absolute z-10 pointer-events-none text-center mix-blend-difference text-[#e8e6e1]">
        <Sparkles className="w-8 h-8 mx-auto mb-4 opacity-70" />
        <h3 className="text-3xl font-heading tracking-widest uppercase font-light">Interactive Canvas</h3>
        <p className="mt-2 text-sm tracking-[0.3em] opacity-60 uppercase">Sweep cursor to reveal</p>
      </div>
      <AnimatePresence>
        {trail.map((item) => (
          <motion.div key={item.id} initial={{ opacity: 0, scale: 0.2, x: item.x - 150, y: item.y - 200, rotate: item.rotation - 30 }} animate={{ opacity: 1, scale: 1, x: item.x - 150, y: item.y - 200, rotate: item.rotation }} exit={{ opacity: 0, scale: 0.8, y: item.y - 100, filter: "blur(10px)" }} transition={{ type: "spring", stiffness: 200, damping: 20, mass: 1 }} className="absolute w-[300px] h-[400px] pointer-events-none shadow-2xl p-3 bg-[#f9f8f4]" style={{ zIndex: item.id }}>
            <img src={item.src} className="w-full h-full object-cover" alt="culinary reveal" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/* --- CREATIVE SCROLL FOLLOWER --- */
function FloatingEmblem() {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 2000], [0, 360]);
  const smoothRotate = useSpring(rotate, { damping: 20, stiffness: 50 });
  const y = useTransform(scrollY, v => v * 0.15);
  const smoothY = useSpring(y, { damping: 15, stiffness: 40 });

  return (
    <motion.div style={{ y: smoothY }} className="fixed right-6 lg:right-12 top-[40vh] z-[100] pointer-events-none mix-blend-difference hidden md:block">
      <motion.div style={{ rotate: smoothRotate }} className="relative w-32 h-32 flex items-center justify-center text-white">
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_20s_linear_infinite]">
          <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
          <text fontSize="11" fontWeight="600" letterSpacing="0.2em" fill="currentColor">
            <textPath href="#circlePath" startOffset="0%">CULINARY ART • FINE DINING • CULINARY ART •</textPath>
          </text>
        </svg>
        <div className="w-2 h-2 bg-white rounded-full" />
      </motion.div>
    </motion.div>
  );
}

/* --- Parallax Section Component --- */
function ParallaxBlock({ image, title, text, blockSpeed = 50 }: { image: string, title: string, text: string, blockSpeed?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const blockY = useTransform(scrollYProgress, [0, 1], [blockSpeed, -blockSpeed]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <motion.div ref={containerRef} style={{ y: blockY }} className="flex flex-col gap-8 w-full">
      <div className="w-full h-[50vh] lg:h-[60vh] overflow-hidden relative">
        <motion.img style={{ y: imageY }} src={image} alt={title} className="absolute inset-0 w-full h-[130%] object-cover object-center origin-top" />
      </div>
      <div className="w-full flex flex-col justify-center">
        <h4 className="text-3xl font-heading mb-4">{title}</h4>
        <p className="text-[#5a6054] text-lg font-light leading-relaxed max-w-xl">{text}</p>
      </div>
    </motion.div>
  );
}

/* --- Original Sub-components --- */
function RevealText({ text, className, delay = 0 }: { text: string, className?: string, delay?: number }) {
  const words = text.split(" ");
  return (
    <h1 className={`flex flex-wrap overflow-hidden ${className}`}>
      {words.map((word, i) => (
        <motion.span key={i} initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: delay + i * 0.08 }} className="mr-3 lg:mr-4 pb-2 inline-block origin-bottom">
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = buttonRef.current!.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.2, y: y * 0.2 });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button ref={buttonRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} animate={{ x: position.x, y: position.y }} transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }} className="relative group bg-[#c6d1b1] text-[#3A4032] px-8 py-4 font-semibold text-sm flex items-center justify-center overflow-hidden cursor-pointer">
      <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
      {children}
    </motion.button>
  );
}

function WaterfallColumn({ items, speed, direction }: { items: any[], speed: number, direction: 'up' | 'down' }) {
  const loopItems = [...items, ...items];
  return (
    <div className="relative w-full h-full overflow-visible">
      <motion.div animate={{ y: direction === 'up' ? ["0%", "-50%"] : ["-50%", "0%"] }} transition={{ y: { repeat: Infinity, repeatType: "loop", duration: speed, ease: "linear" } }} className="flex flex-col gap-4 absolute w-full">
        {loopItems.map((item, index) => <img key={index} src={item.src} className={`w-full object-cover shadow-xl ${item.height}`} alt="Food plating" />)}
      </motion.div>
    </div>
  );
}

const col1Items = [
  { height: "h-[320px]", src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1780&auto=format&fit=crop" },
  { height: "h-[450px]", src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop" },
  { height: "h-[280px]", src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=2070&auto=format&fit=crop" },
];
const col2Items = [
  { height: "h-[400px]", src: "https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=2070&auto=format&fit=crop" },
  { height: "h-[280px]", src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=2010&auto=format&fit=crop" },
  { height: "h-[380px]", src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1974&auto=format&fit=crop" },
];
