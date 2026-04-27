import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Code, BookOpen, Clock, FileText, LayoutTemplate, RotateCcw, Play } from 'lucide-react';
import { algorithmData } from '../data/algorithmData';
import toast from 'react-hot-toast';

const StudyPage = () => {
  const { algorithmId } = useParams();
  const navigate = useNavigate();
  const data = algorithmData[algorithmId];

  const [showPseudo, setShowPseudo] = useState(true);
  const [practiceCode, setPracticeCode] = useState('');
  const [notes, setNotes] = useState('');
  const [checkResult, setCheckResult] = useState(null);
  const [similarity, setSimilarity] = useState(null);
  const [isChecking, setIsChecking] = useState(false);

  // Load notes from localStorage on mount
  useEffect(() => {
    if (data) {
      const savedNotes = localStorage.getItem(`notes_${data.id}`);
      if (savedNotes) {
        setNotes(savedNotes);
      }
    } else {
      navigate('/dashboard'); // redirect if not found
    }
  }, [algorithmId, data, navigate]);

  // Auto-save notes
  useEffect(() => {
    if (data && notes !== undefined) {
      const timeoutId = setTimeout(() => {
        localStorage.setItem(`notes_${data.id}`, notes);
      }, 500); // debounce 500ms
      return () => clearTimeout(timeoutId);
    }
  }, [notes, data]);

  if (!data) return null;

  // Normalize string for comparison
  const normalizeString = (str) => {
    return str.replace(/\s+/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  };

  // Calculate similarity percentage
  const calculateSimilarity = (str1, str2) => {
    const len1 = str1.length;
    const len2 = str2.length;
    const maxLen = Math.max(len1, len2);
    if (maxLen === 0) return 100;
    
    // Simple Levenshtein distance for similarity could be heavy, 
    // we'll do a simpler character match count for performance
    let matches = 0;
    const minLen = Math.min(len1, len2);
    for (let i = 0; i < minLen; i++) {
      if (str1[i] === str2[i]) matches++;
    }
    
    // If lengths are vastly different, penalize
    const lengthPenalty = Math.abs(len1 - len2) / maxLen;
    let score = ((matches / maxLen) * 100) - (lengthPenalty * 20);
    return Math.max(0, Math.min(100, Math.round(score)));
  };

  const handleCheck = () => {
    if (!practiceCode.trim()) {
      toast.error("Please write some pseudocode first");
      return;
    }

    setIsChecking(true);
    setCheckResult(null);
    setSimilarity(null);

    // Simulate small processing delay for UX
    setTimeout(() => {
      const normalizedOriginal = normalizeString(data.pseudocode);
      const normalizedPractice = normalizeString(practiceCode);
      
      const exactMatch = normalizedOriginal === normalizedPractice;
      const simScore = calculateSimilarity(normalizedOriginal, normalizedPractice);
      
      setSimilarity(simScore);
      setCheckResult(exactMatch ? 'success' : 'fail');
      
      if (exactMatch) {
        toast.success("Perfect Match! Great job.");
      } else {
        if (simScore > 80) toast.error(`Close! ${simScore}% match. Check your variables and logic.`);
        else toast.error("Not quite right. Keep trying!");
      }
      setIsChecking(false);
    }, 600);
  };

  const handleReset = () => {
    setPracticeCode('');
    setCheckResult(null);
    setSimilarity(null);
    toast.success("Practice area reset");
  };

  return (
    <div className="min-h-screen pt-20 px-4 md:px-8 pb-20 bg-[#0a0a0f] text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-white flex items-center gap-3">
              <BookOpen className="text-red-500 w-8 h-8" />
              {data.title} Study Mode
            </h1>
            <p className="text-gray-400 mt-2">Master the theory and implementation.</p>
          </div>
          <button 
            onClick={() => navigate(`/play/${algorithmId === 'bfs' || algorithmId === 'dfs' ? 'graphs' : algorithmId === 'knapsack' ? 'dp' : 'sorting'}/${data.id}`)}
            className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-6 py-2.5 rounded-xl font-semibold transition-colors w-max"
          >
            <Play className="w-5 h-5 text-red-500" />
            Open Visualizer
          </button>
        </div>

        {/* TOP: Video Section */}
        <div className="w-full bg-zinc-900/50 rounded-2xl border border-zinc-800 overflow-hidden shadow-lg p-2">
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black relative">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={`https://www.youtube.com/embed/${data.videoId}?autoplay=0&rel=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* MIDDLE: Grid (Pseudocode & Practice) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          
          {/* Left: Original Pseudocode */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <LayoutTemplate className="text-blue-400" />
                Algorithm Reference
              </h2>
              <button 
                onClick={() => setShowPseudo(!showPseudo)}
                className="text-sm px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition"
              >
                {showPseudo ? 'Hide Pseudocode' : 'Show Pseudocode'}
              </button>
            </div>
            
            <AnimatePresence mode="wait">
              {showPseudo && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-[#111118] border border-zinc-800 rounded-2xl overflow-hidden shadow-lg"
                >
                  <div className="px-4 py-2 border-b border-zinc-800 bg-zinc-900 flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <pre className="p-6 overflow-x-auto text-sm md:text-base font-mono text-gray-300 leading-relaxed">
                    <code>{data.pseudocode}</code>
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Practice Area */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Code className="text-red-500" />
                Practice Area
              </h2>
              <button 
                onClick={handleReset}
                className="text-sm flex items-center gap-2 text-gray-400 hover:text-white transition"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            </div>
            
            <div className="bg-[#111118] border border-zinc-800 rounded-2xl overflow-hidden shadow-lg flex flex-col h-full min-h-[350px]">
              <div className="px-4 py-2 border-b border-zinc-800 bg-zinc-900 flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400">your_pseudocode.txt</span>
                {similarity !== null && (
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${checkResult === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {similarity}% Match
                  </span>
                )}
              </div>
              
              <textarea
                value={practiceCode}
                onChange={(e) => setPracticeCode(e.target.value)}
                placeholder="Write the pseudocode from memory here..."
                className="w-full flex-1 bg-transparent text-gray-300 font-mono p-6 resize-y focus:outline-none focus:ring-inset focus:ring-1 focus:ring-red-500 transition"
                spellCheck="false"
              ></textarea>
              
              <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex justify-between items-center">
                <div className="flex items-center">
                  {checkResult === 'success' && <div className="flex items-center gap-2 text-green-400 font-bold"><CheckCircle2 className="w-5 h-5"/> Perfect Match</div>}
                  {checkResult === 'fail' && <div className="flex items-center gap-2 text-red-400 font-bold"><XCircle className="w-5 h-5"/> Not Matching</div>}
                </div>
                
                <button 
                  onClick={handleCheck}
                  disabled={isChecking || !practiceCode.trim()}
                  className="bg-red-600 hover:bg-red-700 disabled:bg-red-600/50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-xl font-semibold transition flex items-center gap-2"
                >
                  {isChecking ? 'Checking...' : 'Check Code'}
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM: Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Theory */}
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 shadow-lg md:col-span-2">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-3 text-white">
              <BookOpen className="text-blue-400 w-5 h-5" /> Theory
            </h3>
            <p className="text-gray-400 leading-relaxed text-base">
              {data.theory}
            </p>
          </div>
          
          {/* Time Complexity */}
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 shadow-lg">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-white">
              <Clock className="text-yellow-500 w-5 h-5" /> Complexity
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-gray-400">Best Case</span>
                <span className="font-mono text-green-400 font-semibold bg-green-500/10 px-2 py-0.5 rounded">{data.time.best}</span>
              </div>
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-gray-400">Average Case</span>
                <span className="font-mono text-yellow-400 font-semibold bg-yellow-500/10 px-2 py-0.5 rounded">{data.time.average}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Worst Case</span>
                <span className="font-mono text-red-400 font-semibold bg-red-500/10 px-2 py-0.5 rounded">{data.time.worst}</span>
              </div>
            </div>
          </div>

          {/* Personal Notes */}
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 shadow-lg md:col-span-3">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-3 text-white">
              <FileText className="text-purple-400 w-5 h-5" /> Personal Notes
            </h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={`Add your personal notes for ${data.title} here... (Auto-saves automatically)`}
              className="w-full h-32 bg-black/40 border border-zinc-700 rounded-xl p-4 text-gray-300 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition resize-y text-base"
            ></textarea>
            <p className="text-xs text-gray-500 mt-2 text-right">📝 Auto-saved locally</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudyPage;
