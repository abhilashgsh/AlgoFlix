import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '' 
  });
  
  const navigate = useNavigate();
  const { login, register, isAuthenticated, clearError } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    clearError();
    setFormData({ name: '', email: '', password: '' });
  }, [isLogin, clearError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent multiple API calls
    
    setIsSubmitting(true);
    clearError();
    
    try {
      let success = false;
      
      if (isLogin) {
        success = await login(formData.email, formData.password);
        if (success) {
          toast.success("Welcome back to AlgoFlix!");
          navigate('/dashboard');
        } else {
          toast.error(useAuthStore.getState().error || "Invalid credentials");
        }
      } else {
        if (formData.name.trim().length < 2) {
          toast.error("Name must be at least 2 characters");
          setIsSubmitting(false);
          return;
        }
        if (formData.password.length < 6) {
          toast.error("Password must be at least 6 characters");
          setIsSubmitting(false);
          return;
        }
        
        success = await register(formData.name, formData.email, formData.password);
        if (success) {
          toast.success("Account created successfully!");
          navigate('/dashboard');
        } else {
          toast.error(useAuthStore.getState().error || "Registration failed");
        }
      }
    } catch (err) {
      console.error("Auth Error:", err);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0a0a0f]">
      <div className="w-[350px] p-6 rounded-2xl bg-zinc-900 shadow-lg border border-gray-800">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            {isLogin ? 'Sign In' : 'Create Account'}
          </h2>
          <p className="text-sm text-gray-400">
            {isLogin ? 'Welcome back to AlgoFlix' : 'Join AlgoFlix today'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <div className="w-full">
              <input 
                type="text" 
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
                className="w-full h-12 px-4 text-base leading-normal rounded-xl bg-black/60 text-white placeholder-gray-400 border border-gray-700 focus:border-red-500 focus:outline-none transition-all"
              />
            </div>
          )}

          <div className="w-full">
            <input 
              type="email" 
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full h-12 px-4 text-base leading-normal rounded-xl bg-black/60 text-white placeholder-gray-400 border border-gray-700 focus:border-red-500 focus:outline-none transition-all"
            />
          </div>

          <div className="w-full flex items-center bg-black/60 border border-gray-700 focus-within:border-red-500 rounded-xl transition-all">
            <input 
              type={showPassword ? "text" : "password"} 
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              className="flex-1 h-12 px-4 text-base leading-normal bg-transparent text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="px-4 text-gray-400 hover:text-white transition-colors text-sm font-semibold focus:outline-none"
            >
              {showPassword ? "HIDE" : "SHOW"}
            </button>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 bg-red-600 hover:bg-red-700 disabled:bg-red-600/50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition mt-2 flex items-center justify-center"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Please wait...
              </span>
            ) : (
              <span>{isLogin ? 'Sign In' : 'Sign Up'}</span>
            )}
          </button>
        </form>

        <p className="text-gray-400 text-center mt-6 text-sm">
          {isLogin ? "New to AlgoFlix? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            type="button"
            className="text-white font-semibold hover:text-red-500 transition-colors focus:outline-none"
          >
            {isLogin ? 'Sign up now' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
