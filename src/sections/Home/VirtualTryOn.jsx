import React, { useState, useRef, useEffect } from 'react';
import { IoCameraOutline, IoSparklesOutline, IoCloseOutline, IoArrowUpOutline, IoArrowDownOutline, IoArrowBackOutline, IoArrowForwardOutline, IoAddOutline, IoRemoveOutline, IoRefreshOutline } from 'react-icons/io5';
import { showToast } from '../../utils/toast';

// Models data with precise pupil coordinate mapping
const models = [
  { id: 'model1', name: 'Aisha (Oval)', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80', eyeY: 36, eyeWidth: 55 },
  { id: 'model2', name: 'Kabir (Square)', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80', eyeY: 35, eyeWidth: 54 },
  { id: 'model3', name: 'Elena (Round)', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=400&q=80', eyeY: 37, eyeWidth: 55 },
];

const trialGlasses = [
  { id: 'glass1', name: 'Monolith Wayfarer Black' },
  { id: 'glass2', name: 'Hexagonal Gold Wire' },
  { id: 'glass3', name: 'Aero Crystal Cat-Eye' },
];

// Vector SVG components for absolute transparency
const WayfarerSVG = () => (
  <svg viewBox="0 0 200 60" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <path d="M 12,22 Q 2,24 4,12" stroke="#111111" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <path d="M 188,22 Q 198,24 196,12" stroke="#111111" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <rect x="25" y="12" width="56" height="36" rx="14" fill="#111111" fillOpacity="0.75" stroke="#111111" strokeWidth="7"/>
    <rect x="119" y="12" width="56" height="36" rx="14" fill="#111111" fillOpacity="0.75" stroke="#111111" strokeWidth="7"/>
    <path d="M 81,18 Q 100,11 119,18" stroke="#111111" strokeWidth="7" fill="none" strokeLinecap="round"/>
    <circle cx="34" cy="20" r="2.5" fill="#E5E7EB"/>
    <circle cx="166" cy="20" r="2.5" fill="#E5E7EB"/>
  </svg>
);

const HexagonalSVG = () => (
  <svg viewBox="0 0 200 60" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <path d="M 15,22 Q 8,24 10,14" stroke="#D4AF37" strokeWidth="3" fill="none"/>
    <path d="M 185,22 Q 192,24 190,14" stroke="#D4AF37" strokeWidth="3" fill="none"/>
    <polygon points="25,20 40,10 65,10 80,20 65,40 40,40" fill="#D4AF37" fillOpacity="0.15" stroke="#D4AF37" strokeWidth="4"/>
    <polygon points="120,20 135,10 160,10 175,20 160,40 135,40" fill="#D4AF37" fillOpacity="0.15" stroke="#D4AF37" strokeWidth="4"/>
    <path d="M 80,18 Q 100,10 120,18" stroke="#D4AF37" strokeWidth="4" fill="none"/>
  </svg>
);

const CatEyeSVG = () => (
  <svg viewBox="0 0 200 60" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <path d="M 10,18 Q 2,20 4,10" stroke="#F43F5E" strokeOpacity="0.7" strokeWidth="4" fill="none"/>
    <path d="M 190,18 Q 198,20 196,10" stroke="#F43F5E" strokeOpacity="0.7" strokeWidth="4" fill="none"/>
    <path d="M 20,12 C 45,5 75,10 80,22 C 75,38 35,38 25,24 C 20,18 15,14 20,12 Z" fill="#F43F5E" fillOpacity="0.25" stroke="#F43F5E" strokeOpacity="0.7" strokeWidth="6"/>
    <path d="M 180,12 C 155,5 125,10 120,22 C 125,38 165,38 175,24 C 180,18 185,14 180,12 Z" fill="#F43F5E" fillOpacity="0.25" stroke="#F43F5E" strokeOpacity="0.7" strokeWidth="6"/>
    <path d="M 80,22 Q 100,15 120,22" stroke="#F43F5E" strokeOpacity="0.7" strokeWidth="5" fill="none"/>
  </svg>
);

export default function VirtualTryOn() {
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [selectedGlass, setSelectedGlass] = useState(trialGlasses[0]);

  // Webcam States
  const [webcamActive, setWebcamActive] = useState(false);
  const [stream, setStream] = useState(null);
  const videoRef = useRef(null);

  // Manual Adjustment Offsets (Tweak placement on webcam / models)
  const [offsetY, setOffsetY] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const [scaleFactor, setScaleFactor] = useState(1.0);

  const startWebcam = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 400, height: 400, facingMode: 'user' }
      });
      setStream(mediaStream);
      setWebcamActive(true);
      setOffsetY(0); // reset adjustments
      setOffsetX(0);
      setScaleFactor(1.0);
      showToast.success('Webcam initialized successfully!');
    } catch (err) {
      console.error('Camera access failed:', err);
      showToast.error('Webcam blocked or not found. Check site permissions.');
    }
  };

  const stopWebcam = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    setStream(null);
    setWebcamActive(false);
  };

  // Bind video element src stream
  useEffect(() => {
    if (webcamActive && videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [webcamActive, stream]);

  // Cleanup tracks on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  const renderGlasses = () => {
    switch (selectedGlass.id) {
      case 'glass1':
        return <WayfarerSVG />;
      case 'glass2':
        return <HexagonalSVG />;
      case 'glass3':
        return <CatEyeSVG />;
      default:
        return <WayfarerSVG />;
    }
  };

  const handleResetAdjustments = () => {
    setOffsetY(0);
    setOffsetX(0);
    setScaleFactor(1.0);
  };

  return (
    <section className="py-20 px-6 bg-primary text-white border-b border-[#222222] font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: CTA and Controls */}
        <div className="space-y-6">
          <div>
            <span className="text-[10px] text-accent font-bold tracking-widest uppercase mb-3 block">
              Digital Showroom
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
              Virtual Try-On Room
            </h2>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed max-w-md">
              Test our handcrafted frame shapes immediately on your screen. Select one of our reference model faces below, or activate your webcam to see them on yourself!
            </p>
          </div>

          {/* Model Selector (Visible only when webcam is inactive) */}
          <div className={`transition-opacity duration-300 ${webcamActive ? 'opacity-30 pointer-events-none' : ''}`}>
            <h4 className="text-xs uppercase font-bold text-accent tracking-wider mb-3">1. Select Portrait</h4>
            <div className="flex gap-4">
              {models.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setSelectedModel(model)}
                  className={`px-3 py-1.5 border text-[11px] rounded-full cursor-pointer transition-colors ${
                    selectedModel.id === model.id ? 'border-accent bg-accent text-primary font-bold' : 'border-border text-gray-400 hover:text-white'
                  }`}
                >
                  {model.name}
                </button>
              ))}
            </div>
          </div>

          {/* Glasses Frame Selector */}
          <div>
            <h4 className="text-xs uppercase font-bold text-accent tracking-wider mb-3">2. Toggle Eyewear Style</h4>
            <div className="space-y-3">
              {trialGlasses.map((glass) => (
                <button
                  key={glass.id}
                  onClick={() => setSelectedGlass(glass)}
                  className={`w-full flex items-center justify-between p-3 border rounded-xl transition-all cursor-pointer ${
                    selectedGlass.id === glass.id ? 'border-accent bg-white/5' : 'border-[#333333] hover:border-accent'
                  }`}
                >
                  <span className="text-xs font-semibold">{glass.name}</span>
                  <IoSparklesOutline className={selectedGlass.id === glass.id ? 'text-accent' : 'text-gray-500'} />
                </button>
              ))}
            </div>
          </div>

          {/* Calibrator / Positioning Tool Grid */}
          <div className="p-4 border border-[#333333] rounded-2xl bg-white/5 space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <span className="text-[10px] uppercase font-bold tracking-widest text-accent">🔧 Calibration Controls</span>
              <button
                onClick={handleResetAdjustments}
                className="text-[9px] text-gray-400 hover:text-accent font-bold uppercase cursor-pointer flex items-center gap-1"
              >
                <IoRefreshOutline size={12} />
                <span>Reset</span>
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => setOffsetY((y) => y - 2)} className="flex items-center justify-center py-2 bg-[#222222] hover:bg-[#333333] rounded-lg text-xs font-semibold" title="Move Up">
                <IoArrowUpOutline size={14} className="mr-1" /> Up
              </button>
              <button onClick={() => setOffsetY((y) => y + 2)} className="flex items-center justify-center py-2 bg-[#222222] hover:bg-[#333333] rounded-lg text-xs font-semibold" title="Move Down">
                <IoArrowDownOutline size={14} className="mr-1" /> Down
              </button>
              <button onClick={() => setScaleFactor((s) => parseFloat((s + 0.05).toFixed(2)))} className="flex items-center justify-center py-2 bg-[#222222] hover:bg-[#333333] rounded-lg text-xs font-semibold" title="Scale Up">
                <IoAddOutline size={14} className="mr-1" /> Size +
              </button>
              <button onClick={() => setOffsetX((x) => x - 2)} className="flex items-center justify-center py-2 bg-[#222222] hover:bg-[#333333] rounded-lg text-xs font-semibold" title="Move Left">
                <IoArrowBackOutline size={14} className="mr-1" /> Left
              </button>
              <button onClick={() => setOffsetX((x) => x + 2)} className="flex items-center justify-center py-2 bg-[#222222] hover:bg-[#333333] rounded-lg text-xs font-semibold" title="Move Right">
                <IoArrowForwardOutline size={14} className="mr-1" /> Right
              </button>
              <button onClick={() => setScaleFactor((s) => Math.max(0.6, parseFloat((s - 0.05).toFixed(2))))} className="flex items-center justify-center py-2 bg-[#222222] hover:bg-[#333333] rounded-lg text-xs font-semibold" title="Scale Down">
                <IoRemoveOutline size={14} className="mr-1" /> Size -
              </button>
            </div>
          </div>

          {/* Camera Access Toggle */}
          <div className="pt-4">
            {webcamActive ? (
              <button
                onClick={stopWebcam}
                className="flex items-center justify-center gap-2 border border-red-500 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all py-3.5 px-6 rounded-xl text-xs font-bold w-full sm:w-auto cursor-pointer"
              >
                <IoCloseOutline size={18} />
                <span>Stop Webcam Session</span>
              </button>
            ) : (
              <button
                onClick={startWebcam}
                className="flex items-center justify-center gap-2 border border-dashed border-accent hover:bg-accent hover:text-primary transition-all py-3.5 px-6 rounded-xl text-xs font-bold w-full sm:w-auto cursor-pointer"
              >
                <IoCameraOutline size={18} />
                <span>Launch Live Webcam Try-On</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Dynamic Mirror View */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-[360px] aspect-square rounded-2xl overflow-hidden border-2 border-accent/20 bg-black shadow-2xl">
            
            {webcamActive ? (
              /* Live Webcam Feed Video Element */
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]" /* flipped for mirror effect */
              />
            ) : (
              /* Base Portrait Image */
              <img
                src={selectedModel.image}
                alt="Model avatar"
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            )}
            
            {/* Absolute Glasses overlay */}
            <div
              className="absolute left-1/2 -translate-x-1/2 pointer-events-none flex items-center justify-center transition-all duration-150"
              style={{
                top: webcamActive ? '40%' : `${selectedModel.eyeY}%`,
                width: webcamActive ? '54%' : `${selectedModel.eyeWidth}%`,
                transform: `translate(calc(-50% + ${offsetX}px), ${offsetY}px) scale(${scaleFactor})`,
              }}
            >
              {/* Isolated SVG design overlay */}
              {renderGlasses()}
            </div>

            {/* Glowing Scanline decoration */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_10px_#D4AF37] animate-pulse pointer-events-none opacity-45" style={{ animationDuration: '3s' }} />

            {/* Indicator label */}
            <div className="absolute bottom-4 left-4 bg-primary/80 backdrop-blur-sm border border-accent/20 text-accent text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
              {webcamActive ? 'LIVE WEBCAM MIRROR' : 'Virtual Mirror Demo'}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
