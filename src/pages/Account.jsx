import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAccessibility } from '../hooks/useAccessibility.js';
import {
  selectCompletedLessonCount,
  selectCompletedSimulationCount,
  selectModuleCompletion,
  selectRecentActivity,
  selectScans,
} from '../store/selectors.js';

export function Account() {
  const completion = useSelector(selectModuleCompletion);
  const completedLessons = useSelector(selectCompletedLessonCount);
  const completedSimulations = useSelector(selectCompletedSimulationCount);
  const scans = useSelector(selectScans);
  const recentActivity = useSelector(selectRecentActivity);
  const { fontScale, theme, language } = useAccessibility();

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div className="grid-3">
        <div className="surface-card">
          <span className="pill" style={{ marginBottom: '0.5rem' }}>Academy Modules</span>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>
            {completion.completedCount} / {completion.totalModules}
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
            {completedLessons} lessons completed ({completion.percentage}%)
          </p>
          <Link to="/academy" className="btn btn--secondary btn--sm">
            Open Academy
          </Link>
        </div>

        <div className="surface-card">
          <span className="pill" style={{ marginBottom: '0.5rem' }}>Simulations Practised</span>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{completedSimulations}</div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
            Realistic payment &amp; scam practice scenarios
          </p>
          <Link to="/academy" className="btn btn--secondary btn--sm">
            Practise More
          </Link>
        </div>

        <div className="surface-card">
          <span className="pill" style={{ marginBottom: '0.5rem' }}>Saved Shield Checks</span>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{scans.length}</div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
            Privacy-conscious category records only
          </p>
          <Link to="/account/history" className="btn btn--secondary btn--sm">
            Manage Scan History
          </Link>
        </div>
      </div>

      <div className="grid-2">
        <div className="surface-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>Recent Activity</h2>
          {recentActivity.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>
              No activity recorded yet. Start a lesson in Academy or run a check in Wize Shield.
            </p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
              {recentActivity.map((item) => (
                <li
                  key={item.id}
                  style={{
                    padding: '0.75rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{item.title}</div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    {item.detail}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="surface-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>
            Current Accessibility Preferences
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <li><strong>Text scale:</strong> {fontScale}%</li>
            <li><strong>Appearance:</strong> {theme}</li>
            <li><strong>Copy preference:</strong> {language === 'hinglish' ? 'English + Hinglish' : 'English'}</li>
          </ul>
          <div style={{ marginTop: '1rem' }}>
            <Link to="/account/settings" className="btn btn--secondary btn--sm">
              Edit Profile &amp; Preferences
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;
