import { create } from 'zustand';

const usePlayerStore = create((set) => ({
  isPlaying: false,
  speed: 1, // 1x, 2x, etc.
  currentStep: 0,
  totalSteps: 0,
  array: [],
  arraySize: 20,
  history: [], // Array of states for each step
  isComparing: false,

  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setSpeed: (speed) => set({ speed }),
  setCurrentStep: (step) => set({ currentStep: step }),
  setTotalSteps: (total) => set({ totalSteps: total }),
  setArray: (arr) => set({ array: arr }),
  setArraySize: (size) => set({ arraySize: size }),
  setHistory: (history) => set({ history, totalSteps: history.length, currentStep: 0 }),
  setIsComparing: (comparing) => set({ isComparing: comparing }),
  
  nextStep: () => set((state) => ({ 
    currentStep: Math.min(state.currentStep + 1, state.totalSteps - 1),
    isPlaying: state.currentStep + 1 >= state.totalSteps - 1 ? false : state.isPlaying
  })),
  
  prevStep: () => set((state) => ({ 
    currentStep: Math.max(state.currentStep - 1, 0) 
  })),
  
  reset: () => set({ currentStep: 0, isPlaying: false })
}));

export default usePlayerStore;
