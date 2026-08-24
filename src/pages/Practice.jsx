import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useCountdown from "../hooks/useCountdown";

function Practice({ user }) {
  const navigate = useNavigate();

  // Dynamic session lookup in case prop is not passed yet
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

  const [step, setStep] = useState(1); // Steps 1 to 4
  const [amount, setAmount] = useState("");
  const [upiId, setUpiId] = useState("");
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});

  // Countdown timer for Step 3 (OTP verification)
  const [countdown, setCountdown] = useCountdown(0);

  // Trigger countdown when entering step 3
  useEffect(() => {
    if (step === 3) {
      setCountdown(30); // 30-second timer
    }
  }, [step, setCountdown]);

  // Handle Amount validation and submission
  const handleAmountSubmit = (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      setErrors({ amount: "Please enter a valid amount greater than 0." });
    } else if (parsedAmount > 10000) {
      setErrors({ amount: "Maximum sandbox limit is ₹10,000 for safety demonstration." });
    } else {
      setErrors({});
      setStep(2);
    }
  };

  // Handle UPI validation and submission
  const handleUpiSubmit = (e) => {
    e.preventDefault();
    // Basic UPI validation: username@bank
    const upiPattern = /^[a-zA-Z0-9.\-_]+@[a-zA-Z0-9]+$/;
    if (!upiId || !upiPattern.test(upiId)) {
      setErrors({ upiId: "Please enter a valid UPI ID (e.g. name@bank)." });
    } else {
      setErrors({});
      setStep(3);
    }
  };

  // Handle OTP validation and submission
  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6 || isNaN(Number(otp))) {
      setErrors({ otp: "Please enter a valid 6-digit OTP code." });
    } else {
      setErrors({});
      // Update progress in localStorage
      if (currentUser) {
        const key = `wize-progress-${currentUser.id}`;
        const savedProgress = localStorage.getItem(key);
        let progress = {
          userId: currentUser.id,
          assessmentScore: null,
          assessmentAnswers: {},
          modulesCompleted: [],
          checklistState: [],
          simulatorCompleted: false
        };
        if (savedProgress) {
          try {
            progress = JSON.parse(savedProgress);
          } catch {
            // ignore
          }
        }
        progress.simulatorCompleted = true;
        localStorage.setItem(key, JSON.stringify(progress));
      }
      setStep(4);
    }
  };

  // Resend OTP handler
  const handleResendOtp = () => {
    setCountdown(30);
    setOtp("");
    setErrors({});
  };

  // Step render helper
  return (
    <main className="practice-page" style={{ paddingTop: "80px", paddingBottom: "100px" }}>
      <div className="practice-content" style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px" }}>
        <p className="eyebrow" style={{ textAlign: "center" }}>INTERACTIVE SANDBOX</p>
        <h1 className="practice-title" style={{ textAlign: "center", marginTop: "12px", marginBottom: "48px" }}>
          Payment Flow <span>Simulator.</span>
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "32px" }} className="simulator-grid">
          
          {/* Main Simulator Card */}
          <div className="glass-card" style={{ padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            
            {/* Step Indicators */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "32px" }}>
              {[1, 2, 3, 4].map((s) => (
                <div 
                  key={s} 
                  style={{ 
                    flex: 1, 
                    height: "4px", 
                    borderRadius: "2px", 
                    background: s <= step ? "var(--blue)" : "var(--border)",
                    transition: "background 0.3s ease"
                  }} 
                />
              ))}
            </div>

            {/* Step 1: Amount Form */}
            {step === 1 && (
              <form onSubmit={handleAmountSubmit}>
                <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "8px" }}>1. Enter amount to pay</h2>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "24px" }}>
                  Specify the amount you want to simulate sending.
                </p>

                <div className="form-group" style={{ marginBottom: "24px" }}>
                  <label htmlFor="amount" style={{ display: "block", fontSize: "11px", fontWeight: "700", fontFamily: "var(--font-mono)", marginBottom: "8px", color: "var(--text-secondary)" }}>
                    AMOUNT (INR)
                  </label>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontWeight: "600", color: "var(--text-secondary)" }}>₹</span>
                    <input
                      type="number"
                      id="amount"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      style={{ 
                        width: "100%", 
                        padding: "16px 16px 16px 36px", 
                        borderRadius: "12px", 
                        border: errors.amount ? "1px solid #ef4444" : "1px solid var(--border)",
                        background: "var(--surface-soft)",
                        color: "var(--text)",
                        fontSize: "18px",
                        fontWeight: "600"
                      }}
                    />
                  </div>
                  {errors.amount && (
                    <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "8px" }}>{errors.amount}</p>
                  )}
                </div>

                <button 
                  type="submit" 
                  className="secondary-btn" 
                  style={{ width: "100%", padding: "16px", background: "var(--blue)", color: "#fff", border: "none", borderRadius: "12px", fontWeight: "600" }}
                >
                  Continue →
                </button>
              </form>
            )}

            {/* Step 2: UPI ID Form */}
            {step === 2 && (
              <form onSubmit={handleUpiSubmit}>
                <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "8px" }}>2. Enter Recipient UPI ID</h2>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "24px" }}>
                  Enter the virtual payment address (VPA) of the receiver.
                </p>

                <div className="form-group" style={{ marginBottom: "24px" }}>
                  <label htmlFor="upiId" style={{ display: "block", fontSize: "11px", fontWeight: "700", fontFamily: "var(--font-mono)", marginBottom: "8px", color: "var(--text-secondary)" }}>
                    RECIPIENT UPI ID
                  </label>
                  <input
                    type="text"
                    id="upiId"
                    placeholder="example@okaxis"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    style={{ 
                      width: "100%", 
                      padding: "16px", 
                      borderRadius: "12px", 
                      border: errors.upiId ? "1px solid #ef4444" : "1px solid var(--border)",
                      background: "var(--surface-soft)",
                      color: "var(--text)",
                      fontSize: "16px"
                    }}
                  />
                  {errors.upiId && (
                    <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "8px" }}>{errors.upiId}</p>
                  )}
                </div>

                <div style={{ display: "flex", gap: "12px" }}>
                  <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    style={{ flex: 1, padding: "16px", background: "transparent", color: "var(--text)", border: "1px solid var(--border)", borderRadius: "12px", fontWeight: "600" }}
                  >
                    ← Back
                  </button>
                  <button 
                    type="submit" 
                    className="secondary-btn" 
                    style={{ flex: 2, padding: "16px", background: "var(--blue)", color: "#fff", border: "none", borderRadius: "12px", fontWeight: "600" }}
                  >
                    Continue →
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: OTP Verification Form */}
            {step === 3 && (
              <form onSubmit={handleOtpSubmit}>
                <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "8px" }}>3. Secure OTP Authorization</h2>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "24px" }}>
                  We sent a mock 6-digit verification code to confirm the transfer of <strong>₹{amount}</strong> to <strong>{upiId}</strong>.
                </p>

                {/* Secure OTP Warning */}
                <div style={{ background: "rgba(239, 68, 68, 0.08)", border: "1px solid rgba(239, 68, 68, 0.2)", borderRadius: "12px", padding: "16px", marginBottom: "24px" }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <span style={{ fontSize: "18px" }}>🚨</span>
                    <strong style={{ fontSize: "13px", color: "#ef4444" }}>CRITICAL SAFETY WARNING:</strong>
                  </div>
                  <p style={{ fontSize: "12px", color: "var(--text)", marginTop: "6px", lineHeight: "1.4" }}>
                    <strong>Never share this OTP with anyone!</strong> Bank agents or UPI customer support will never call, message, or email you requesting an OTP or payment authorization PIN.
                  </p>
                </div>

                <div className="form-group" style={{ marginBottom: "24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                    <label htmlFor="otp" style={{ fontSize: "11px", fontWeight: "700", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
                      ENTER 6-DIGIT OTP
                    </label>
                    <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", color: countdown > 0 ? "var(--accent)" : "var(--text-muted)" }}>
                      {countdown > 0 ? `Resend in ${countdown}s` : "Code expired"}
                    </span>
                  </div>
                  <input
                    type="text"
                    id="otp"
                    placeholder="123456"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    style={{ 
                      width: "100%", 
                      padding: "16px", 
                      borderRadius: "12px", 
                      border: errors.otp ? "1px solid #ef4444" : "1px solid var(--border)",
                      background: "var(--surface-soft)",
                      color: "var(--text)",
                      fontSize: "20px",
                      textAlign: "center",
                      letterSpacing: "4px",
                      fontWeight: "700"
                    }}
                  />
                  {errors.otp && (
                    <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "8px" }}>{errors.otp}</p>
                  )}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                  <button
                    type="button"
                    disabled={countdown > 0}
                    onClick={handleResendOtp}
                    style={{ 
                      background: "none", 
                      border: "none", 
                      color: countdown > 0 ? "var(--text-muted)" : "var(--blue)", 
                      cursor: countdown > 0 ? "not-allowed" : "pointer",
                      fontSize: "13px", 
                      fontWeight: "600" 
                    }}
                  >
                    Resend OTP
                  </button>
                  <span style={{ fontSize: "12px", color: "var(--text-secondary)", fontStyle: "italic" }}>
                    Hint: Enter any 6-digit number
                  </span>
                </div>

                <div style={{ display: "flex", gap: "12px" }}>
                  <button 
                    type="button" 
                    onClick={() => setStep(2)}
                    style={{ flex: 1, padding: "16px", background: "transparent", color: "var(--text)", border: "1px solid var(--border)", borderRadius: "12px", fontWeight: "600" }}
                  >
                    ← Back
                  </button>
                  <button 
                    type="submit" 
                    className="secondary-btn" 
                    style={{ flex: 2, padding: "16px", background: "var(--blue)", color: "#fff", border: "none", borderRadius: "12px", fontWeight: "600" }}
                  >
                    Confirm Payment (₹{amount})
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Success Screen */}
            {step === 4 && (
              <div style={{ textAlign: "center" }}>
                <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "var(--teal-soft)", color: "var(--teal)", fontSize: "36px", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
                  ✓
                </div>
                <h2 style={{ fontSize: "24px", fontWeight: "600", marginBottom: "8px" }}>Transaction Complete</h2>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "32px" }}>
                  You have successfully completed a mock payment flow simulator.
                </p>

                <div style={{ background: "var(--surface-soft)", borderRadius: "16px", padding: "20px", border: "1px solid var(--border)", marginBottom: "32px", textAlign: "left" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: "12px", marginBottom: "12px" }}>
                    <span style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Amount Sent</span>
                    <strong style={{ fontSize: "14px" }}>₹{amount}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Recipient VPA</span>
                    <strong style={{ fontSize: "14px", fontFamily: "var(--font-mono)" }}>{upiId}</strong>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px" }}>
                  <button 
                    onClick={() => {
                      setStep(1);
                      setAmount("");
                      setUpiId("");
                      setOtp("");
                    }}
                    style={{ flex: 1, padding: "16px", background: "transparent", color: "var(--text)", border: "1px solid var(--border)", borderRadius: "12px", fontWeight: "600" }}
                  >
                    Try Again
                  </button>
                  <button 
                    onClick={() => navigate("/dashboard")}
                    className="secondary-btn" 
                    style={{ flex: 1, padding: "16px", background: "var(--teal)", color: "#fff", border: "none", borderRadius: "12px", fontWeight: "600" }}
                  >
                    Finish Setup →
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Contextual Guidance Panel */}
          <div className="glass-card" style={{ padding: "28px", height: "fit-content", background: "var(--surface-soft)" }}>
            <h4 style={{ fontSize: "11px", fontWeight: "700", fontFamily: "var(--font-mono)", color: "var(--primary)", letterSpacing: "0.05em", marginBottom: "16px" }}>
              LEARNING GUIDE
            </h4>

            {step === 1 && (
              <>
                <h5 style={{ fontSize: "15px", fontWeight: "600", marginBottom: "8px" }}>Entering Amounts Safely</h5>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  Always ensure that you are typing the correct decimal format. Scammers may trick you by adding extra zeroes (e.g. telling you to pay ₹500.00 but making the interface input ₹50000).
                </p>
              </>
            )}

            {step === 2 && (
              <>
                <h5 style={{ fontSize: "15px", fontWeight: "600", marginBottom: "8px" }}>What is a UPI ID?</h5>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  A UPI ID (VPA) is like an email address for your bank account (e.g., name@bank). Always verify the recipient's actual display name on the next screen before entering any security codes.
                </p>
              </>
            )}

            {step === 3 && (
              <>
                <h5 style={{ fontSize: "15px", fontWeight: "600", marginBottom: "8px", color: "#ef4444" }}>OTP Safety Rules</h5>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  OTP (One Time Password) is a secondary shield. 
                  <br /><br />
                  <strong>Rule #1:</strong> Never read OTPs out loud.
                  <br />
                  <strong>Rule #2:</strong> You do NOT need to enter an OTP or PIN to <em>receive</em> money.
                </p>
              </>
            )}

            {step === 4 && (
              <>
                <h5 style={{ fontSize: "15px", fontWeight: "600", marginBottom: "8px", color: "var(--teal)" }}>Practice Complete!</h5>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  You have successfully navigated a safe transaction flow. 
                  <br /><br />
                  Proceed to the dashboard to review your upgraded security score.
                </p>
              </>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}

export default Practice;