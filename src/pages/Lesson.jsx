import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ACADEMY_MODULES } from '../data/modules.js';
import { completeLesson, markLessonVisited } from '../store/learningSlice.js';
import { addActivityRecord } from '../store/activitySlice.js';
import { selectLearningState } from '../store/selectors.js';
import { useToast } from '../components/common/ToastContext.jsx';
import { Button } from '../components/common/Button.jsx';
import { CheckCircleIcon } from '../components/common/Icons.jsx';

export function Lesson() {
  const { moduleId, lessonId } = useParams();
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const learningState = useSelector(selectLearningState);

  const moduleObj = ACADEMY_MODULES.find((m) => m.id === moduleId);
  const lessonIndex = moduleObj
    ? moduleObj.lessons.findIndex((l) => l.id === lessonId)
    : -1;
  const lesson = lessonIndex >= 0 ? moduleObj.lessons[lessonIndex] : null;

  const [selectedOptionId, setSelectedOptionId] = useState(null);

  useEffect(() => {
    setSelectedOptionId(null);
    if (moduleObj && lesson) {
      dispatch(markLessonVisited({ moduleId: moduleObj.id, lessonId: lesson.id }));
    }
  }, [dispatch, moduleObj, lesson]);

  if (!moduleObj || !lesson) {
    return (
      <section className="page-section">
        <div className="container" style={{ maxWidth: '42rem' }}>
          <div className="surface-card">
            <h1>Lesson not found</h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              We could not locate that lesson. Return to Wize Academy to choose a valid module.
            </p>
            <Link to="/academy" className="btn btn--primary">
              Back to Wize Academy
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const isCompleted = learningState.completedLessonIds.includes(lesson.id);
  const selectedOption = lesson.decision.options.find((opt) => opt.id === selectedOptionId);
  const nextLesson = moduleObj.lessons[lessonIndex + 1] || null;

  const handleCompleteLesson = () => {
    const alreadyDone = learningState.completedLessonIds.includes(lesson.id);
    const moduleLessonIds = moduleObj.lessons.map((l) => l.id);

    dispatch(
      completeLesson({
        moduleId: moduleObj.id,
        lessonId: lesson.id,
        moduleLessonIds,
        assessmentOutcome: selectedOption?.isCorrect ? 'understood' : 'reviewed',
      })
    );

    if (!alreadyDone) {
      dispatch(
        addActivityRecord({
          type: 'lesson',
          title: `Completed lesson: ${lesson.title}`,
          detail: `Module: ${moduleObj.title}`,
        })
      );
      showToast('Ek aur kadam samajhdari ki taraf. Lesson progress saved!');
    } else {
      showToast('Lesson reviewed.');
    }
  };

  return (
    <section className="page-section reveal-section">
      <div className="container" style={{ maxWidth: '48rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <Link to={`/academy/${moduleObj.id}`} className="btn btn--ghost btn--sm">
            ← {moduleObj.title}
          </Link>
          <span className="pill">
            Lesson {lessonIndex + 1} of {moduleObj.lessons.length}
          </span>
        </div>

        <article className="surface-card">
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
            <span className="pill">{moduleObj.category}</span>
            <span className="pill">{lesson.estimatedMinutes} min</span>
            {isCompleted && (
              <span className="pill pill--success">
                <CheckCircleIcon size={14} />
                <span>Completed</span>
              </span>
            )}
          </div>

          <h1>{lesson.title}</h1>

          <section style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.15rem' }}>1. Understand the concept</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>{lesson.concept}</p>
          </section>

          <section
            className="surface-card surface-card--tinted"
            style={{ marginBottom: '1.5rem', padding: '1.1rem' }}
          >
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>
              2. Real-life example: {lesson.example.title}
            </h2>
            <p style={{ marginBottom: 0 }}>{lesson.example.story}</p>
          </section>

          <section style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>
              3. Make a decision
            </h2>
            <p style={{ fontWeight: 600, marginBottom: '0.85rem' }}>{lesson.decision.prompt}</p>

            <div style={{ display: 'grid', gap: '0.6rem' }}>
              {lesson.decision.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`btn ${selectedOptionId === opt.id ? 'btn--primary' : 'btn--secondary'}`}
                  style={{ justifyContent: 'flex-start', textAlign: 'left', height: 'auto', padding: '0.75rem 1rem' }}
                  onClick={() => setSelectedOptionId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {selectedOption && (
              <div
                className={`status-banner ${
                  selectedOption.isCorrect ? 'status-banner--success' : 'status-banner--warning'
                }`}
                style={{ marginTop: '1rem' }}
                role="status"
              >
                <span>{selectedOption.feedback}</span>
              </div>
            )}
          </section>

          <section
            className="surface-card surface-card--green"
            style={{ padding: '1.1rem', marginBottom: '1.5rem' }}
          >
            <h2 style={{ fontSize: '1.12rem', marginBottom: '0.35rem' }}>
              4. Safety advice to remember
            </h2>
            <p style={{ marginBottom: 0 }}>{lesson.advice}</p>
          </section>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Button
              variant="primary"
              onClick={handleCompleteLesson}
            >
              <CheckCircleIcon size={18} />
              <span>{isCompleted ? 'Completed (Save Review)' : 'Mark Lesson Complete'}</span>
            </Button>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {nextLesson ? (
                <Link
                  to={`/academy/${moduleObj.id}/lesson/${nextLesson.id}`}
                  className="btn btn--secondary"
                >
                  Next Lesson →
                </Link>
              ) : (
                <Link
                  to={`/academy/${moduleObj.id}/simulation`}
                  className="btn btn--secondary"
                >
                  Practice Simulation →
                </Link>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Lesson;
