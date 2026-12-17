import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="wize-shell" role="alert">
          <div className="wize-shell__card">
            <h1>Something went wrong</h1>
            <p className="wize-shell__subtitle">
              Please refresh the page to continue using Wize safely.
            </p>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
