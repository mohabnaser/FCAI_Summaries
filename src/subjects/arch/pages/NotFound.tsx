import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Compass, FileText, Home } from 'lucide-react'
import { Badge } from '../components/UI'
import { archPath } from '../paths'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found · CS331'
  }, [])

  return (
    <div className="reading-studio" style={{ paddingBlock: 28 }}>
      <div
        className="card card-pad stack"
        style={{
          textAlign: 'center',
          alignItems: 'center',
          padding: '44px 28px',
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 18,
            background: 'var(--accent-soft)',
            border: '1px solid var(--accent-border)',
            color: 'var(--accent)',
            display: 'grid',
            placeItems: 'center',
          }}
          aria-hidden
        >
          <Compass size={30} />
        </div>

        <Badge tone="amber">404 · Page Not Found</Badge>

        <h1>Page Not Found</h1>
        <p className="muted" style={{ maxWidth: '48ch', fontSize: 16 }}>
          The link you tried to open does not exist or has moved within the CS331 Mastery Studio.
          Jump back directly to any main section below:
        </p>

        <div className="row wrap" style={{ justifyContent: 'center', gap: 10, marginTop: 6 }}>
          <Link to={archPath('/')} className="btn btn-primary">
            <Home size={17} aria-hidden /> Back to Dashboard
          </Link>
          <Link to={archPath('/chapter/1')} className="btn">
            <BookOpen size={17} aria-hidden /> Chapter 1
          </Link>
          <Link to={archPath('/chapter/2')} className="btn">
            <BookOpen size={17} aria-hidden /> Chapter 2
          </Link>
          <Link to={archPath('/exams')} className="btn">
            <FileText size={17} aria-hidden /> Past Exams
          </Link>
        </div>
      </div>
    </div>
  )
}
