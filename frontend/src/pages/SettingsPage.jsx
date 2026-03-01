import { useState } from "react";
import { toast } from "react-toastify";
import { Lock, KeyRound } from "lucide-react";
// import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { axiosInstance } from "../config/axiosinstance";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  .settings-root { font-family: 'DM Sans', sans-serif; }
  .settings-root h1, .settings-root h2, .settings-root h3 { font-family: 'Sora', sans-serif; }

  .settings-bg {
    min-height: 100vh;
    background: linear-gradient(160deg, #f0f4f8 0%, #e8f4f1 100%);
    background-image:
      radial-gradient(ellipse at 10% 10%, rgba(10,61,76,0.05) 0%, transparent 50%),
      radial-gradient(ellipse at 90% 90%, rgba(13,122,107,0.05) 0%, transparent 50%);
    padding: 60px 20px;
  }

  .settings-card {
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.8);
    border-radius: 24px;
    box-shadow: 0 8px 40px rgba(0,0,0,0.08);
    overflow: hidden;
  }

  .card-header {
    background: linear-gradient(135deg, #0f2942 0%, #1a4a6e 60%, #0d7a6b 100%);
    padding: 32px 36px;
    position: relative;
    overflow: hidden;
  }
  .card-header::before {
    content: '';
    position: absolute;
    top: -40px; right: -40px;
    width: 180px; height: 180px;
    background: radial-gradient(circle, rgba(255,255,255,0.07), transparent 70%);
    border-radius: 50%;
  }
  .card-header::after {
    content: '';
    position: absolute;
    bottom: -30px; left: 20px;
    width: 120px; height: 120px;
    background: radial-gradient(circle, rgba(13,122,107,0.25), transparent 70%);
    border-radius: 50%;
  }

  .card-body { padding: 36px; }

  .field-group { margin-bottom: 22px; }

  .field-label {
    font-family: 'Sora', sans-serif;
    font-size: 11px; font-weight: 700;
    letter-spacing: 0.08em; text-transform: uppercase;
    color: #64748b; margin-bottom: 8px; display: block;
  }

  .field-wrap {
    position: relative;
  }
  .field-icon {
    position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
    pointer-events: none;
  }
  .field-input {
    width: 100%; padding: 13px 16px 13px 44px;
    border: 1.5px solid #e2e8f0;
    border-radius: 12px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px; color: #1e293b;
    background: #f8fafc;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
    box-sizing: border-box;
  }
  .field-input:focus {
    border-color: #0d7a6b;
    background: white;
    box-shadow: 0 0 0 3px rgba(13,122,107,0.12);
  }
  .field-input::placeholder { color: #94a3b8; }

  /* Strength indicator */
  .strength-bar {
    display: flex; gap: 4px; margin-top: 8px;
  }
  .strength-seg {
    flex: 1; height: 3px; border-radius: 2px;
    background: #e2e8f0; transition: background 0.3s;
  }
  .strength-seg.weak { background: #ef4444; }
  .strength-seg.medium { background: #f59e0b; }
  .strength-seg.strong { background: #0d7a6b; }

  .strength-label {
    font-size: 11px; font-weight: 600; margin-top: 5px;
    font-family: 'Sora';
  }

  .match-hint {
    font-size: 12px; margin-top: 6px; font-weight: 500;
    display: flex; align-items: center; gap: 5px;
    font-family: 'DM Sans';
  }

  .submit-btn {
    width: 100%; padding: 14px;
    background: linear-gradient(135deg, #0f2942 0%, #0d7a6b 100%);
    color: white; border: none; border-radius: 13px;
    font-family: 'Sora', sans-serif; font-weight: 700; font-size: 15px;
    cursor: pointer; transition: all 0.25s; margin-top: 8px;
    box-shadow: 0 4px 20px rgba(15,41,66,0.25);
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .submit-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(15,41,66,0.35);
  }
  .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  .tip-card {
    background: #f0fdf9;
    border: 1px solid #a7f3d0;
    border-radius: 14px;
    padding: 16px 18px;
    margin-top: 28px;
  }

  .divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
    margin: 28px 0;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp 0.4s ease both; }
  @keyframes spin { to { transform: rotate(360deg); } }
`;

const getStrength = (pw) => {
  if (!pw) return { score: 0, label: '', color: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { score, label: 'Weak', color: 'weak' };
  if (score <= 2) return { score, label: 'Fair', color: 'medium' };
  if (score <= 3) return { score, label: 'Good', color: 'medium' };
  return { score, label: 'Strong', color: 'strong' };
};

const SettingsPage = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("New password and confirm password do not match");
      return;
    }
    try {
      setLoading(true);
      const res = await axiosInstance.put("/api/user/change-password", formData);
      toast.success(res.data.message || "Password changed successfully");
      setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Error changing password");
    } finally {
      setLoading(false);
    }
  };

  const strength = getStrength(formData.newPassword);
  const passwordsMatch = formData.confirmPassword && formData.newPassword === formData.confirmPassword;
  const passwordsMismatch = formData.confirmPassword && formData.newPassword !== formData.confirmPassword;

  return (
    <>
      <style>{styles}</style>
      <section className="settings-root settings-bg">
        <div style={{ maxWidth: 560, margin: '0 auto' }} className="fade-up">

          {/* Page label */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <span style={{
              fontFamily: 'Sora', fontSize: 12, fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: '#0d7a6b', background: '#d1fae5',
              padding: '5px 16px', borderRadius: 20, display: 'inline-block', marginBottom: 12
            }}>Account</span>
            <h1 style={{ fontFamily: 'Sora', fontSize: 30, fontWeight: 800, color: '#0f2942', margin: 0 }}>
              Security Settings
            </h1>
            <p style={{ color: '#64748b', marginTop: 8, fontSize: 14 }}>
              Keep your account safe by updating your password regularly
            </p>
          </div>

          <div className="settings-card">

            {/* Card header */}
            <div className="card-header">
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </div>
                <div>
                  <h2 style={{ fontFamily: 'Sora', fontSize: 18, fontWeight: 700, color: 'white', margin: 0 }}>Change Password</h2>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, margin: '3px 0 0' }}>Secure your account with a strong password</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="card-body">
              <form onSubmit={handleSubmit}>

                {/* Current Password */}
                <div className="field-group">
                  <label className="field-label">Current Password</label>
                  <div className="field-wrap">
                    <div className="field-icon">
                      <svg width="16" height="16" fill="none" stroke="#94a3b8" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
                      </svg>
                    </div>
                    <input
                      type="password" name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleChange} required
                      placeholder="Enter your current password"
                      className="field-input"
                    />
                  </div>
                </div>

                <div className="divider" />

                {/* New Password */}
                <div className="field-group">
                  <label className="field-label">New Password</label>
                  <div className="field-wrap">
                    <div className="field-icon">
                      <svg width="16" height="16" fill="none" stroke="#94a3b8" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                    </div>
                    <input
                      type="password" name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange} required
                      placeholder="Enter a strong new password"
                      className="field-input"
                    />
                  </div>
                  {/* Strength meter */}
                  {formData.newPassword && (
                    <div>
                      <div className="strength-bar">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className={`strength-seg ${i <= strength.score ? strength.color : ''}`} />
                        ))}
                      </div>
                      <p className="strength-label" style={{ color: strength.color === 'weak' ? '#ef4444' : strength.color === 'medium' ? '#f59e0b' : '#0d7a6b' }}>
                        {strength.label} password
                      </p>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="field-group">
                  <label className="field-label">Confirm New Password</label>
                  <div className="field-wrap">
                    <div className="field-icon">
                      <svg width="16" height="16" fill="none" stroke={passwordsMatch ? '#0d7a6b' : passwordsMismatch ? '#ef4444' : '#94a3b8'} strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                    </div>
                    <input
                      type="password" name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange} required
                      placeholder="Re-enter your new password"
                      className="field-input"
                      style={passwordsMatch ? { borderColor: '#0d7a6b', background: '#f0fdf9' } : passwordsMismatch ? { borderColor: '#ef4444', background: '#fff1f2' } : {}}
                    />
                  </div>
                  {passwordsMatch && (
                    <p className="match-hint" style={{ color: '#0d7a6b' }}>
                      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                      Passwords match
                    </p>
                  )}
                  {passwordsMismatch && (
                    <p className="match-hint" style={{ color: '#ef4444' }}>
                      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      Passwords do not match
                    </p>
                  )}
                </div>

                <button type="submit" disabled={loading} className="submit-btn">
                  {loading ? (
                    <>
                      <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
                      Updating Password...
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                      Update Password
                    </>
                  )}
                </button>
              </form>

              {/* Tips */}
              <div className="tip-card">
                <p style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 13, color: '#0d7a6b', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  Password Tips
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {['At least 8 characters long', 'Include uppercase and lowercase letters', 'Add numbers and special characters (!@#$)', 'Avoid using your name or birthdate'].map(tip => (
                    <p key={tip} style={{ fontSize: 12, color: '#0f766e', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <svg width="11" height="11" fill="none" stroke="#0d7a6b" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                      {tip}
                    </p>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* <Contact /> */}
      <Footer />
    </>
  );
};

export default SettingsPage;