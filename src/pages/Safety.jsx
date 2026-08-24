import { useState, useMemo } from "react";
import habits from "../data/habits";
import scenarios from "../data/scenarios";

export default function Safety({ user }) {
  // Retrieve currentUser session
  const [currentUser] = useState(() => {
    if (user) return user;
    const session = localStorage.getItem("wize-session");
    if (session) {
      try {
        return JSON.parse(session);
      } catch {
        return null;
      }
    }
    return null;
  });

  // Load progress from localStorage
  const [progress, setProgress] = useState(() => {
    if (!currentUser) return null;
    const key = `wize-progress-${currentUser.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // ignore
      }
    }
    return {
      userId: currentUser.id,
      assessmentScore: null,
      assessmentAnswers: {},
      modulesCompleted: [],
      checklistState: [],
      simulatorCompleted: false
    };
  });

  // Tab State: "checklist" or "quiz"
  const [activeTab, setActiveTab] = useState("checklist");

  // Checklist handler
  const handleChecklistChange = (habitId) => {
    if (!currentUser || !progress) return;
    const currentChecked = progress.checklistState || [];
    let nextChecked;
    if (currentChecked.includes(habitId)) {
      nextChecked = currentChecked.filter((id) => id !== habitId);
    } else {
      nextChecked = [...currentChecked, habitId];
    }

    const nextProgress = {
      ...progress,
      checklistState: nextChecked
    };

    setProgress(nextProgress);
    localStorage.setItem(`wize-progress-${currentUser.id}`, JSON.stringify(nextProgress));
  };

  // Compute Checklist score via useMemo
  const totalHabits = habits.length;
  const checkedHabits = progress ? (progress.checklistState || []).length : 0;
  const safetyScore = useMemo(() => {
    if (totalHabits === 0) return 0;
    return Math.round((checkedHabits / totalHabits) * 100);
  }, [checkedHabits, totalHabits]);

  // Quiz State
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { scenarioId: selectedIsRisky }
  const [quizFinished, setQuizFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const handleQuizAnswer = (isRiskySelected) => {
    const currentScenario = scenarios[currentScenarioIndex];
    const nextAnswers = {
      ...userAnswers,
      [currentScenario.id]: isRiskySelected
    };
    setUserAnswers(nextAnswers);

    if (currentScenarioIndex < scenarios.length - 1) {
      setCurrentScenarioIndex((idx) => idx + 1);
    } else {
      // Calculate score and finish
      let correctCount = 0;
      scenarios.forEach((s) => {
        const answer = nextAnswers[s.id];
        if (answer === s.isRisky) {
          correctCount++;
        }
      });
      const scorePercentage = Math.round((correctCount / scenarios.length) * 100);

      // Save to local storage progress
      if (currentUser && progress) {
        const nextProgress = {
          ...progress,
          assessmentScore: scorePercentage,
          assessmentAnswers: nextAnswers
        };
        setProgress(nextProgress);
        localStorage.setItem(`wize-progress-${currentUser.id}`, JSON.stringify(nextProgress));
      }
      setQuizFinished(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentScenarioIndex(0);
    setUserAnswers({});
    setQuizFinished(false);
    setReviewMode(false);
  };

  // Review mode filter
  const incorrectScenarios = useMemo(() => {
    return scenarios.filter((s) => {
      const answer = userAnswers[s.id];
      return answer !== s.isRisky;
    });
  }, [userAnswers]);

  return (
    <main className="safety-page" style={{ paddingTop: "80px", paddingBottom: "100px" }}>
      <section className="safety-hero" style={{ maxWidth: "800px", margin: "0 auto 40px auto", padding: "0 24px", textAlign: "center" }}>
        <p className="eyebrow">FINANCIAL SAFETY HUB</p>
        <h1 style={{ marginTop: "12px", marginBottom: "16px" }}>
          Confidence Begins With <span>Caution.</span>
        </h1>
        <p className="safety-description" style={{ color: "var(--text-secondary)", fontSize: "16px", maxWidth: "600px", margin: "0 auto" }}>
          Verify your safety habits, audit daily checklists, and evaluate your accuracy in spotting common payment scams.
        </p>

        {/* Tab Buttons */}
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "32px", borderBottom: "1px solid var(--border)", paddingBottom: "16px" }}>
          <button
            onClick={() => setActiveTab("checklist")}
            style={{
              background: activeTab === "checklist" ? "var(--blue)" : "transparent",
              color: activeTab === "checklist" ? "#fff" : "var(--text)",
              border: activeTab === "checklist" ? "none" : "1px solid var(--border)",
              borderRadius: "12px",
              padding: "12px 24px",
              fontWeight: "600",
              fontSize: "14px",
              transition: "all 0.2s"
            }}
          >
            📋 Daily Safety Checklist
          </button>
          <button
            onClick={() => setActiveTab("quiz")}
            style={{
              background: activeTab === "quiz" ? "var(--blue)" : "transparent",
              color: activeTab === "quiz" ? "#fff" : "var(--text)",
              border: activeTab === "quiz" ? "none" : "1px solid var(--border)",
              borderRadius: "12px",
              padding: "12px 24px",
              fontWeight: "600",
              fontSize: "14px",
              transition: "all 0.2s"
            }}
          >
            🕵️ Scam Spotter Quiz
          </button>
        </div>
      </section>

      {/* Main Content Area */}
      <section style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px" }}>
        
        {/* CHECKLIST TAB */}
        {activeTab === "checklist" && (
          <div className="glass-card" style={{ padding: "40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
              <div>
                <h2 style={{ fontSize: "20px", fontWeight: "600" }}>Daily Security Audit</h2>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "4px" }}>
                  Check off the habits you follow consistently.
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <span className="card-badge safe" style={{ background: safetyScore > 60 ? "var(--teal-soft)" : "var(--primary-soft)", color: safetyScore > 60 ? "var(--teal)" : "var(--primary)", fontSize: "13px", fontWeight: "700" }}>
                  {safetyScore}% SECURE
                </span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {habits.map((habit) => {
                const isChecked = progress ? (progress.checklistState || []).includes(habit.id) : false;
                return (
                  <label
                    key={habit.id}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "16px",
                      padding: "20px",
                      borderRadius: "12px",
                      border: isChecked ? "1px solid var(--blue)" : "1px solid var(--border)",
                      background: isChecked ? "var(--blue-soft)" : "var(--surface)",
                      cursor: "pointer",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleChecklistChange(habit.id)}
                      style={{
                        marginTop: "4px",
                        width: "18px",
                        height: "18px",
                        accentColor: "var(--blue)"
                      }}
                    />
                    <span style={{ fontSize: "14px", color: "var(--text)", lineHeight: "1.4", fontWeight: isChecked ? "600" : "400" }}>
                      {habit.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* QUIZ TAB */}
        {activeTab === "quiz" && (
          <div className="glass-card" style={{ padding: "40px" }}>
            
            {/* Quiz Progress Status */}
            {!quizFinished && (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <span style={{ fontSize: "11px", fontWeight: "700", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
                  SCENARIO {currentScenarioIndex + 1} OF {scenarios.length}
                </span>
                <span style={{ fontSize: "11px", fontWeight: "700", fontFamily: "var(--font-mono)", color: "var(--accent)" }}>
                  {scenarios[currentScenarioIndex].type.toUpperCase()}
                </span>
              </div>
            )}

            {/* Scenario Card */}
            {!quizFinished ? (
              <div>
                <div style={{ background: "var(--surface-soft)", border: "1px solid var(--border)", borderRadius: "16px", padding: "28px", marginBottom: "32px" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "12px" }}>
                    {scenarios[currentScenarioIndex].title}
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--text)", lineHeight: "1.6" }}>
                    {scenarios[currentScenarioIndex].scenarioText}
                  </p>
                </div>

                <div style={{ display: "flex", gap: "16px" }}>
                  <button
                    onClick={() => handleQuizAnswer(false)}
                    style={{
                      flex: 1,
                      padding: "16px",
                      background: "var(--teal-soft)",
                      color: "var(--teal)",
                      border: "1px solid var(--teal)",
                      borderRadius: "12px",
                      fontWeight: "600",
                      fontSize: "15px"
                    }}
                  >
                    🟢 Mark as Safe
                  </button>
                  <button
                    onClick={() => handleQuizAnswer(true)}
                    style={{
                      flex: 1,
                      padding: "16px",
                      background: "rgba(239, 68, 68, 0.08)",
                      color: "#ef4444",
                      border: "1px solid #ef4444",
                      borderRadius: "12px",
                      fontWeight: "600",
                      fontSize: "15px"
                    }}
                  >
                    🔴 Mark as Risky
                  </button>
                </div>
              </div>
            ) : (
              /* RESULTS SUMMARY */
              <div style={{ textAlign: "center" }}>
                <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "var(--blue-soft)", color: "var(--blue)", fontSize: "36px", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
                  📊
                </div>
                
                {/* Accuracy Calculation */}
                {(() => {
                  let correct = 0;
                  scenarios.forEach((s) => {
                    if (userAnswers[s.id] === s.isRisky) correct++;
                  });
                  const accuracy = Math.round((correct / scenarios.length) * 100);
                  
                  return (
                    <>
                      <h2 style={{ fontSize: "24px", fontWeight: "600", marginBottom: "8px" }}>Assessment Complete</h2>
                      <p style={{ fontSize: "15px", color: "var(--text-secondary)", marginBottom: "32px" }}>
                        You scored <strong>{correct} out of {scenarios.length}</strong> correct ({accuracy}% Accuracy).
                      </p>
                    </>
                  );
                })()}

                {/* REVIEW MODE CONTAINER */}
                {reviewMode ? (
                  <div style={{ textAlign: "left", marginTop: "32px", borderTop: "1px solid var(--border)", paddingTop: "32px" }}>
                    <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "24px", color: "#ef4444" }}>Incorrect Answers Review</h3>
                    
                    {incorrectScenarios.length === 0 ? (
                      <p style={{ color: "var(--teal)", fontWeight: "600" }}>✓ Perfect score! You got everything right.</p>
                    ) : (
                      <div style={{ display: "flex", flexxDirection: "column", gap: "20px" }}>
                        {incorrectScenarios.map((s) => (
                          <div key={s.id} style={{ border: "1px solid var(--border)", borderRadius: "12px", padding: "20px", background: "var(--surface)" }}>
                            <strong style={{ fontSize: "14px", color: "var(--text-secondary)", textTransform: "uppercase" }}>{s.type}</strong>
                            <h4 style={{ fontSize: "16px", fontWeight: "600", marginTop: "4px", marginBottom: "8px" }}>{s.title}</h4>
                            <p style={{ fontSize: "13px", color: "var(--text)", marginBottom: "12px", fontStyle: "italic" }}>
                              "{s.scenarioText}"
                            </p>
                            <div style={{ background: "var(--surface-soft)", padding: "12px", borderRadius: "8px", borderLeft: "4px solid var(--primary)" }}>
                              <p style={{ fontSize: "12px", color: "var(--text)", lineHeight: "1.4" }}>
                                <strong>Explanation:</strong> {s.explanation}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <button
                      onClick={() => setReviewMode(false)}
                      style={{ marginTop: "24px", background: "transparent", border: "1px solid var(--border)", color: "var(--text)", borderRadius: "12px", padding: "12px 20px", fontWeight: "600" }}
                    >
                      Hide Review
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
                    <button
                      onClick={handleResetQuiz}
                      style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--text)", borderRadius: "12px", padding: "16px 24px", fontWeight: "600" }}
                    >
                      Retake Quiz
                    </button>
                    {incorrectScenarios.length > 0 && (
                      <button
                        onClick={() => setReviewMode(true)}
                        style={{ background: "var(--blue)", border: "none", color: "#fff", borderRadius: "12px", padding: "16px 24px", fontWeight: "600" }}
                      >
                        Review Mistakes ({incorrectScenarios.length})
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>
        )}

      </section>
    </main>
  );
}