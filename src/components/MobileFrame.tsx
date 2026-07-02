import React from 'react';
import { Smartphone, Battery, Wifi, Signal } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
}

export default function MobileFrame({ children }: MobileFrameProps) {
  // Get current simulated time for the mobile status bar
  const [time, setTime] = React.useState('');

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#060608] flex items-center justify-center p-4 md:p-6 overflow-x-hidden select-none">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-crimson-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Container */}
      <div className="relative w-full max-w-[420px] aspect-[9/19] md:h-[860px] bg-[#0c0c0e] rounded-[48px] shadow-[0_0_80px_rgba(212,160,23,0.15)] border-4 border-gold-600/40 flex flex-col overflow-hidden">
        {/* Phone Notch/Camera Screen Details (hidden on mobile screens) */}
        <div className="absolute top-0 inset-x-0 h-8 bg-black flex justify-between items-center px-8 z-50 text-[11px] font-mono text-zinc-400">
          <div>{time}</div>
          {/* Dynamic Island Notch */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-24 h-4 bg-zinc-950 border border-zinc-800/30 rounded-full flex items-center justify-end pr-2.5">
            <div className="w-1.5 h-1.5 bg-blue-500/80 rounded-full animate-pulse mr-1"></div>
            <div className="w-1 h-1 bg-zinc-800 rounded-full"></div>
          </div>
          <div className="flex items-center gap-1.5">
            <Signal size={10} className="text-zinc-400" />
            <Wifi size={10} className="text-zinc-400" />
            <div className="flex items-center gap-0.5">
              <span className="text-[10px] font-mono">100%</span>
              <Battery size={12} className="text-gold-500" />
            </div>
          </div>
        </div>

        {/* Screen Content Wrapper */}
        <div className="flex-1 flex flex-col pt-8 pb-5 h-full overflow-hidden">
          {children}
        </div>

        {/* Home Indicator bar */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-zinc-700/60 rounded-full z-50"></div>
      </div>
    </div>
  );
}
