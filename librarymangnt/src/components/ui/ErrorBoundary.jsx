import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("UI ErrorBoundary caught:", error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-6">
          <div className="max-w-md w-full bg-white border border-[#E7E2D9] rounded-3xl p-8 text-center shadow-editorial">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-5">
              <AlertTriangle size={28} />
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#14181F] mb-2">
              Something went sideways
            </h1>
            <p className="text-sm text-[#525B6A] mb-6 leading-relaxed">
              We hit an unexpected hiccup while rendering this page. Refreshing
              usually gets things right back on track.
            </p>
            <button
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 bg-[#14181F] hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              <RefreshCw size={16} />
              Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

