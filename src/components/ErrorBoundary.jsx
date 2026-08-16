import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Application Runtime Error caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-bg text-ink flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full border border-ink-border bg-bg-card p-8 text-center space-y-6 shadow-sm">
            <div className="font-mono text-xs text-signal-orange font-bold uppercase tracking-wider">
              SYSTEM_RECOVERY // ERROR
            </div>
            <h1 className="text-2xl font-bold text-ink">
              Something went wrong.
            </h1>
            <p className="text-sm font-mono text-ink-muted leading-relaxed">
              An unexpected runtime error occurred. Our engineers have been alerted. Please refresh the page to reload the application.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-ink text-white font-mono text-xs uppercase tracking-wider hover:bg-signal-orange transition-colors"
              >
                Reload Application
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
