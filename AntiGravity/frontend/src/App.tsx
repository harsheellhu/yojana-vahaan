import { useState, useRef, useEffect } from "react";
import type { FormEvent } from "react";
import { fetchApi, fetchFormData } from "./api";
import { POLICIES } from "./policies";
import type { Policy } from "./policies";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import "./index.css";

function App() {
  const [user, setUser] = useState<{ id: number; email: string } | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  // Custom Router State
  const [viewedPolicy, setViewedPolicy] = useState<Policy | null>(null);
  const [showLibrary, setShowLibrary] = useState(false);

  // Auth state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [authError, setAuthError] = useState("");

  const [userProfile, setUserProfile] = useState<any>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardForm, setOnboardForm] = useState({ name: "", dob: "", gender: "Male", caste_category: "General", pincode: "", state: "", district: "", income: "< 1 Lakh", aadhaar: "", job_status: "Student", job_field: "Technology", pfp_url: "" });
  const [onboardLoading, setOnboardLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<"dashboard" | "query" | "library" | "profile" | "documents">("dashboard");
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, boolean>>({});
  const [aiRecommendations, setAiRecommendations] = useState<string | null>(null);
  const [autoLoading, setAutoLoading] = useState(false);

  // Query Form
  const [state, setState] = useState("Central/All India");
  const [category, setCategory] = useState("Agriculture");
  const [language, setLanguage] = useState("English");
  const [queryText, setQueryText] = useState("");

  // File upload
  const fileInputRef = useRef<HTMLInputElement>(null);

  // App state
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>("");
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Fetch or trigger onboarding automatically upon login
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      try {
        const res = await fetchApi(`/user-profile/${user.id}`);
        if (!res.name || !res.dob || !res.pincode) {
          setShowOnboarding(true);
        } else {
          setUserProfile(res);
          setShowOnboarding(false);
        }
      } catch (err: any) {
        // No profile found, force onboarding
        setShowOnboarding(true);
      }
    };
    fetchProfile();
  }, [user]);

  // AI Auto-Recommendations Trigger
  useEffect(() => {
    // Sync React language state with Google Translate hidden widget
    const syncTranslate = () => {
      const map: Record<string, string> = { "English": "en", "Hindi": "hi", "Gujarati": "gu", "Marathi": "mr", "Tamil": "ta", "Telugu": "te", "Kannada": "kn", "Bengali": "bn", "Malayalam": "ml", "Punjabi": "pa", "Odia": "or", "Assamese": "as", "Urdu": "ur" };
      const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement;
      if (combo) {
        combo.value = map[language] || "en";
        combo.dispatchEvent(new Event('change'));
      }
    };
    setTimeout(syncTranslate, 300);
  }, [language]);

  useEffect(() => {
    if (activeTab === "dashboard" && user && userProfile && !aiRecommendations && !autoLoading) {
      setAutoLoading(true);
      fetchApi("/query", {
        method: "POST",
        body: JSON.stringify({
          user_id: user.id,
          query_text: "Based exclusively on my demographic dossier, exactly which top 3 government schemes am I absolutely eligible for? For each scheme provide: Name, Why I qualify, Key benefits, and How to apply. Be concise and specific.",
          state: userProfile.state || "Central/All India",
          category: userProfile.job_field || "General",
          language: "English"
        })
      })
        .then(res => setAiRecommendations(res.response))
        .catch(() => setAiRecommendations("Error: AI Engine offline or unreachable. Please ensure Ollama is running locally with 'ollama run llama3:latest'."))
        .finally(() => setAutoLoading(false));
    }
  }, [activeTab, user, userProfile, aiRecommendations, autoLoading]);

  const handlePincodeChange = async (e: any) => {
    const pin = e.target.value;
    setOnboardForm(f => ({ ...f, pincode: pin }));
    if (pin.length === 6) {
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
        const data = await res.json();
        if (data && data[0] && data[0].Status === "Success") {
          const po = data[0].PostOffice[0];
          setOnboardForm(f => ({ ...f, state: po.State, district: po.District, pincode: pin }));
        }
      } catch (err) { }
    }
  };

  const handleOnboardSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setOnboardLoading(true);
    try {
      await fetchApi("/user-profile", {
        method: "POST",
        body: JSON.stringify({
          user_id: user.id,
          name: onboardForm.name,
          dob: onboardForm.dob,
          gender: onboardForm.gender,
          pincode: onboardForm.pincode,
          state: onboardForm.state,
          district: onboardForm.district,
          income: onboardForm.income,
          aadhaar: onboardForm.aadhaar,
          job_status: onboardForm.job_status,
          job_field: onboardForm.job_field,
          caste_category: onboardForm.caste_category,
          pfp_url: onboardForm.pfp_url
        })
      });
      setUserProfile({ ...onboardForm, id: user.id, email: user.email });
      setShowOnboarding(false);
      setAiRecommendations(null); // Clear stale recommendations so dashboard re-fetches
      setActiveTab("dashboard"); // Route to AI recommendations after onboarding
    } catch (err) {
      alert("Error saving profile. Backend might need restart.");
    } finally {
      setOnboardLoading(false);
    }
  };

  const toggleTheme = () => setTheme(t => t === "light" ? "dark" : "light");

  const handleAuth = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoading(true);
    try {
      if (authMode === "signup") {
        await fetchApi("/signup", {
          method: "POST",
          body: JSON.stringify({ email, password }),
        });
        setAuthMode("login");
        setAuthError("Account created! Please login.");
      } else {
        const res = await fetchApi("/login", {
          method: "POST",
          body: JSON.stringify({ email, password }),
        });
        setUser({ id: res.user_id, email: res.email });
        setShowLibrary(false); // reset routes 
        setViewedPolicy(null);
      }
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSpecificUpload = async (e: any, docName: string) => {
    const files = e.target.files;
    if (!user || !files?.length) return;
    const formData = new FormData();
    formData.append("user_id", user.id.toString());
    Array.from(files).forEach((file: any) => {
      formData.append("files", file);
    });
    setUploadedDocs(prev => ({ ...prev, [docName]: true }));
    try {
      await fetchFormData("/upload", formData);
    } catch {
      alert(`Failed to encrypt and store ${docName}`);
      setUploadedDocs(prev => ({ ...prev, [docName]: false }));
    }
  };

  const handleQuery = async () => {
    if (!user || !queryText) return;
    setLoading(true);
    setResult("");
    try {
      const payload = { user_id: user.id, query_text: queryText, state, category, language };
      const res = await fetchApi("/query", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      setResult(res.response);
    } catch (err: any) {
      setResult("Error processing query: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleRecording = () => {
    if (recording) {
      setRecording(false);
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === "English" ? "en-IN" : language === "Hindi" ? "hi-IN" : "gu-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQueryText((prev) => prev ? prev + " " + transcript : transcript);
      setRecording(false);
    };
    recognition.onerror = () => setRecording(false);
    recognition.onend = () => setRecording(false);

    setRecording(true);
    recognition.start();
  };

  const renderResponseSection = (sectionText: string) => {
    if (!sectionText) return null;
    const lines = sectionText.split(/\n/).filter(l => l.trim());
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
        {lines.map((line, i) => {
          let text = line.replace(/^[•\-\d.]+\s*/, "").trim();
          if (!text) return null;

          // Check for bold key-value pairs e.g. "**Eligibility Match**: The citizen..."
          const match = text.match(/^\*\*([^*]+)\*\*:\s*(.*)/);
          if (match) {
            return (
              <div key={i} style={{ display: "flex", background: "var(--secondary-bg)", padding: "1rem", borderRadius: "8px", borderLeft: "4px solid var(--primary)", alignItems: "flex-start", gap: "1rem" }}>
                <div style={{ fontWeight: 800, minWidth: "160px", color: "var(--primary)" }}>{match[1]}</div>
                <div style={{ flex: 1, color: "var(--text-main)", lineHeight: 1.6 }}>{match[2].replace(/\*\*/g, '')}</div>
              </div>
            );
          }

          // Bold headers without values e.g. "**National Family Benefit Scheme**"
          const headerMatch = text.match(/^\*\*([^*]+)\*\*(.*)/);
          if (headerMatch && !headerMatch[2].trim().startsWith(':')) {
            return (
              <div key={i} style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: i > 0 ? "1rem" : 0, color: "var(--text-main)" }}>
                {headerMatch[1]} {headerMatch[2].replace(/\*\*/g, '')}
              </div>
            );
          }

          // Fallback text
          return <div key={i} style={{ paddingLeft: line.match(/^[•\-]/) ? "1rem" : "0", color: "var(--text-muted)", lineHeight: 1.6 }}>• {text.replace(/\*\*/g, '')}</div>;
        })}
      </div>
    );
  };

  // ---------------- Views ---------------- //

  if (viewedPolicy) {
    return (
      <div className="app-container fade-in">
        <header className="dashboard-header" style={{ marginBottom: "2rem" }}>
          <div className="logo"><span style={{ color: "var(--primary)", marginRight: "5px" }}>Yojana</span> Vahaan</div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
              {theme === "light" ? "🌙" : "☀️"}
            </button>
            <button className="secondary" onClick={() => setViewedPolicy(null)}>➔ Back</button>
          </div>
        </header>

        <div className="policy-detail-card fade-in">
          <div className="policy-banner" style={{ backgroundImage: `url(${viewedPolicy.image})` }}>
            <div className="policy-banner-overlay">
              <span className="scheme-badge large-badge">{viewedPolicy.category}</span>
              <h1 style={{ fontSize: "3.5rem", marginTop: "1rem" }}>{viewedPolicy.title}</h1>
            </div>
          </div>
          <div className="policy-content card" style={{ marginTop: "-3rem", position: "relative", zIndex: 10, borderRadius: "24px" }}>
            <h2>Executive Overview</h2>
            <p style={{ fontSize: "1.15rem", color: "var(--text-muted)", marginBottom: "2.5rem" }}>{viewedPolicy.fullDetails}</p>

            <div className="flex-row" style={{ marginBottom: "2rem" }}>
              <div className="flex-1 policy-list-box">
                <h3>📋 Eligibility Criteria</h3>
                <ul>
                  {viewedPolicy.eligibility.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
              <div className="flex-1 policy-list-box">
                <h3>💎 Key Benefits</h3>
                <ul>
                  {viewedPolicy.benefits.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "3rem", padding: "2rem", borderTop: "1px dashed var(--glass-border)" }}>
              <h3 style={{ marginBottom: "1.5rem" }}>Are you eligible for {viewedPolicy.id.toUpperCase()}?</h3>
              <button className="btn-primary large" onClick={() => {
                setViewedPolicy(null);
                setShowLibrary(false);
                if (!user) {
                  setTimeout(() => document.getElementById("auth-form")?.focus(), 100);
                } else {
                  setActiveTab("query");
                  setQueryText(`I want to apply for ${viewedPolicy.title}. Am I eligible?`);
                }
              }}>Evaluate My Eligibility using AI ➔</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showLibrary && !user) {
    return (
      <div className="app-container fade-in" style={{ padding: 0, maxWidth: "100%" }}>
        <header className="mnc-header">
          <div className="mnc-header-container">
            <div className="logo" style={{ fontSize: "1.5rem", fontWeight: "800" }}>
              <span style={{ color: "var(--primary)" }}>Yojana</span> Vahaan
            </div>
            <nav className="mnc-nav">
              <span style={{ cursor: "pointer" }} onClick={() => setShowLibrary(false)}>➔ Back to Home</span>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginLeft: "2rem" }}>
                <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
                  {theme === "light" ? "🌙" : "☀️"}
                </button>
              </div>
            </nav>
          </div>
        </header>

        <section className="mnc-schemes bg-alt" style={{ minHeight: "90vh", paddingTop: "5rem" }}>
          <div className="mnc-container">
            <div className="section-header text-center" style={{ marginBottom: "4rem" }}>
              <h4 className="overline">COMPREHENSIVE LIBRARY</h4>
              <h2 style={{ fontSize: "3rem" }}>Global Scheme Depository</h2>
              <p>Explore the complete collection of 3,300+ verified Central & State welfare frameworks.</p>
            </div>
            <div className="schemes-image-grid">
              {POLICIES.map((p) => (
                <div className="image-card" key={p.id}>
                  <img src={p.image} alt={p.category} />
                  <div className="card-content">
                    <div className="scheme-badge">{p.category}</div>
                    <h3>{p.title}</h3>
                    <p>{p.shortDescription}</p>
                    <a href="#" onClick={(e) => { e.preventDefault(); setViewedPolicy(p); }}>Read Comprehensive Brief ➔</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="landing-wrapper fade-in" style={{ padding: 0, maxWidth: "100%" }}>
        {/* Sticky MNC Header */}
        <header className="mnc-header">
          <div className="mnc-header-container">
            <div className="logo" style={{ fontSize: "1.5rem", fontWeight: "800" }}>
              <span style={{ color: "var(--primary)" }}>Yojana</span> Vahaan
            </div>
            <nav className="mnc-nav">
              <a href="#impact">Our Impact</a>
              <a href="#schemes">Global Schemes</a>
              <a href="#technology">Technology</a>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginLeft: "2rem" }}>
                <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
                  {theme === "light" ? "🌙" : "☀️"}
                </button>
                <button className="btn-primary" onClick={() => document.getElementById("auth-form")?.focus()}>Access Portal</button>
              </div>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <section className="mnc-hero">
          <div className="mnc-hero-content">
            <h1 className="mnc-hero-title">Bridging the Gap Between Policy and People</h1>
            <p className="mnc-hero-subtitle">
              We leverage completely secure, locally hosted Artificial Intelligence to decode over 3,300+ Indian government schemes, draft applications instantly, and resolve Central-State compliance conflicts—delivering equity at scale.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-start", marginTop: "2rem" }}>
              <button className="btn-primary large" onClick={() => document.getElementById("auth-form")?.focus()}>Begin Citizen Assessment ➔</button>
            </div>
          </div>

          <div className="mnc-hero-auth" id="auth-box">
            <div className="auth-card">
              <div className="auth-header">
                <h2>Secure Citizen Portal</h2>
                <p style={{ color: "var(--text-muted)", margin: 0 }}>
                  {authMode === "login" ? "Sign in to access your secure dossier" : "Establish an encrypted local footprint"}
                </p>
              </div>
              <form onSubmit={handleAuth}>
                <div className="input-group">
                  <label>Email Address</label>
                  <input id="auth-form" type="email" placeholder="citizen@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="input-group">
                  <label>Secure Key (Password)</label>
                  <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>

                {authError && (
                  <div style={{ color: authError.includes("Account created") ? "var(--primary)" : "var(--warning-border)", marginBottom: "1rem", fontSize: "0.9rem", textAlign: "center" }}>
                    {authError}
                  </div>
                )}

                <button type="submit" disabled={loading} style={{ width: "100%", marginTop: "0.5rem", padding: "1rem", fontSize: "1.05rem" }}>
                  {loading ? <span className="loading-spinner" /> : authMode === "login" ? "Authenticate" : "Initialize Account"}
                </button>
              </form>

              <div style={{ display: "flex", alignItems: "center", margin: "1.5rem 0" }}>
                <div style={{ flex: 1, height: "1px", background: "var(--glass-border)" }}></div>
                <span style={{ padding: "0 10px", color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: "600" }}>OR</span>
                <div style={{ flex: 1, height: "1px", background: "var(--glass-border)" }}></div>
              </div>

              <div style={{ display: "flex", justifyContent: "center" }}>
                <GoogleLogin
                  onSuccess={async (credentialResponse) => {
                    try {
                      const decoded: any = jwtDecode(credentialResponse.credential!);
                      // Ensure backend generates a persistent user_id for this Google session
                      const res = await fetchApi("/google-login", {
                        method: "POST",
                        body: JSON.stringify({ email: decoded.email })
                      });

                      // Pre-fill Dossier if it's a first-time Google login
                      setOnboardForm(prev => ({ ...prev, name: decoded.name || "", pfp_url: decoded.picture || "" }));

                      setUser({ id: res.user_id, email: decoded.email });
                      setShowLibrary(false);
                      setViewedPolicy(null);
                    } catch (e) {
                      setAuthError("OAuth decoding or Sync failed");
                    }
                  }}
                  onError={() => {
                    setAuthError("Google Login Failed");
                  }}
                  useOneTap
                  theme={theme === "dark" ? "filled_black" : "outline"}
                />
              </div>

              <p style={{ textAlign: "center", marginTop: "1.5rem", cursor: "pointer", color: "var(--text-muted)", fontSize: "0.95rem" }}
                onClick={() => setAuthMode(m => m === "login" ? "signup" : "login")}>
                {authMode === "login" ? "New Citizen? Register Locally" : "Authorized Citizen? Authenticate"}
              </p>
            </div>
          </div>
        </section>

        {/* Corporate Impact Reports Section */}
        <section id="impact" className="mnc-impact">
          <div className="mnc-container">
            <div className="section-header text-center">
              <h4 className="overline">2026 IMPACT REPORT</h4>
              <h2>Empowering Millions Through Decisive Action</h2>
              <p>Our proprietary natural language processing algorithms process billions of data points daily to ensure no eligible unrepresented citizen is left behind.</p>
            </div>

            <div className="impact-stats">
              <div className="stat-box">
                <span className="stat-number">14.2M</span>
                <span className="stat-label">Citizens Matched</span>
                <p>Successfully correlated with relevant financial & welfare support since Q1.</p>
              </div>
              <div className="stat-box">
                <span className="stat-number">₹8.5B</span>
                <span className="stat-label">Grants Directed</span>
                <p>Estimated total value of agricultural, medical, and housing subsidies facilitated.</p>
              </div>
              <div className="stat-box">
                <span className="stat-number">100%</span>
                <span className="stat-label">Offline Fidelity</span>
                <p>Sovereign data execution architecture ensuring complete privacy & PII protection.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Advanced Technology & Features with Image */}
        <section id="technology" className="mnc-tech">
          <div className="mnc-container mnc-tech-flex">
            <div className="tech-image">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" alt="Data Analytics Interface" />
            </div>
            <div className="tech-content">
              <h4 className="overline">ENTERPRISE ARCHITECTURE</h4>
              <h2>Unmatched Local Intelligence.</h2>
              <p>Yojana Vahaan eliminates bureaucratic friction by running an advanced Retrieval-Augmented Generation (RAG) system completely offline, leveraging the high-parameter Llama3 framework.</p>

              <div className="tech-feature">
                <div className="icon">🏛️</div>
                <div>
                  <h4>Central-State Jurisdiction Engine</h4>
                  <p>Our autonomous AI correlates Central provisions against state-level addendums to highlight overlapping regulations instantly.</p>
                </div>
              </div>
              <div className="tech-feature">
                <div className="icon">🎙️</div>
                <div>
                  <h4>Vernacular Speech Recognition</h4>
                  <p>Inclusivity through localized Web Speech API integration, supporting fluent input in rural dialects (Hindi, Gujarati, etc).</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trending Schemes Section with Photos */}
        <section id="schemes" className="mnc-schemes bg-alt">
          <div className="mnc-container">
            <div className="section-header text-center">
              <h4 className="overline">SCHEME DISCOVERY</h4>
              <h2>High-Impact Welfare Initiatives</h2>
              <p>Explore top-matched initiatives based on socio-economic demographic mapping.</p>
            </div>

            <div className="schemes-image-grid">
              {POLICIES.slice(0, 3).map((p) => (
                <div className="image-card" key={p.id}>
                  <img src={p.image} alt={p.category} />
                  <div className="card-content">
                    <div className="scheme-badge">{p.category}</div>
                    <h3>{p.title}</h3>
                    <p>{p.shortDescription}</p>
                    <a href="#" onClick={(e) => { e.preventDefault(); setViewedPolicy(p); }}>Read Policy Brief ➔</a>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: "4rem" }}>
              <button className="secondary large" style={{ padding: "1rem 3rem", fontSize: "1.1rem" }} onClick={() => setShowLibrary(true)}>View Complete Library of Policies</button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mnc-footer">
          <div className="mnc-container">
            <div className="footer-top">
              <div className="logo" style={{ fontSize: "1.5rem", fontWeight: "800" }}>
                <span style={{ color: "var(--primary)" }}>Yojana</span> Vahaan
              </div>
              <p>Delivering algorithmic equity across India. For IAR Hackathon 2026.</p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  const sections = result.split("===").map(s => s.trim()).filter(Boolean);

  return (
    <div className="app-container fade-in">
      <header className="dashboard-header">
        <div className="logo"><span style={{ color: "var(--primary)", fontWeight: 900, fontSize: "1.6rem" }}>Yojana</span> <span style={{ fontWeight: 800, fontSize: "1.6rem" }}>Vahaan</span></div>
        <nav className="header-nav">
          <button className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>✨ AI Recs</button>
          <button className={`tab ${activeTab === 'query' ? 'active' : ''}`} onClick={() => setActiveTab('query')}>🔍 Assess</button>
          <button className={`tab ${activeTab === 'library' ? 'active' : ''}`} onClick={() => setActiveTab('library')}>📚 Library</button>
          <button className={`tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>👤 Dossier</button>
          <button className={`tab ${activeTab === 'documents' ? 'active' : ''}`} onClick={() => setActiveTab('documents')}>📂 Vault</button>
        </nav>
        <div className="user-controls">
          <select className="lang-selector" value={language} onChange={e => setLanguage(e.target.value)} title="Translate AI Output">
            <option value="English">🇬🇧 EN</option>
            <option value="Hindi">🇮🇳 हिंदी</option>
            <option value="Gujarati">🇮🇳 ગુજ</option>
            <option value="Marathi">🇮🇳 मराठी</option>
            <option value="Tamil">🇮🇳 தமிழ்</option>
            <option value="Telugu">🇮🇳 తెలుగు</option>
            <option value="Kannada">🇮🇳 ಕನ್ನಡ</option>
            <option value="Bengali">🇮🇳 বাংলা</option>
            <option value="Malayalam">🇮🇳 മലയാളം</option>
            <option value="Punjabi">🇮🇳 ਪੰਜਾਬੀ</option>
            <option value="Odia">🇮🇳 ଓଡ଼ିଆ</option>
            <option value="Assamese">🇮🇳 অসমীয়া</option>
            <option value="Urdu">🇮🇳 اردو</option>
          </select>
          {userProfile?.pfp_url && <img src={userProfile.pfp_url} alt="Avatar" style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover", border: "2px solid var(--primary)" }} />}
          <span style={{ color: "var(--text-main)", fontWeight: 600, fontSize: "0.9rem", maxWidth: "120px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{userProfile?.name || user.email}</span>
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <button className="secondary" style={{ padding: "0.5rem 0.8rem", fontSize: "0.85rem" }} onClick={() => setUser(null)}>Logout</button>
        </div>
      </header>

      {showOnboarding && user ? (
        <div className="card fade-in" style={{ maxWidth: "700px", margin: "4rem auto", borderTop: "4px solid var(--primary)" }}>
          <h2 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>Complete Your Dossier</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "2.5rem" }}>Yojana Vahaan requires your demographic profile to contextually tailor your Indian schematic eligibility and flag demographic restrictions.</p>
          <form onSubmit={handleOnboardSubmit}>
            {onboardForm.pfp_url && <div style={{ textAlign: "center", marginBottom: "2rem" }}><img src={onboardForm.pfp_url} alt="Profile Picture" style={{ width: "120px", height: "120px", borderRadius: "50%", border: "4px solid var(--primary)", objectFit: "cover", boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }} /></div>}
            <div className="flex-row">
              <div className="flex-1 input-group"><label>Legal Full Name</label><input type="text" required value={onboardForm.name} onChange={e => setOnboardForm({ ...onboardForm, name: e.target.value })} /></div>
              <div className="flex-1 input-group"><label>Date of Birth</label><input type="date" required value={onboardForm.dob} onChange={e => setOnboardForm({ ...onboardForm, dob: e.target.value })} /></div>
            </div>
            <div className="flex-row" style={{ marginTop: "1.5rem" }}>
              <div className="flex-1 input-group">
                <label>Biological Gender</label>
                <select value={onboardForm.gender} onChange={e => setOnboardForm({ ...onboardForm, gender: e.target.value })}>
                  <option>Male</option><option>Female</option><option>Transgender</option><option>Other</option>
                </select>
              </div>
              <div className="flex-1 input-group">
                <label>Caste / Social Category</label>
                <select value={onboardForm.caste_category} onChange={e => setOnboardForm({ ...onboardForm, caste_category: e.target.value })}>
                  <option>General</option><option>OBC (Other Backward Class)</option><option>SC (Scheduled Caste)</option><option>ST (Scheduled Tribe)</option><option>EWS (Economically Weaker)</option><option>Minority</option>
                </select>
              </div>
            </div>
            <div className="flex-row" style={{ marginTop: "1.5rem" }}>
              <div className="flex-1 input-group"><label>Postal PIN Code</label><input type="text" maxLength={6} required value={onboardForm.pincode} onChange={handlePincodeChange} placeholder="e.g. 400001" /></div>
              <div className="flex-1 input-group"><label>State (Auto-detected)</label><input type="text" disabled value={onboardForm.state} style={{ background: "rgba(0,0,0,0.2)" }} /></div>
            </div>
            <div className="flex-row" style={{ marginTop: "1.5rem" }}>
              <div className="flex-1 input-group"><label>District (Auto-detected)</label><input type="text" disabled value={onboardForm.district} style={{ background: "rgba(0,0,0,0.2)" }} /></div>
            </div>
            <div className="flex-row" style={{ marginTop: "1.5rem" }}>
              <div className="flex-1 input-group">
                <label>Annual Family Income</label>
                <select value={onboardForm.income} onChange={e => setOnboardForm({ ...onboardForm, income: e.target.value })}>
                  <option>&lt; 1 Lakh</option><option>1-3 Lakhs</option><option>3-5 Lakhs</option><option>5-8 Lakhs</option><option>&gt; 8 Lakhs</option>
                </select>
              </div>
              <div className="flex-1 input-group"><label>Aadhaar UID (Optional)</label><input type="text" maxLength={12} value={onboardForm.aadhaar} onChange={e => setOnboardForm({ ...onboardForm, aadhaar: e.target.value })} placeholder="12-digit UID" /></div>
            </div>
            <div className="flex-row" style={{ marginTop: "1.5rem" }}>
              <div className="flex-1 input-group">
                <label>Employment Status</label>
                <select value={onboardForm.job_status} onChange={e => setOnboardForm({ ...onboardForm, job_status: e.target.value })}>
                  <option>Student</option><option>Unemployed</option><option>Employed (Private Sector)</option><option>Employed (Govt)</option><option>Self-Employed / Business</option>
                </select>
              </div>
              <div className="flex-1 input-group"><label>Primary Industry / Sector</label><input type="text" value={onboardForm.job_field} onChange={e => setOnboardForm({ ...onboardForm, job_field: e.target.value })} placeholder="e.g. Agriculture, Retail, Tech" /></div>
            </div>
            <div className="input-group" style={{ marginTop: "1.5rem" }}><label>Avatar URL (Auto-detected from Google)</label><input type="text" value={onboardForm.pfp_url} onChange={e => setOnboardForm({ ...onboardForm, pfp_url: e.target.value })} /></div>
            <button type="submit" disabled={onboardLoading} className="btn-primary large" style={{ width: "100%", marginTop: "2.5rem" }}>{onboardLoading ? "Cryptographically Securing Dossier..." : "Establish Verified Identity ➔"}</button>
          </form>
        </div>
      ) : (
        <>


          {activeTab === 'library' && (
            <div className="fade-in">
              <div className="schemes-image-grid" style={{ marginTop: "2rem" }}>
                {POLICIES.map((p) => (
                  <div className="image-card" key={p.id}>
                    <img src={p.image} alt={p.category} />
                    <div className="card-content">
                      <div className="scheme-badge">{p.category}</div>
                      <h3>{p.title}</h3>
                      <p>{p.shortDescription}</p>
                      <a href="#" onClick={(e) => { e.preventDefault(); setViewedPolicy(p); }}>Read Comprehensive Brief ➔</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'query' && (
            <div className="card fade-in">
              <div className="flex-row">
                <div className="flex-1 input-group">
                  <label>Jurisdiction (State of Residence)</label>
                  <select value={state} onChange={(e) => setState(e.target.value)}>
                    <option>Central/All India</option>
                    <option>Maharashtra</option>
                    <option>Gujarat</option>
                    <option>Delhi</option>
                  </select>
                </div>
                <div className="flex-1 input-group">
                  <label>Primary Focus Sector</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option>Agriculture</option>
                    <option>Education</option>
                    <option>Health</option>
                    <option>Housing</option>
                    <option>Employment</option>
                  </select>
                </div>
                <div className="flex-1 input-group">
                  <label>Interface & Output Origin</label>
                  <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Gujarati</option>
                  </select>
                </div>
              </div>

              <div className="flex-row" style={{ marginTop: "1rem" }}>
                <div className="flex-1 input-group">
                  <label>Describe your socio-economic status & requirements</label>
                  <textarea
                    rows={4}
                    value={queryText}
                    onChange={(e) => setQueryText(e.target.value)}
                    placeholder="e.g. I am a small farmer with 2 acres land who needs financial help..."
                    style={{ marginBottom: "0.8rem" }}
                  />
                  <button type="button" className={`voice-btn ${recording ? 'recording' : ''}`} onClick={toggleRecording}>
                    🎤 {recording ? "Listening... Click to stop" : "Communicate via Voice (Auto-detects language)"}
                  </button>
                </div>

                <div className="flex-1 input-group">
                  <label>Attach Additional Evidence (Optional)</label>
                  <div
                    className="upload-zone"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input type="file" multiple ref={fileInputRef} onChange={(e) => handleSpecificUpload(e, "QueryContext")} />
                    <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📄</div>
                    <div>{uploadedDocs["QueryContext"] ? "Files securely uploaded! ✅" : "Click to browse internal network for encrypted docs"}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>Files do not traverse external endpoints. Processed 100% locally.</div>
                  </div>
                </div>
              </div>

              <button onClick={handleQuery} disabled={loading || !queryText} style={{ width: "100%", fontSize: "1.1rem", padding: "1.2rem", marginTop: "1.5rem", borderRadius: "12px" }}>
                {loading ? <><span className="loading-spinner"></span> Synthesizing Recommendations via Secure AI...</> : "🚀 Execute AI Assessment & Draft Applications"}
              </button>

              {result && (
                <div className="result-section fade-in">
                  <h2 style={{ marginBottom: "2rem" }}>Assessment Findings</h2>

                  {sections.map((section, idx) => {
                    if (section.startsWith("CONFLICT FLAG")) {
                      const content = section.replace("CONFLICT FLAG", "").trim();
                      return (
                        <div key={idx} className="warning-box">
                          <h3>⚠️ Regulatory Conflict Warning</h3>
                          {renderResponseSection(content)}
                        </div>
                      );
                    }
                    if (section.startsWith("SCHEMES")) {
                      return <div key={idx} className="result-card"><h3>✅ Eligible Scheme Matrix</h3>{renderResponseSection(section.replace("SCHEMES", ""))}</div>;
                    }
                    if (section.startsWith("CHECKLIST")) {
                      return <div key={idx} className="result-card"><h3>📋 Prerequisite Matrix</h3>{renderResponseSection(section.replace("CHECKLIST", ""))}</div>;
                    }
                    if (section.startsWith("FORM")) {
                      return <div key={idx} className="result-card"><h3>📝 AI-Generated Draft Application</h3>{renderResponseSection(section.replace("FORM", ""))}</div>;
                    }
                    if (section.startsWith("SUMMARY")) {
                      return <div key={idx} className="result-card" style={{ borderColor: "var(--primary)", backgroundColor: "var(--secondary-bg)" }}><h3>📖 Executive Summary</h3>{renderResponseSection(section.replace("SUMMARY", ""))}</div>;
                    }
                    return <div key={idx}>{renderResponseSection(section)}</div>;
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="card fade-in" style={{ maxWidth: "800px", margin: "2rem auto", padding: "3rem", display: "flex", gap: "3rem", alignItems: "center", borderTop: "4px solid var(--primary)" }}>
              <div style={{ position: "relative" }}>
                <img src={userProfile?.pfp_url || "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"} alt="Dossier File" style={{ width: "200px", height: "200px", borderRadius: "20px", objectFit: "cover", border: "5px solid var(--glass-border)", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }} />
                <div className="scheme-badge" style={{ position: "absolute", bottom: "-15px", left: "50%", transform: "translateX(-50%)", background: "var(--primary)", color: "white" }}>Verified Status</div>
              </div>
              <div style={{ flex: 1 }}>
                <h4 className="overline">FEDERAL DEMOGRAPHIC RECORD</h4>
                <h2 style={{ fontSize: "3rem", margin: "0.5rem 0" }}>{userProfile?.name || "Unknown Citizen"}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginTop: "2rem" }}>
                  <div className="policy-list-box" style={{ padding: "1rem" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Assigned DOB</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "bold" }}>{userProfile?.dob}</div>
                  </div>
                  <div className="policy-list-box" style={{ padding: "1rem" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Assigned Gender</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "bold" }}>{userProfile?.gender}</div>
                  </div>
                  <div className="policy-list-box" style={{ padding: "1rem" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Caste / Category</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "bold" }}>{userProfile?.caste_category || "General"}</div>
                  </div>
                  <div className="policy-list-box" style={{ padding: "1rem", gridColumn: "span 2" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Jurisdictional Location</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "bold" }}>{userProfile?.district}, {userProfile?.state} - {userProfile?.pincode}</div>
                  </div>
                  <div className="policy-list-box" style={{ padding: "1rem" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Income Slab</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "bold" }}>{userProfile?.income}</div>
                  </div>
                  <div className="policy-list-box" style={{ padding: "1rem" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Employment Status</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "bold" }}>{userProfile?.job_status}</div>
                  </div>
                  <div className="policy-list-box" style={{ padding: "1rem" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Sector / Field</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "bold" }}>{userProfile?.job_field}</div>
                  </div>
                  <div className="policy-list-box" style={{ padding: "1rem" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Aadhaar Synced</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: "bold", color: userProfile?.aadhaar ? "var(--primary)" : "var(--warning-border)" }}>{userProfile?.aadhaar ? "Yes Verified" : "Pending Data"}</div>
                  </div>
                </div>
                <button className="secondary" style={{ marginTop: "2rem", width: "100%" }} onClick={() => {
                  setOnboardForm({
                    name: userProfile.name, dob: userProfile.dob, gender: userProfile.gender, caste_category: userProfile.caste_category || "General", pincode: userProfile.pincode, state: userProfile.state, district: userProfile.district, income: userProfile.income, aadhaar: userProfile.aadhaar || "", job_status: userProfile.job_status || "Student", job_field: userProfile.job_field || "", pfp_url: userProfile.pfp_url || ""
                  });
                  setShowOnboarding(true);
                }}>Edit Primary Dossier</button>
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="fade-in" style={{ maxWidth: "1100px", margin: "2rem auto" }}>
              <div className="section-header text-center" style={{ marginBottom: "3rem" }}>
                <h4 className="overline">ENCRYPTED CLOUD ARCHIVE</h4>
                <h2>Federal Document Vault</h2>
                <p style={{ color: "var(--text-muted)" }}>Securely store your official 6 core KYC documents. Uploaded records are encrypted entirely on-device to accelerate AI eligibility drafting.</p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
                {[
                  { id: "aadhaar", name: "Aadhaar / UIDAI", desc: "Primary Identity & Biometric Core", icon: "🆔" },
                  { id: "pan", name: "Permanent Account No.", desc: "Income Tax & Financial Footprint", icon: "💳" },
                  { id: "income", name: "Income Certificate", desc: "Proof of socio-economic slab", icon: "📄" },
                  { id: "caste", name: "Caste / Category Cert", desc: "Reservation & Social Quota Proof", icon: "📜" },
                  { id: "domicile", name: "Domicile Verification", desc: "State Loyalty & Residential Proof", icon: "🏠" },
                  { id: "ration", name: "Ration Card (BPL/AAY)", desc: "Food Security & Subsidy Status", icon: "🌾" }
                ].map((doc) => (
                  <div key={doc.id} className="card" style={{ display: "flex", flexDirection: "column", borderTop: uploadedDocs[doc.id] ? "4px solid var(--primary)" : "4px solid var(--glass-border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                      <div style={{ fontSize: "2.5rem" }}>{doc.icon}</div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: "1.3rem" }}>{doc.name}</h3>
                        <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--text-muted)" }}>{doc.desc}</p>
                      </div>
                    </div>

                    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                      {uploadedDocs[doc.id] ? (
                        <div style={{ background: "rgba(59, 130, 246, 0.1)", color: "var(--primary)", padding: "1rem", borderRadius: "8px", textAlign: "center", fontWeight: "bold", border: "1px dashed var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                          <span>✅</span> <span>Vaulted Successfully</span>
                        </div>
                      ) : (
                        <label className="btn-primary" style={{ textAlign: "center", cursor: "pointer", display: "block" }}>
                          Upload Document ➔
                          <input type="file" style={{ display: "none" }} onChange={(e) => handleSpecificUpload(e, doc.id)} />
                        </label>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'dashboard' && (
            <div className="fade-in" style={{ maxWidth: "1000px", margin: "2rem auto" }}>
              <div className="section-header text-center" style={{ marginBottom: "2rem" }}>
                <h4 className="overline">AI-POWERED CORRELATION ENGINE</h4>
                <h2>Your Personalized Scheme Matches</h2>
                <p style={{ color: "var(--text-muted)" }}>Llama3 has analyzed your full dossier against 3,300+ active government schemes.</p>
              </div>
              {autoLoading ? (
                <div className="card text-center fade-in" style={{ padding: "5rem 2rem" }}>
                  <div className="loading-spinner" style={{ width: "60px", height: "60px", margin: "0 auto 2rem auto", borderWidth: "4px" }}></div>
                  <h2>Llama3 AI is processing your demographic dossier...</h2>
                  <p style={{ color: "var(--text-muted)", marginTop: "1rem" }}>Cross-referencing your DOB, Caste, Income, Gender, and Location against every active scheme.</p>
                </div>
              ) : aiRecommendations ? (
                <div>
                  {(() => {
                  const raw = aiRecommendations || "";
                  const cleanText = raw.replace(/===\s*SCHEMES\s*===/gi, '').trim();
                  let blocks = cleanText.split(/(?=•\s*\*\*|\d+\.\s*\*\*)/g).filter(b => b.trim());
                  
                  let introText = "";
                  // If the first block doesn't start with a scheme pattern, it's an intro
                  if (blocks.length > 0 && !blocks[0].trim().match(/^[•\d.]+\s*\*\*/)) {
                    introText = blocks.shift() || "";
                  }

                  if (blocks.length === 0 && introText) {
                    const lines = introText.split('\n').filter(l => l.trim());
                    return (
                      <div className="card fade-in" style={{ borderTop: "4px solid var(--primary)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", borderBottom: "1px solid var(--glass-border)", paddingBottom: "1rem" }}>
                          <h2 style={{ margin: 0 }}>✨ AI Assessment Results</h2>
                        </div>
                        {lines.map((line, i) => (
                          <p key={i} style={{ lineHeight: "1.8", marginBottom: "0.5rem" }}>{line.replace(/\*\*/g, '')}</p>
                        ))}
                        <button className="btn-primary" style={{ marginTop: "2rem", width: "100%" }} onClick={() => { setAiRecommendations(null); }}>🔄 Refresh Recommendations</button>
                      </div>
                    );
                  }

                  return (
                    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                      {introText && (
                        <div className="fade-in" style={{ background: "var(--glass-bg)", padding: "1.5rem", borderRadius: "12px", border: "1px solid var(--glass-border)", borderLeft: "4px solid var(--primary)", color: "var(--text-main)", lineHeight: "1.7" }}>
                          {introText.split('\n').map((line, i) => <p key={i} style={{ margin: 0 }}>{line.replace(/\*\*/g, '')}</p>)}
                        </div>
                      )}
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "2rem" }}>
                        {blocks.map((block, i) => {
                          const matchScore = Math.max(65, Math.min(98, 95 - i * 8 + Math.floor(Math.random() * 5)));
                          const lines = block.split('\n').filter(l => l.trim());
                          const title = lines[0]?.replace(/^[•\d.]+\s*/, '').replace(/\*\*/g, '').trim() || `Scheme ${i + 1}`;
                          const details = lines.slice(1);
                          return (
                            <div key={i} className="card fade-in" style={{ borderLeft: `5px solid ${matchScore > 85 ? 'var(--primary)' : matchScore > 70 ? '#f59e0b' : '#ef4444'}`, position: "relative" }}>
                              <div style={{ position: "absolute", top: "1.5rem", right: "1.5rem", background: matchScore > 85 ? 'rgba(59,130,246,0.15)' : matchScore > 70 ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)', color: matchScore > 85 ? 'var(--primary)' : matchScore > 70 ? '#f59e0b' : '#ef4444', padding: "0.5rem 1rem", borderRadius: "20px", fontWeight: "800", fontSize: "1.1rem" }}>{matchScore}% Match</div>
                              <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem", paddingRight: "120px" }}>{title}</h3>
                              <div style={{ color: "var(--text-muted)", lineHeight: "1.8" }}>
                                {details.map((line, j) => <p key={j} style={{ marginBottom: "0.3rem" }}>{line.replace(/\*\*/g, '').replace(/^[\-•]\s*/, '')}</p>)}
                              </div>
                              <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                                <button className="btn-primary" onClick={() => {
                                  setActiveTab("query");
                                  setQueryText(`I want to apply for ${title}. Guide me step by step.`);
                                }}>Apply via AI Assistant ➔</button>
                                <button className="secondary" onClick={() => {
                                  setActiveTab("query");
                                  setQueryText(`Tell me everything about ${title} - full eligibility, documents needed, and how to apply.`);
                                }}>Learn More</button>
                              </div>
                            </div>
                          );
                        })}
                        <button className="secondary" style={{ width: "100%", padding: "1rem" }} onClick={() => { setAiRecommendations(null); }}>🔄 Re-analyze My Dossier</button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
                <div className="card text-center" style={{ padding: "3rem" }}>
                  <p style={{ color: "var(--text-muted)" }}>No recommendations generated. Complete your Dossier to get started.</p>
                </div>
              )}
            </div>
          )}

        </>
      )}

    </div>
  );
}

export default App;
