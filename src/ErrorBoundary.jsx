import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    this.setState({ error, info });
    // also log to console
    // eslint-disable-next-line no-console
    console.error("Caught error in ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
          <div className="max-w-2xl p-6 bg-red-50 dark:bg-red-900/20 rounded shadow">
            <h2 className="text-xl font-bold text-red-700">Application error</h2>
            <p className="mt-2 text-sm text-red-600">An unexpected error occurred while rendering the app.</p>
            <pre className="mt-4 whitespace-pre-wrap text-xs text-gray-800 dark:text-gray-200 max-h-64 overflow-auto">
              {String(this.state.error && this.state.error.toString())}
              {this.state.info && this.state.info.componentStack}
            </pre>
            <div className="mt-4 flex gap-2">
              <button onClick={() => window.location.reload()} className="px-3 py-1 bg-[#660033] text-white rounded">Reload</button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
