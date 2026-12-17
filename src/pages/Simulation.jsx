import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ACADEMY_MODULES } from '../data/modules.js';
import { getSimulationById } from '../data/simulations.js';
import { completeSimulation } from '../store/learningSlice.js';
import { addActivityRecord } from '../store/activitySlice.js';
import { selectLearningState } from '../store/selectors.js';
import { useToast } from '../components/common/ToastContext.jsx';
import { SimulationRunner } from '../components/academy/SimulationRunner.jsx';
import { CheckCircleIcon } from '../components/common/Icons.jsx';

export function Simulation() {
  const { moduleId } = useParams();
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const learningState = useSelector(selectLearningState);

  const moduleObj = ACADEMY_MODULES.find((m) => m.id === moduleId);
  const simulation = moduleObj ? getSimulationById(moduleObj.simulationId) : null;

  if (!moduleObj || !simulation) {
    return (
      <section className="page-section">
        <div className="container" style={{ maxWidth: '42rem' }}>
          <div className="surface-card">
            <h1>Simulation not found</h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Please return to Wize Academy to select an available module simulation.
            </p>
            <Link to="/academy" className="btn btn--primary">
              Back to Wize Academy
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const isCompleted = learningState.completedSimulations.includes(simulation.id);

  const handleComplete = (outcome) => {
    const alreadyDone = learningState.completedSimulations.includes(simulation.id);
    dispatch(completeSimulation({ simulationId: simulation.id, outcome }));
    if (!alreadyDone) {
      dispatch(
        addActivityRecord({
          type: 'simulation',
          title: `Practised ${simulation.title}`,
          detail: `Module: ${moduleObj.title}`,
        })
      );
      showToast('Simulation practice saved to your learning history.');
    }
  };

  return (
    <section className="page-section reveal-section">
      <div className="container" style={{ maxWidth: '50rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <Link to={`/academy/${moduleObj.id}`} className="btn btn--ghost btn--sm">
            ← Return to {moduleObj.title}
          </Link>
          <Link to="/academy" className="btn btn--secondary btn--sm">
            All Academy Modules
          </Link>
        </div>

        <div className="surface-card">
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
            <span className="pill">Practice Simulation</span>
            {isCompleted && (
              <span className="pill pill--success">
                <CheckCircleIcon size={14} />
                <span>Practised</span>
              </span>
            )}
          </div>

          <h1>{simulation.title}</h1>
          <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
            {simulation.subtitle}
          </p>

          <div className="status-banner status-banner--info" style={{ marginBottom: '1.25rem' }}>
            <span>{simulation.disclaimer}</span>
          </div>

          <SimulationRunner
            simulation={simulation}
            onComplete={handleComplete}
          />
        </div>
      </div>
    </section>
  );
}

export default Simulation;
