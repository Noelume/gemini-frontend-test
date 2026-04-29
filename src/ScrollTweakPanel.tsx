import React, { useState } from 'react';
import { Settings2, X } from 'lucide-react';

interface ScrollTweakPanelProps {
  config: {
    duration: number;
    wheelMultiplier: number;
    easingType: 'expo' | 'linear' | 'sine';
  };
  setConfig: React.Dispatch<React.SetStateAction<{
    duration: number;
    wheelMultiplier: number;
    easingType: 'expo' | 'linear' | 'sine';
  }>>;
}

export default function ScrollTweakPanel({ config, setConfig }: ScrollTweakPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[999] bg-[#c6d1b1] text-[#161912] p-3 rounded-full shadow-2xl hover:scale-110 transition-transform cursor-pointer"
        title="Tweak Scroll Physics"
      >
        <Settings2 size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-[999] bg-[#161912]/95 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl w-[340px] text-[#e8e6e1] font-sans">
      <div className="flex justify-between items-start mb-8 border-b border-white/10 pb-4">
        <div>
          <h3 className="font-heading font-semibold text-xl tracking-wide uppercase">Scroll Physics</h3>
          <p className="text-xs text-[#a3af8c] mt-1 tracking-widest font-light">滚动物理引擎调校</p>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white cursor-pointer mt-1">
          <X size={20} />
        </button>
      </div>

      <div className="space-y-8">
        {/* Duration Slider */}
        <div>
          <div className="flex justify-between items-end mb-3">
            <div>
              <label className="text-gray-300 text-sm uppercase tracking-wider font-medium block">Duration</label>
              <span className="text-[10px] text-gray-500 tracking-widest block mt-0.5">惯性持续时间 (重量感)</span>
            </div>
            <span className="font-mono text-[#c6d1b1] text-sm">{config.duration.toFixed(1)}s</span>
          </div>
          <input 
            type="range" 
            min="0.1" max="3.0" step="0.1" 
            value={config.duration}
            onChange={(e) => setConfig(prev => ({ ...prev, duration: parseFloat(e.target.value) }))}
            className="w-full accent-[#c6d1b1] cursor-pointer"
          />
          <p className="text-[10px] text-gray-500 mt-2 italic">Higher = Heavier, longer glide / 数值越大，滑行越久越厚重</p>
        </div>

        {/* Multiplier Slider */}
        <div>
          <div className="flex justify-between items-end mb-3">
            <div>
              <label className="text-gray-300 text-sm uppercase tracking-wider font-medium block">Multiplier</label>
              <span className="text-[10px] text-gray-500 tracking-widest block mt-0.5">滚轮步长倍率</span>
            </div>
            <span className="font-mono text-[#c6d1b1] text-sm">{config.wheelMultiplier.toFixed(1)}x</span>
          </div>
          <input 
            type="range" 
            min="0.5" max="3.0" step="0.1" 
            value={config.wheelMultiplier}
            onChange={(e) => setConfig(prev => ({ ...prev, wheelMultiplier: parseFloat(e.target.value) }))}
            className="w-full accent-[#c6d1b1] cursor-pointer"
          />
          <p className="text-[10px] text-gray-500 mt-2 italic">Higher = Faster scroll per tick / 数值越大，单次拨动距离越长</p>
        </div>

        {/* Easing Selector */}
        <div>
          <div className="mb-3">
            <label className="text-gray-300 text-sm uppercase tracking-wider font-medium block">Easing Curve</label>
            <span className="text-[10px] text-gray-500 tracking-widest block mt-0.5">缓动阻尼曲线</span>
          </div>
          <div className="flex gap-2">
            {(['expo', 'sine', 'linear'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setConfig(prev => ({ ...prev, easingType: type }))}
                className={`flex-1 py-2 text-xs rounded uppercase tracking-widest border cursor-pointer transition-colors ${
                  config.easingType === type 
                    ? 'bg-[#c6d1b1] text-[#161912] border-[#c6d1b1] font-semibold' 
                    : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
