import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion, useScroll, useTransform } from 'motion/react';
import { useAuth } from '../hooks/useAuth.js';
import { useAccessibility } from '../hooks/useAccessibility.js';
import { useAssistant } from '../context/AssistantContext.jsx';
import { PhoneScamMockup } from '../components/home/PhoneScamMockup.jsx';
import {
  selectLearningState,
  selectModuleCompletion,
  selectRecentActivity,
  selectScans,
} from '../store/selectors.js';
import {
  getRecommendedContinuation,
  getRecommendedModulesForUser,
} from '../utils/recommendations.js';
import { getFirstName } from '../utils/validation.js';
import { ACADEMY_MODULES } from '../data/modules.js';
import { getGuestQuotaStatus } from '../services/shieldService.js';
import {
  ArrowRightIcon,
  BookOpenIcon,
  LifeBuoyIcon,
  MessageCircleIcon,
  ShieldIcon,
} from '../components/common/Icons.jsx';

function KineticStoryChapter({
  badgeWord,
  tone = 'mint',
  pillText,
  heading,
  subHeading,
  description,
  highlightNote,
  ctaTo,
  ctaLabel,
  secondaryTo,
  secondaryLabel,
  phoneVariant,
}) {
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const phoneY = useTransform(scrollYProgress, [0, 0.5, 1], [64, 0, -40]);
  const phoneScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.92, 1, 0.96]);
  const copyY = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -20]);

  return (
    <section
      ref={stageRef}
      className={`tara-chapter tara-chapter--${tone}`}
    >
      <div className="tara-chapter__sticky">
        <div className="container">
          <div className="tara-chapter__kicker">
            <span className="tara-kinetic-heading">{badgeWord}</span>
          </div>

          <div className="split-grid">
            <motion.div style={{ y: copyY }} className="tara-chapter__copy">
              {pillText && (
                <span
                  className="pill"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {pillText}
                </span>
              )}
              <h2 className="tara-chapter__title">{heading}</h2>
              {subHeading && (
                <p style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.45rem' }}>
                  {subHeading}
                </p>
              )}
              <p className="tara-chapter__desc">{description}</p>
              {highlightNote && (
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  {highlightNote}
                </p>
              )}
              <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
                <Link to={ctaTo} className="btn btn--primary">
                  {ctaLabel}
                  <ArrowRightIcon size={17} />
                </Link>
                {secondaryTo && secondaryLabel && (
                  <Link to={secondaryTo} className="btn btn--secondary">
                    {secondaryLabel}
                  </Link>
                )}
              </div>
            </motion.div>

            <motion.div style={{ y: phoneY, scale: phoneScale }}>
              <PhoneScamMockup variant={phoneVariant} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GuestHome() {
  const { t } = useAccessibility();
  const { openAssistant } = useAssistant();
  const navigate = useNavigate();
  const guestQuota = getGuestQuotaStatus();

  return (
    <>
      {/* 1. Opening Screen — Pure Tara minimal hero + floating angled scam phone */}
      <section className="tara-hero">
        <div className="container split-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="tara-hero__title">
              {t('home.heroHeading')}
            </h1>
            <p className="tara-hero__subtitle">
              {t('home.heroDescription')} {t('home.heroSupporting')}
            </p>
            <div className="tara-pill-cta">
              <Link to="/shield" className="tara-pill-cta__link">
                {t('home.ctaShield')}
              </Link>
              <Link to="/signup" className="btn btn--primary">
                {t('home.ctaStart')}
              </Link>
            </div>
            <p className="tara-hero__footnote">
              Scroll to see how real payment scams work &rarr;
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36, rotate: -5 }}
            animate={{ opacity: 1, y: [0, -10, 0], rotate: [-3.5, -2, -3.5] }}
            transition={{
              opacity: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <PhoneScamMockup variant="upi" />
          </motion.div>
        </div>
      </section>

      {/* 2. Scroll Story Chapter 1 — PAUSE (Mint stage + Fake KYC SMS scam phone) */}
      <KineticStoryChapter
        badgeWord="PAUSE"
        tone="mint"
        pillText="10 Scam Categories • Highlights risky phrases in plain text"
        heading="Mujhe ek suspicious message aaya hai."
        subHeading="Pehle samjho, phir bharosa karo."
        description={`Check suspicious forwards, fake KYC deadlines, or urgent links before tapping anything. Guests get ${guestQuota.limit} free checks (${guestQuota.remaining} remaining).`}
        highlightNote="Never opens links • Privacy-first local rules"
        ctaTo="/shield"
        ctaLabel="Open Wize Shield"
        phoneVariant="kyc"
      />

      {/* 3. Scroll Story Chapter 2 — PRACTISE (Blush stage + QR Refund scam phone) */}
      <KineticStoryChapter
        badgeWord="PRACTISE"
        tone="blush"
        pillText="UPI Pay vs Receive • Receiving money = 0 PINs needed"
        heading="Mujhe digital payments samajhne hain."
        subHeading="Seekhiye apni raftaar se."
        description={`Learn UPI IDs, OTP safety, and QR code rules through ${ACADEMY_MODULES.length} calm, interactive modules and 6 real-world simulations.`}
        highlightNote="7 step-by-step modules • Zero game gimmicks"
        ctaTo="/academy/demo"
        ctaLabel="Try Free Demo Lesson"
        secondaryTo="/academy"
        secondaryLabel="Explore Academy"
        phoneVariant="qr"
      />

      {/* 4. "How can we help you today?" — Elevated White Cards Row */}
      <section className="tara-how-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: '2.5rem', textAlign: 'center' }}
          >
            <h2 className="tara-how-title">{t('home.helpTitle')}</h2>
          </motion.div>

          <div className="tara-how-row">
            <motion.div
              className="tara-how-card"
              role="link"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
              onClick={() => navigate('/academy')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate('/academy');
                }
              }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <span className="tara-how-badge">
                <BookOpenIcon size={22} />
              </span>
              <h3>Wize Academy</h3>
              <p>
                7 structured modules &amp; 6 realistic simulations with saved learning progress.
              </p>
            </motion.div>

            <motion.div
              className="tara-how-card"
              role="link"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
              onClick={() => navigate('/shield')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate('/shield');
                }
              }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              <span className="tara-how-badge tara-how-badge--peach">
                <ShieldIcon size={22} />
              </span>
              <h3>Wize Shield</h3>
              <p>
                Instant rule-based analysis for SMS, WhatsApp forwards, and payment requests.
              </p>
            </motion.div>

            <motion.div
              className="tara-how-card"
              role="button"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
              onClick={() => openAssistant({ section: 'home' })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openAssistant({ section: 'home' });
                }
              }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.19 }}
            >
              <span className="tara-how-badge">
                <MessageCircleIcon size={22} />
              </span>
              <h3>Wize Saathi</h3>
              <p>
                Voice and text guidance whenever you want quick, non-judgmental clarity.
              </p>
            </motion.div>

            <motion.div
              className="tara-how-card"
              role="link"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
              onClick={() => navigate('/help')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate('/help');
                }
              }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.26 }}
            >
              <span className="tara-how-badge tara-how-badge--peach">
                <LifeBuoyIcon size={22} />
              </span>
              <h3>Wize Help</h3>
              <p>
                Always-public Helpline 1930 &amp; cybercrime.gov.in emergency steps.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

