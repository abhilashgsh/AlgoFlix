import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Code, Clock, FileText, CheckCircle2, XCircle, Play, RefreshCw, EyeOff, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

const ALGO_DATA = {
  "bubble-sort": {
    title: "Bubble Sort",
    videoId: "re9ytVtt5zg",
    pseudocode: `function bubbleSort(array)
  for i from 0 to array.length - 1
    for j from 0 to array.length - 1 - i
      if array[j] > array[j + 1]
        swap(array[j], array[j + 1])
  return array`,
    theory: "Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
    time: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)" }
  },
  "insertion-sort": {
    title: "Insertion Sort",
    videoId: "s9fmGjFY1v0",
    pseudocode: `function insertionSort(array)
  for i from 1 to array.length - 1
    key = array[i]
    j = i - 1
    while j >= 0 and array[j] > key
      array[j + 1] = array[j]
      j = j - 1
    array[j + 1] = key
  return array`,
    theory: "Insertion sort builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort.",
    time: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)" }
  },
  "merge-sort": {
    title: "Merge Sort",
    videoId: "aeI8GGtiLGg",
    pseudocode: `function mergeSort(array)
  if array.length <= 1
    return array
  mid = array.length / 2
  left = mergeSort(array[0...mid])
  right = mergeSort(array[mid...end])
  return merge(left, right)`,
    theory: "Merge Sort is a Divide and Conquer algorithm. It divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves.",
    time: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" }
  },
  "quick-sort": {
    title: "Quick Sort",
    videoId: "tWCaFVJMUi8",
    pseudocode: `function quickSort(array, low, high)
  if low < high
    pi = partition(array, low, high)
    quickSort(array, low, pi - 1)
    quickSort(array, pi + 1, high)`,
    theory: "QuickSort is a Divide and Conquer algorithm. It picks an element as pivot and partitions the given array around the picked pivot.",
    time: { best: "O(n log n)", average: "O(n log n)", worst: "O(n^2)" }
  }
};

