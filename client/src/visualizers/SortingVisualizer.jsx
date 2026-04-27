import React from 'react';
import usePlayerStore from '../store/usePlayerStore';

const SortingVisualizer = () => {
  const { history, currentStep } = usePlayerStore();

  if (!history || history.length === 0) return null;

  const currentState = history[currentStep] || history[history.length - 1];
  const { array, comparing, swapping, sorted } = currentState;

  // Find max value for scaling heights
  const maxVal = Math.max(...array, 1);

  return (
    <div className="flex-1 w-full h-full flex items-end justify-center gap-1 sm:gap-2 px-8 pb-8">
      {array.map((value, idx) => {
        let barColor = 'from-[#4f9cf9] to-[#06b6d4]'; // default blue gradient
        let glowClass = '';

        if (sorted.includes(idx)) {
          barColor = 'from-[#22c55e] to-[#16a34a]'; // sorted green
          glowClass = 'shadow-[0_0_15px_rgba(34,197,94,0.5)]';
        } else if (swapping.includes(idx)) {
          barColor = 'from-[#e50914] to-[#ff6b6b]'; // swapping red
          glowClass = 'shadow-[0_0_20px_rgba(229,9,20,0.8)] z-10 scale-105';
        } else if (comparing.includes(idx)) {
          barColor = 'from-[#eab308] to-[#facc15]'; // comparing yellow
          glowClass = 'shadow-[0_0_15px_rgba(234,179,8,0.6)] z-10';
        }

        return (
          <div 
            key={idx} 
            className="group relative flex flex-col items-center justify-end h-full"
            style={{ width: `${100 / array.length}%`, maxWidth: '40px' }}
          >
            {/* Value tooltip on hover */}
            <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-xs px-2 py-1 rounded border border-white/20 z-20 pointer-events-none">
              {value}
            </div>
            
            {/* The Bar */}
            <div 
              className={`w-full rounded-t-md transition-all duration-150 ease-in-out bg-gradient-to-t ${barColor} ${glowClass}`}
              style={{ 
                height: `${(value / maxVal) * 100}%`,
                minHeight: '10px'
              }}
            >
              {/* Inner highlight for 3D effect */}
              <div className="w-full h-full bg-gradient-to-r from-white/20 to-transparent"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SortingVisualizer;
