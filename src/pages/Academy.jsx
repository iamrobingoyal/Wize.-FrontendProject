import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../hooks/useAuth.js';
import { useAccessibility } from '../hooks/useAccessibility.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { ACADEMY_MODULES } from '../data/modules.js';
import {
  selectLearningState,
  selectModuleCompletion,
  selectScans,
} from '../store/selectors.js';
import { getModuleProgress } from '../utils/progress.js';
import {
  getRecommendedContinuation,
  getRecommendedModulesForUser,
} from '../utils/recommendations.js';
import { EmptyState } from '../components/common/LoadingSpinner.jsx';
import { SelectDropdown } from '../components/common/SelectDropdown.jsx';
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  SearchIcon,
} from '../components/common/Icons.jsx';

export function Academy() {
  const { isAuthenticated, user } = useAuth();
  const { t } = useAccessibility();

  const learningState = useSelector(selectLearningState);
  const completion = useSelector(selectModuleCompletion);
  const scans = useSelector(selectScans);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const debouncedSearch = useDebounce(searchQuery, 200);

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(ACADEMY_MODULES.map((m) => m.category)))],
    []
  );

  const continuation = useMemo(
    () => getRecommendedContinuation(learningState, user?.learningGoals),
    [learningState, user?.learningGoals]
  );

  const recommended = useMemo(
    () => getRecommendedModulesForUser(learningState, user?.learningGoals, scans),
    [learningState, user?.learningGoals, scans]
  );

  const filteredModules = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return ACADEMY_MODULES.filter((mod) => {
      if (categoryFilter !== 'all' && mod.category !== categoryFilter) {
        return false;
      }

      const progress = getModuleProgress(mod, learningState.completedLessonIds);
      if (isAuthenticated && statusFilter === 'completed' && !progress.isCompleted) {
        return false;
      }
      if (isAuthenticated && statusFilter === 'incomplete' && progress.isCompleted) {
        return false;
      }

      if (!q) return true;
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q) ||
        mod.category.toLowerCase().includes(q)
      );
    });
  }, [debouncedSearch, categoryFilter, statusFilter, isAuthenticated, learningState.completedLessonIds]);

  return (
    <section className="page-section reveal-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <BookOpenIcon size={16} />
            <span>{t('academy.title')}</span>
          </span>
          <h1>{t('academy.tagline')}</h1>
          <p className="section-subtitle">
            Structured, practical digital safety lessons and real-life simulations designed for
            learning at your own pace.
          </p>
        </div>

        {!isAuthenticated ? (
          <div className="surface-card surface-card--blue" style={{ marginBottom: '1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ maxWidth: '40rem' }}>
                <h2 style={{ fontSize: '1.3rem', marginBottom: '0.4rem' }}>
                  Preview all modules or try a live demo
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>
                  {t('academy.guestNotice')}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <Link to="/academy/demo" className="btn btn--primary">
                  {t('academy.startDemo')}
                </Link>
                <Link to="/signup" state={{ from: '/academy' }} className="btn btn--secondary">
                  Create Free Account
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid-2" style={{ marginBottom: '1.75rem' }}>
            <div className="surface-card surface-card--green">
              <span className="pill" style={{ marginBottom: '0.5rem' }}>
                Overall Progress
              </span>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
                {completion.completedCount} of {completion.totalModules} modules completed ({completion.percentage}%)
              </h2>
              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={completion.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Academy completion progress"
                style={{ marginBottom: '0.85rem' }}
              >
                <div className="progress-fill" style={{ width: `${completion.percentage}%` }} />
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 0, fontSize: '0.92rem' }}>
                Completed lessons: {learningState.completedLessonIds.length} • Completed
                simulations: {learningState.completedSimulations.length}
              </p>
            </div>

            <div className="surface-card">
              <span className="pill" style={{ marginBottom: '0.5rem' }}>
                {continuation.heading}
              </span>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '0.35rem' }}>
                {continuation.module.title}
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Next: {continuation.lesson.title}
              </p>
              <Link to={continuation.route} className="btn btn--primary">
                <span>{continuation.ctaLabel}</span>
                <ArrowRightIcon size={17} />
              </Link>
            </div>
          </div>
        )}

        {isAuthenticated && recommended.length > 0 && (
          <div style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
              Recommended for you
            </h2>
            <div className="grid-3">
              {recommended.map((mod) => (
                <div key={mod.id} className="surface-card surface-card--tinted" style={{ padding: '1.15rem' }}>
                  <span className="pill" style={{ marginBottom: '0.45rem' }}>{mod.category}</span>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '0.35rem' }}>{mod.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                    {mod.estimatedMinutes} min • {mod.lessons.length} lessons
                  </p>
                  <Link to={`/academy/${mod.id}`} className="btn btn--secondary btn--sm">
                    Open Module
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        <div
          className="surface-card"
          style={{ marginBottom: '1.5rem', padding: '1rem 1.25rem' }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'flex-end' }}>
            <div className="form-field" style={{ flex: '1 1 15rem' }}>
              <label htmlFor="academy-search" className="form-label">
                Search modules
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="academy-search"
                  type="search"
                  className="form-input"
                  placeholder="Search UPI, OTP, QR, phishing..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ paddingLeft: '2.4rem' }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <SearchIcon size={17} />
                </span>
              </div>
            </div>

            <div className="form-field" style={{ minWidth: '12.5rem' }}>
              <SelectDropdown
                id="academy-category"
                label="Category"
                value={categoryFilter}
                onChange={setCategoryFilter}
                options={categories.map((cat) => ({
                  value: cat,
                  label: cat === 'all' ? 'All Categories' : cat,
                }))}
              />
            </div>

            {isAuthenticated && (
              <div className="form-field" style={{ minWidth: '12.5rem' }}>
                <SelectDropdown
                  id="academy-status"
                  label="Completion Status"
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={[
                    { value: 'all', label: 'All Modules' },
                    { value: 'incomplete', label: 'Incomplete' },
                    { value: 'completed', label: 'Completed' },
                  ]}
                />
              </div>
            )}
          </div>
        </div>

        {filteredModules.length === 0 ? (
          <EmptyState
            title="No matching modules found"
            description="Try clearing your search text or selecting All Categories."
            action={
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                  setStatusFilter('all');
                }}
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <div style={{ display: 'grid', gap: '1.15rem' }}>
            {filteredModules.map((mod) => {
              const modProgress = getModuleProgress(mod, learningState.completedLessonIds);
              return (
                <article key={mod.id} className="surface-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1 1 22rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
                        <span className="pill">Module {mod.order}</span>
                        <span className="pill">{mod.category}</span>
                        <span className="pill">{mod.estimatedMinutes} min</span>
                        {isAuthenticated && modProgress.isCompleted && (
                          <span className="pill pill--success">
                            <CheckCircleIcon size={14} />
                            <span>Completed</span>
                          </span>
                        )}
                      </div>
                      <h2 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>{mod.title}</h2>
                      <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                        {mod.description}
                      </p>
                      <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {mod.objectives.map((obj, idx) => (
                          <li key={idx}>{obj}</li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: '12.5rem' }}>
                      {isAuthenticated ? (
                        <>
                          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                            {modProgress.completedLessons} / {modProgress.totalLessons} lessons done
                          </div>
                          <Link to={`/academy/${mod.id}`} className="btn btn--primary">
                            {modProgress.isCompleted ? 'Review Module' : 'Open Module'}
                          </Link>
                          <Link to={`/academy/${mod.id}/simulation`} className="btn btn--secondary btn--sm">
                            Practice Simulation
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link to={`/academy/${mod.id}`} className="btn btn--primary">
                            Sign in for Full Module
                          </Link>
                          <Link to="/academy/demo" className="btn btn--secondary btn--sm">
                            Try Free Intro Demo
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Academy;
