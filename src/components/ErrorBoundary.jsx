import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            backgroundColor: '#070709',
            color: '#F5F5F7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          }}
        >
          <div
            style={{
              maxWidth: '640px',
              width: '100%',
              background: '#14141E',
              border: '1px solid rgba(0, 240, 255, 0.35)',
              borderRadius: '20px',
              padding: '28px',
            }}
          >
            <div style={{ color: '#00F0FF', fontSize: '12px', marginBottom: '12px', letterSpacing: '0.15em' }}>
              [ RUNTIME ERROR DETECTED ]
            </div>
            <h1 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', color: '#FFFFFF' }}>
              {this.state.error?.name || 'Error'}: {this.state.error?.message || 'Unknown error'}
            </h1>
            <pre
              style={{
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                fontSize: '12px',
                color: '#9494A8',
                background: '#070709',
                padding: '14px',
                borderRadius: '10px',
                maxHeight: '240px',
                overflow: 'auto',
                marginBottom: '18px',
              }}
            >
              {this.state.error?.stack || 'No stack trace available.'}
            </pre>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: '10px 20px',
                borderRadius: '999px',
                border: '1px solid #00F0FF',
                background: 'rgba(0, 240, 255, 0.12)',
                color: '#FFFFFF',
                cursor: 'pointer',
                fontSize: '12px',
                letterSpacing: '0.15em',
              }}
            >
              RELOAD PAGE
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
