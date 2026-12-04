import { Component, StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  declare readonly props: Readonly<ErrorBoundaryProps>;
  state: ErrorBoundaryState = {
    hasError: false,
    message: ''
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected UI error' };
  }

  componentDidCatch(error: Error) {
    console.error('App runtime boundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0D0D0F] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#1A1A1D] border border-white/10 p-6 space-y-4 text-center">
            <h1 className="text-lg font-bold">অ্যাপ রিলোড করা প্রয়োজন</h1>
            <p className="text-xs text-zinc-400">{this.state.message}</p>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.removeItem('grok_video_projects');
                } catch {}
                window.location.reload();
              }}
              className="w-full min-h-[44px] rounded-xl bg-white text-black text-sm font-semibold cursor-pointer"
            >
              রিসেট ও রিলোড করুন
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
);
