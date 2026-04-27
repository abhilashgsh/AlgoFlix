import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Info } from 'lucide-react';

const algorithms = {
  "Sorting": [
    { id: 'bubble-sort', name: 'Bubble Sort', difficulty: 'easy', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=250', desc: 'Simple but inefficient sorting algorithm.' },
    { id: 'insertion-sort', name: 'Insertion Sort', difficulty: 'easy', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400&h=250', desc: 'Builds the final sorted array one item at a time.' },
    { id: 'merge-sort', name: 'Merge Sort', difficulty: 'medium', image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=400&h=250', desc: 'Divide and conquer sorting algorithm.' },
    { id: 'quick-sort', name: 'Quick Sort', difficulty: 'hard', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400&h=250', desc: 'Highly efficient divide and conquer sorting algorithm.' },
  ],
  "Graph Algorithms": [
    { id: 'bfs', name: 'Breadth First Search', difficulty: 'medium', image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=400&h=250', desc: 'Explores the neighbor nodes first, before moving to the next level neighbors.' },
    { id: 'dfs', name: 'Depth First Search', difficulty: 'medium', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400&h=250', desc: 'Explores as far as possible along each branch before backtracking.' },
  ],
  "Dynamic Programming": [
    { id: 'knapsack', name: '0/1 Knapsack', difficulty: 'hard', image: 'https://images.unsplash.com/photo-1614064641936-3bce5c537d70?auto=format&fit=crop&q=80&w=400&h=250', desc: 'Given weights and values of n items, put these items in a knapsack of capacity W.' },
  ]
};

const AlgoCard = ({ algo, category }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      whileHover={{ scale: 1.05, zIndex: 10 }}
      className="relative group cursor-pointer rounded-md overflow-hidden flex-shrink-0 w-[250px] md:w-[300px] h-[150px] md:h-[180px]"
      onClick={() => navigate(`/play/${category.toLowerCase().replace(' ', '-')}/${algo.id}`)}
    >
      <img src={algo.image} alt={algo.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-black/40 to-transparent"></div>
      
      <div className="absolute bottom-0 left-0 p-4 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-white font-bold text-lg mb-1">{algo.name}</h3>
        <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
          <span className={`text-xs px-2 py-0.5 rounded-sm font-semibold 
            ${algo.difficulty === 'easy' ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 
              algo.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50' : 
              'bg-red-500/20 text-red-400 border border-red-500/50'}`}>
            {algo.difficulty.toUpperCase()}
          </span>
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
          <button 
            onClick={(e) => { e.stopPropagation(); navigate(`/play/${category.toLowerCase().replace(' ', '-')}/${algo.id}`); }}
            className="bg-white text-black p-1.5 rounded-full hover:bg-gray-200 transition"
            title="Study Algorithm"
          >
            <Play className="w-4 h-4 fill-current" />
          </button>
          <button 
            className="bg-gray-800 border border-gray-600 text-white p-1.5 rounded-full hover:bg-gray-700 transition"
            title="More Info"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Dashboard = () => {
  return (
    <div className="min-h-screen pb-20">
      
      {/* Featured Hero (Billboard) */}
      <div className="relative h-[70vh] w-full flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000" alt="Hero" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 px-8 md:px-16 max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-4 text-white drop-shadow-2xl"
          >
            Merge Sort
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 mb-6 text-sm font-semibold"
          >
            <span className="text-green-400">98% Match</span>
            <span className="border border-gray-500 px-1 text-gray-300">O(n log n)</span>
            <span className="text-gray-300">Divide & Conquer</span>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-gray-300 mb-8 drop-shadow-lg line-clamp-3"
          >
            A highly efficient, stable sorting algorithm that works on the principle of Divide and Conquer. It repeatedly divides an array into two halves until each has only one element, then merges them in sorted order.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-4"
          >
            <button className="bg-white hover:bg-gray-200 text-black px-6 py-2 rounded flex items-center gap-2 font-bold text-lg transition">
              <Play className="w-6 h-6 fill-current" /> Play
            </button>
            <button className="bg-gray-500/50 hover:bg-gray-500/70 text-white px-6 py-2 rounded flex items-center gap-2 font-bold text-lg transition backdrop-blur-sm">
              <Info className="w-6 h-6" /> More Info
            </button>
          </motion.div>
        </div>
      </div>

      {/* Rows */}
      <div className="px-8 md:px-12 -mt-20 relative z-20 space-y-12">
        {Object.entries(algorithms).map(([category, algos], idx) => (
          <div key={category}>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 pl-2 drop-shadow-md">{category}</h2>
            <div className="flex gap-4 overflow-x-auto pb-8 pt-4 px-2 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {algos.map((algo) => (
                <AlgoCard key={algo.id} algo={algo} category={category} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
