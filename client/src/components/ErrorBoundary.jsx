import React from 'react';
import { AlertTriangle } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen bg-[#0a0a0f] flex items-center justify-center p-6 flex-col relative overflow-hidden">
          <div className="absolute inset-0 noise opacity-30 pointer-events-none"></div>
          <div className="glass max-w-2xl w-full p-8 rounded-2xl border border-red-500/30 relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-red-500/20 p-4 rounded-full border border-red-500/50">
                <AlertTriangle className="w-10 h-10 text-red-500" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-white">Something went wrong.</h1>
                <p className="text-gray-400 mt-1">We caught a rendering error in the React tree.</p>
              </div>
            </div>
            
            <div className="bg-[#111118] p-4 rounded-xl border border-white/10 overflow-auto max-h-64 font-mono text-sm text-red-400 mb-6">
              <p className="font-bold mb-2">{this.state.error && this.state.error.toString()}</p>
              <pre className="text-xs text-gray-500 whitespace-pre-wrap">
                {this.state.errorInfo && this.state.errorInfo.componentStack}
              </pre>
            </div>

            <button 
              onClick={() => window.location.reload()}
              className="bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors w-full"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
