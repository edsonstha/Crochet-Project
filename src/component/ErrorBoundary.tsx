
import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("React rendering error:", error);
    console.error("Component stack:", info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#ece8e1] p-6 text-center">
          <h1 className="text-2xl font-bold text-stone-800">
            Oops! Something went wrong.
          </h1>

          <p className="text-stone-600">
            Please reload the page to continue shopping.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-stone-800 px-5 py-3 text-white"
          >
            Reload Website
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}