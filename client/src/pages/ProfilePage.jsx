import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Award, Clock, Code } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import axios from 'axios';

const ProfilePage = () => {
  const { user } = useAuthStore();
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await axios.get('/api/progress', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        setProgress(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, []);

  const totalTime = progress.reduce((acc, curr) => acc + curr.timeSpentSeconds, 0);
  const minutes = Math.floor(totalTime / 60);

  return (
    <div className="min-h-screen pt-20 px-4 md:px-12 pb-20">
      <div className="max-w-5xl mx-auto">
        
        {/* Profile Header */}
        <div className="glass rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center gap-8 border border-white/10 relative overflow-hidden">
          <div className="absolute top-[-50%] right-[-10%] w-[40%] h-[200%] bg-[#e50914] blur-[150px] opacity-10 pointer-events-none"></div>
          
          <img src={user.avatar} alt="Profile" className="w-32 h-32 rounded-2xl object-cover border-2 border-[#e50914] shadow-[0_0_20px_rgba(229,9,20,0.4)]" />
          
          <div className="text-center md:text-left flex-1">
            <h1 className="text-4xl font-black text-white mb-2">{user.name}</h1>
            <p className="text-gray-400 flex items-center justify-center md:justify-start gap-2">
              <User className="w-4 h-4" /> {user.email}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 bg-[#e50914]/20 text-[#e50914] px-4 py-1.5 rounded-full text-sm font-bold border border-[#e50914]/50">
              <Award className="w-4 h-4" /> Algorithm Explorer
            </div>
          </div>
          
          <div className="flex gap-6 mt-6 md:mt-0 bg-[#111118] p-6 rounded-xl border border-white/5">
            <div className="text-center">
              <p className="text-3xl font-black text-white">{progress.length}</p>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Completed</p>
            </div>
            <div className="w-px bg-white/10"></div>
            <div className="text-center">
              <p className="text-3xl font-black text-white">{minutes}m</p>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Time Spent</p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Code className="text-[#e50914]" /> Recent Activity
        </h2>

        {loading ? (
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="skeleton h-20 w-full rounded-xl"></div>
            ))}
          </div>
        ) : progress.length === 0 ? (
          <div className="glass p-12 rounded-xl text-center border border-white/10">
            <p className="text-gray-400">No algorithms completed yet. Start exploring!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {progress.map((p) => (
              <motion.div 
                key={p._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-5 rounded-xl border border-white/5 hover:border-white/20 transition-colors flex items-center justify-between"
              >
                <div>
                  <h3 className="text-white font-bold text-lg capitalize">{p.algorithmId.replace('-', ' ')}</h3>
                  <p className="text-sm text-gray-400 capitalize">{p.category.replace('-', ' ')}</p>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-bold">{p.score}%</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1 mt-1 justify-end">
                    <Clock className="w-3 h-3" />
                    {new Date(p.completedAt).toLocaleDateString()}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