const PlayerPage = () => {
  const { algorithm } = useParams();
  const navigate = useNavigate();
  const data = ALGO_DATA[algorithm];

  const [showPseudo, setShowPseudo] = useState(true);
  const [practiceCode, setPracticeCode] = useState('');
  const [notes, setNotes] = useState('');
  const [checkResult, setCheckResult] = useState(null); // 'success' | 'fail' | null

  // 1. Load Notes
  useEffect(() => {
    if (!data) {
      navigate('/dashboard');
      return;
    }
    const savedNotes = localStorage.getItem(`notes_${algorithm}`);
    if (savedNotes) {
      setNotes(savedNotes);
    } else {
      setNotes('');
    }
  }, [algorithm, data, navigate]);

  // 2. Auto-save Notes
  useEffect(() => {
    if (data && notes !== undefined) {
      const timer = setTimeout(() => {
        localStorage.setItem(`notes_${algorithm}`, notes);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [notes, algorithm, data]);

  if (!data) return null;

  // 3. String Normalization for Checking
  const normalizeString = (str) => {
    return str.replace(/\s+/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  };

  // 4. Handle Button Actions
  const handleTogglePseudo = () => {
    setShowPseudo((prev) => !prev);
  };

  const handleResetPractice = () => {
    setPracticeCode('');
    setCheckResult(null);
    toast.success("Practice area reset");
  };

  const handleCheckAnswer = () => {
    if (!practiceCode.trim()) {
      toast.error("Warning: Please write some pseudocode first!");
      return;
    }

    const original = normalizeString(data.pseudocode);
    const practice = normalizeString(practiceCode);
    
    if (original === practice) {
      setCheckResult('success');
      toast.success("✅ Perfect Match!");
    } else {
      setCheckResult('fail');
      toast.error("❌ Not Matching. Keep trying!");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 bg-[#0a0a0f] text-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-white flex items-center gap-3">
              <BookOpen className="text-red-500 w-8 h-8" />
              {data.title}
            </h1>
            <p className="text-gray-400 mt-2 text-base">Study Mode: Watch, Learn, and Practice.</p>
          </div>
        </div>

        {/* 1. TOP: Video (Full Width, Centered) */}
        <div className="w-full bg-zinc-900 p-2 rounded-2xl border border-zinc-800 shadow-lg">
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black relative">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={`https://www.youtube.com/embed/${data.videoId}?autoplay=1&rel=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* 2. MIDDLE: 2-Column Grid (Pseudocode & Practice) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          {/* LEFT: Pseudocode */}
          <div className="flex flex-col bg-zinc-900 rounded-2xl border border-zinc-800 shadow-lg overflow-hidden h-full">
            <div className="px-6 py-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/80">
              <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                <Code className="text-blue-400 w-5 h-5" />
                Reference
              </h2>
              <button 
                onClick={handleTogglePseudo}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition text-sm font-semibold text-gray-300"
              >
                {showPseudo ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showPseudo ? 'Hide' : 'Show'}
              </button>
            </div>
            
            <div className="flex-1 p-6 bg-[#0f0f15]">
              {showPseudo ? (
                <pre className="overflow-auto text-base font-mono text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {data.pseudocode}
                </pre>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-500 italic text-base">
                  Pseudocode is hidden. Try writing it from memory!
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Practice Area */}
          <div className="flex flex-col bg-zinc-900 rounded-2xl border border-zinc-800 shadow-lg overflow-hidden h-full">
            <div className="px-6 py-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/80">
              <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                <Code className="text-red-500 w-5 h-5" />
                Practice
              </h2>
              <button 
                onClick={handleResetPractice}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition text-sm font-semibold text-gray-300"
              >
                <RefreshCw className="w-4 h-4" /> Reset
              </button>
            </div>
            
            <div className="flex-1 flex flex-col bg-[#0f0f15]">
              <textarea
                value={practiceCode}
                onChange={(e) => setPracticeCode(e.target.value)}
                placeholder="Write pseudocode here..."
                className="w-full flex-1 min-h-[250px] bg-transparent text-gray-300 text-base font-mono p-6 resize-y focus:outline-none focus:ring-inset focus:ring-1 focus:ring-red-500 transition leading-relaxed"
                spellCheck="false"
              ></textarea>
              
              <div className="px-6 py-4 bg-zinc-900 border-t border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center">
                  {checkResult === 'success' && <div className="flex items-center gap-2 text-green-400 font-bold"><CheckCircle2 className="w-5 h-5"/> ✅ Perfect Match</div>}
                  {checkResult === 'fail' && <div className="flex items-center gap-2 text-red-400 font-bold"><XCircle className="w-5 h-5"/> ❌ Not Matching</div>}
                </div>
                
                <button 
                  onClick={handleCheckAnswer}
                  className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-8 py-2.5 rounded-xl font-semibold transition shadow-lg"
                >
                  Check Answer
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* 3. BOTTOM: 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Time Complexity */}
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg flex flex-col">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6 text-white border-b border-zinc-800 pb-3">
              <Clock className="text-yellow-500 w-5 h-5" /> Time Complexity
            </h3>
            <div className="space-y-4 text-base flex-1">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 font-medium">Best Case</span>
                <span className="font-mono text-green-400 font-bold bg-green-500/10 px-3 py-1 rounded-lg border border-green-500/20">{data.time.best}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 font-medium">Average Case</span>
                <span className="font-mono text-yellow-400 font-bold bg-yellow-500/10 px-3 py-1 rounded-lg border border-yellow-500/20">{data.time.average}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 font-medium">Worst Case</span>
                <span className="font-mono text-red-400 font-bold bg-red-500/10 px-3 py-1 rounded-lg border border-red-500/20">{data.time.worst}</span>
              </div>
            </div>
          </div>

          {/* Theory */}
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg flex flex-col">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-white border-b border-zinc-800 pb-3">
              <BookOpen className="text-blue-400 w-5 h-5" /> Theory
            </h3>
            <p className="text-gray-300 leading-relaxed text-base font-medium flex-1">
              {data.theory}
            </p>
          </div>

          {/* Notes */}
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg flex flex-col">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-white border-b border-zinc-800 pb-3">
              <FileText className="text-purple-400 w-5 h-5" /> Notes
            </h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write personal notes here... (Auto-saves)"
              className="w-full h-32 bg-[#0f0f15] border border-zinc-700 rounded-xl p-4 text-gray-300 text-base focus:outline-none focus:border-purple-500 transition resize-none flex-1"
            ></textarea>
          </div>

        </div>

      </div>
    </div>
  );
};

export default PlayerPage;