function RegisteredHome() {
  const { user } = useAuth();
  const { t } = useAccessibility();
  const { openAssistant } = useAssistant();
  const navigate = useNavigate();

  const learningState = useSelector(selectLearningState);
  const completion = useSelector(selectModuleCompletion);
  const scans = useSelector(selectScans);
  const recentActivity = useSelector(selectRecentActivity);

  const continuation = getRecommendedContinuation(learningState, user?.learningGoals);
  const recommendedModules = getRecommendedModulesForUser(
    learningState,
    user?.learningGoals,
    scans
  );

  return (
    <section className="tara-registered-home reveal-section">
      <div className="container">
        <header className="tara-reg-header">
          <div>
            <h1 className="tara-reg-title">
              {t('home.greetingPrefix')}, {getFirstName(user?.fullName)}.
            </h1>
            <p className="tara-reg-subtitle">{t('home.greetingSub')}</p>
          </div>
          <div className="tara-reg-stats">
            <span className="pill">
              Academy Progress: {completion.completedCount} / {completion.totalModules} modules ({completion.percentage}%)
            </span>
            <span className="pill">Saved Shield Checks: {scans.length}</span>
          </div>
        </header>

        <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div className="tara-how-card" style={{ minHeight: 'auto', padding: '2rem' }}>
            <span className="tara-how-badge">
              <BookOpenIcon size={22} />
            </span>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {continuation.heading}
            </div>
            <h2 style={{ fontSize: '1.45rem', marginBottom: '0.25rem' }}>
              {continuation.module.title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Next lesson: {continuation.lesson.title}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap', marginTop: 'auto' }}>
              <Link to={continuation.route} className="btn btn--primary">
                <span>{continuation.ctaLabel}</span>
                <ArrowRightIcon size={17} />
              </Link>
              <Link to="/academy" className="btn btn--ghost btn--sm">
                All Modules
              </Link>
            </div>
          </div>

          <div className="tara-how-card" style={{ minHeight: 'auto', padding: '2rem' }}>
            <span className="tara-how-badge tara-how-badge--peach">
              <ShieldIcon size={22} />
            </span>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Unlimited Local Checks
            </div>
            <h2 style={{ fontSize: '1.45rem', marginBottom: '0.25rem' }}>
              Wize Shield
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Paste any SMS, WhatsApp forward, or payment link to spot scam indicators immediately.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap', marginTop: 'auto' }}>
              <Link to="/shield" className="btn btn--primary">
                <ShieldIcon size={17} />
                <span>Open Wize Shield</span>
              </Link>
              <Link to="/account/history" className="btn btn--ghost btn--sm">
                View History
              </Link>
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>
              Recommended Safety Topics
            </h2>
            <div className="tara-clean-list">
              {recommendedModules.map((mod) => (
                <div key={mod.id} className="tara-clean-list__item">
                  <div>
                    <div style={{ fontWeight: 600 }}>{mod.title}</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {mod.category} &bull; {mod.estimatedMinutes} min
                    </div>
                  </div>
                  <Link to={`/academy/${mod.id}`} className="btn btn--secondary btn--sm">
                    Open
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>Recent Activity</h2>
            {recentActivity.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>
                No activity logged yet. Complete a lesson or check a message in Shield to build your timeline.
              </p>
            ) : (
              <div className="tara-clean-list" style={{ marginBottom: '1.25rem' }}>
                {recentActivity.slice(0, 4).map((act) => (
                  <div key={act.id} className="tara-clean-list__item">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.93rem' }}>{act.title}</div>
                      {act.detail && (
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                          {act.detail}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <RegisteredHome /> : <GuestHome />;
}

export default Home;
