import { Component, type ReactNode } from 'react'
import { archPath } from '../paths'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="fatal-error" dir="ltr" lang="en">
          <div className="card card-pad fatal-card">
            <div className="eyebrow">Unexpected Error</div>
            <h1>Something went wrong</h1>
            <p className="muted">
              Your study progress is safely saved in your browser and no data was lost. Try
              reloading the app, or return to the dashboard if the issue persists.
            </p>
            <pre dir="ltr" className="fatal-pre">
              {this.state.error.message}
            </pre>
            <div className="row wrap">
              <button
                className="btn btn-primary"
                type="button"
                onClick={() => window.location.reload()}
              >
                Reload App
              </button>
              <a className="btn btn-secondary" href={archPath('/')}>
                Back to Dashboard
              </a>
            </div>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
