import { useEffect } from "react";
import { Link } from "react-router-dom";
import { topics } from "../data/topics";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // 1. Hero text fade-in and slide-up on mount
    gsap.fromTo(
      ".hero-copy > *",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" }
    );

    // 2. Hero dashboard visual floating glass cards entry
    gsap.fromTo(
      ".hero-visual-dashboard .glass-card",
      { opacity: 0, scale: 0.92, y: 35 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.4)" }
    );

    // 3. Stats container scroll-driven entry
    gsap.fromTo(
      ".stats",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".stats",
          start: "top 92%",
          toggleActions: "play none none none"
        }
      }
    );

    // 4. Feature cards staggered scroll-driven entry
    gsap.fromTo(
      ".feature-card",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".features",
          start: "top 85%",
          toggleActions: "play none none none"
        }
      }
    );

    // 5. Timeline journey items slide-in on scroll
    gsap.fromTo(
      ".timeline-item",
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".timeline-container",
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );

    // 6. Topics preview left column scroll-driven entry
    gsap.fromTo(
      ".topics-preview > div:first-child",
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".topics-preview",
          start: "top 85%",
          toggleActions: "play none none none"
        }
      }
    );

    // 7. Topics preview right column rows staggered entry
    gsap.fromTo(
      ".preview-topic",
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".preview-topic-list",
          start: "top 85%",
          toggleActions: "play none none none"
        }
      }
    );

    // Cleanup triggers on component unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const handleTopicMouseEnter = (index) => {
    // Animate current hovered item
    gsap.to(`.preview-topic:nth-child(${index + 1})`, {
      x: 10,
      duration: 0.35,
      ease: "power2.out"
    });
    // Animate arrow of hovered item
    gsap.to(`.preview-topic:nth-child(${index + 1}) .preview-topic-arrow`, {
      x: 8,
      color: "var(--primary)",
      duration: 0.35,
      ease: "power2.out"
    });
    // Dim all other items
    gsap.to(`.preview-topic:not(:nth-child(${index + 1}))`, {
      opacity: 0.3,
      duration: 0.35,
      ease: "power2.out"
    });
  };

  const handleTopicMouseLeave = () => {
    // Reset all items
    gsap.to(".preview-topic", {
      x: 0,
      opacity: 1,
      duration: 0.35,
      ease: "power2.out"
    });
    gsap.to(".preview-topic-arrow", {
      x: 0,
      color: "var(--text-secondary)",
      duration: 0.35,
      ease: "power2.out"
    });
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-container">

          <div className="hero-copy">
            <p className="eyebrow">
              YOUR GUIDE TO DIGITAL FINANCIAL SAFETY
            </p>

            <h1>
              Learn Smart.
              <br />
              Pay Safe.
              <br />
              Stay <em>Wize.</em>
            </h1>

            <p className="hero-description">
              Wize helps you understand digital payments, avoid scams, and build smart financial habits through simple lessons and sandbox practices.
            </p>

            <div className="hero-buttons">
              <Link to="/learn" className="primary-btn">
                Start learning
                <span>→</span>
              </Link>
            </div>

            <div className="trust-row">
              <div className="avatar-stack">
                <span>🛡️</span>
                <span>🔒</span>
                <span>✦</span>
              </div>

              <p>
                Built for confident digital learning
                <b> ♥</b>
              </p>
            </div>
          </div>

          <div className="hero-visual-dashboard">
            <div className="glass-card safety-rating-card">
              <span className="card-badge safe">SAFE</span>
              <p className="card-label">YOUR SECURITY STATUS</p>
              <h3 className="card-value">98%</h3>
              <p className="card-desc">Excellent habit score. Keep it up.</p>
            </div>
            
            <div className="glass-card scam-alert-card">
              <span className="card-badge risk">ALERT</span>
              <p className="card-label">SCAM DETECTION</p>
              <h4 className="card-title">Phishing SMS Blocked</h4>
              <p className="card-desc">Source: Unknown UPI link</p>
            </div>
            
            <div className="glass-card simulator-status-card">
              <span className="card-badge active">PRACTICE</span>
              <p className="card-label">SIMULATOR SANDBOX</p>
              <div className="simulator-amount">
                <span>₹5,000</span>
                <small>UPI Sandbox</small>
              </div>
              <p className="card-desc">Ready to test safe payment steps.</p>
            </div>
            
            <div className="hero-visual-backdrop"></div>
          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats">
        <div>
          <strong>50K+</strong>
          <span>Happy learners</span>
        </div>

        <div>
          <strong>25+</strong>
          <span>Interactive lessons</span>
        </div>

        <div>
          <strong>100%</strong>
          <span>Safety focused</span>
        </div>

        <div>
          <strong>4.9/5</strong>
          <span>Learner rating</span>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHY WIZE</p>

            <h2>
              Simple learning.
              <br />
              Smarter decisions.
            </h2>
          </div>

          <p>
            Learn the important ideas behind digital payments through clear, practical, and easy-to-understand lessons.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-number">01</span>
            <div className="feature-icon">◎</div>
            <h3>Learn</h3>
            <p>Understand digital payments without confusing technical jargon.</p>
          </article>

          <article className="feature-card">
            <span className="feature-number">02</span>
            <div className="feature-icon">◈</div>
            <h3>Stay Safe</h3>
            <p>Recognise common mistakes, fraud patterns, and risky payment situations.</p>
          </article>

          <article className="feature-card">
            <span className="feature-number">03</span>
            <div className="feature-icon">◉</div>
            <h3>Build Confidence</h3>
            <p>Practice what you learn in a sandbox and make secure decisions before you pay.</p>
          </article>
        </div>
      </section>

      {/* NEW SECTION: JOURNEY TIMELINE */}
      <section className="timeline-section">
        <div className="section-heading" style={{ marginBottom: "64px" }}>
          <div>
            <p className="eyebrow">YOUR JOURNEY</p>
            <h2>How Wize works.</h2>
          </div>
          <p>
            Follow our five-step path to master digital payment concepts, practice transactions safely, and secure your financial accounts.
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          <article className="timeline-item">
            <span className="timeline-number">01</span>
            <div className="timeline-content">
              <h3>Create Secure Profile</h3>
              <p>Sign up in seconds to set up your mock session. Your progress is stored locally on your device for absolute privacy.</p>
            </div>
          </article>

          <article className="timeline-item">
            <span className="timeline-number">02</span>
            <div className="timeline-content">
              <h3>Learn Key Concepts</h3>
              <p>Explore plain-language glossary terms to understand definitions of UPI IDs, 2FA codes, CVVs, and QR scanners.</p>
            </div>
          </article>

          <article className="timeline-item">
            <span className="timeline-number">03</span>
            <div className="timeline-content">
              <h3>Simulate Transactions</h3>
              <p>Practice sending money in a risk-free, guided sandboxed simulator equipped with contextual safety alerts.</p>
            </div>
          </article>

          <article className="timeline-item">
            <span className="timeline-number">04</span>
            <div className="timeline-content">
              <h3>Spot Red Flags</h3>
              <p>Evaluate your ability to identify scam traps like fraudulent links, spoof bank SMS, and fake QR payment claims.</p>
            </div>
          </article>

          <article className="timeline-item">
            <span className="timeline-number">05</span>
            <div className="timeline-content">
              <h3>Audit Safety Checklist</h3>
              <p>Tick off daily security habits to compute and increase your Safety Rating score, reinforcing lifelong secure habits.</p>
            </div>
          </article>
        </div>
      </section>

      {/* TOPICS PREVIEW SECTION */}
      <section className="topics-preview">
        <div>
          <p className="eyebrow">
            START LEARNING
          </p>

          <h2>
            Understand the things you use every day.
          </h2>

          <p>
            Start with four essential topics designed for everyday digital payments.
          </p>

          <Link to="/learn" className="primary-btn">
            View all lessons
            <span>→</span>
          </Link>
        </div>

        <div className="preview-topic-list">
          {topics.map((topic, index) => (
            <Link
              className="preview-topic"
              to={`/learn/${topic.id}`}
              key={topic.id}
              onMouseEnter={() => handleTopicMouseEnter(index)}
              onMouseLeave={handleTopicMouseLeave}
            >
              <span>{topic.number}</span>

              <div>
                <strong>{topic.title}</strong>
                <small>{topic.short}</small>
              </div>

              <span className="preview-topic-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}