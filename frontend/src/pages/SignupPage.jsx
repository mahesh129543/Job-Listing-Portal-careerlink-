import { userSignupApi } from "../features/Actions/userActions";
import bgimage from "../images/bg-login.jpg"
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .signup-root { font-family: 'DM Sans', sans-serif; }
  .signup-root h1, .signup-root .sora { font-family: 'Sora', sans-serif; }

  .signup-card {
    background: rgba(255,255,255,0.10);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.22);
    border-radius: 28px;
    box-shadow: 0 32px 80px rgba(0,0,0,0.35);
    width: 440px;
    max-width: 95vw;
    padding: 40px 36px;
    position: relative;
    z-index: 10;
  }

  /* Glow top accent */
  .signup-card::before {
    content: '';
    position: absolute;
    top: 0; left: 50%; transform: translateX(-50%);
    width: 60%; height: 2px;
    background: linear-gradient(90deg, transparent, rgba(13,122,107,0.8), transparent);
    border-radius: 2px;
  }

  .role-toggle {
    display: flex;
    background: rgba(255,255,255,0.12);
    border: 1px solid rgba(255,255,255,0.18);
    border-radius: 14px;
    padding: 5px;
    gap: 4px;
    width: 100%;
    margin-bottom: 24px;
  }

  .role-btn {
    flex: 1; padding: 9px 0; border-radius: 10px;
    font-family: 'Sora', sans-serif; font-weight: 600; font-size: 13px;
    border: none; cursor: pointer; transition: all 0.25s;
    color: rgba(255,255,255,0.65); background: transparent;
    letter-spacing: 0.02em;
  }
  .role-btn.active {
    background: linear-gradient(135deg, #0f2942, #0d7a6b);
    color: white;
    box-shadow: 0 4px 16px rgba(15,41,66,0.4);
  }
  .role-btn:not(.active):hover { background: rgba(255,255,255,0.1); color: white; }

  .field-wrap {
    width: 100%;
    margin-bottom: 14px;
  }
  .field-inner {
    display: flex; align-items: center; gap: 10px;
    background: rgba(255,255,255,0.12);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 13px;
    padding: 12px 16px;
    transition: border-color 0.2s, background 0.2s;
  }
  .field-inner:focus-within {
    border-color: rgba(13,122,107,0.7);
    background: rgba(255,255,255,0.16);
    box-shadow: 0 0 0 3px rgba(13,122,107,0.15);
  }
  .field-inner input {
    flex: 1; background: transparent; border: none; outline: none;
    font-family: 'DM Sans', sans-serif; font-size: 14px;
    color: white; font-weight: 400;
  }
  .field-inner input::placeholder { color: rgba(255,255,255,0.45); }
  .field-error {
    color: #fca5a5; font-size: 12px; margin: 4px 0 0 4px;
    font-family: 'DM Sans'; font-weight: 500;
    display: flex; align-items: center; gap: 4px;
  }

  .signup-btn {
    width: 100%; padding: 13px;
    background: linear-gradient(135deg, #0f2942 0%, #0d7a6b 100%);
    color: white; border: none; border-radius: 13px;
    font-family: 'Sora', sans-serif; font-weight: 700; font-size: 15px;
    cursor: pointer; transition: all 0.25s; margin-top: 6px;
    letter-spacing: 0.02em;
    box-shadow: 0 4px 20px rgba(15,41,66,0.35);
  }
  .signup-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(15,41,66,0.45);
  }
  .signup-btn:disabled { opacity: 0.65; cursor: not-allowed; }

  .divider {
    display: flex; align-items: center; gap: 12px;
    margin: 22px 0;
  }
  .divider-line {
    flex: 1; height: 1px; background: rgba(255,255,255,0.15);
  }
  .divider-text {
    font-size: 12px; color: rgba(255,255,255,0.4); font-weight: 500;
    font-family: 'Sora';
  }

  .social-btn {
    flex: 1; padding: 9px; border-radius: 11px;
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.18);
    color: white; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 7px;
    font-family: 'DM Sans'; font-size: 13px; font-weight: 500;
    transition: all 0.2s;
  }
  .social-btn:hover { background: rgba(255,255,255,0.18); }

  .overlay-bg {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(10,20,40,0.55) 0%, rgba(5,40,35,0.5) 100%);
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .signup-card { animation: fadeUp 0.45s ease both; }
`;

const FieldIcon = ({ d, d2 }) => (
  <svg width="16" height="16" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <path d={d} />
    {d2 && <path d={d2} />}
  </svg>
);

const SignupPage = ({ setToggle }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [role, setrole] = useState("Job Seeker");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const userData = { ...data, role };
      const res = await dispatch(userSignupApi(userData));
      if (res.success) {
        navigate("/");
        toast.success("Registered Successfully ✅");
      }
    } catch (error) {
      console.log("error in submiting", error);
      toast.error(error?.res?.message || "Fail in signup");
    } finally {
      setLoading(false);
      reset();
    }
  };

  return (
    <>
      <style>{styles}</style>
      <section className="signup-root" style={{ minHeight: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>

        {/* Background */}
        <img src={bgimage} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div className="overlay-bg" />

        {/* Left branding — desktop only */}
        <div style={{ position: 'absolute', left: '6%', top: '50%', transform: 'translateY(-50%)', zIndex: 5, display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 340 }}>
          <div>
            <h1 style={{ fontFamily: 'Sora', fontSize: 42, fontWeight: 800, color: 'white', margin: 0, lineHeight: 1.1 }}>
              Start Your<br />
              <span style={{ color: '#0ea88f' }}>Career</span> Today
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, marginTop: 14, lineHeight: 1.7 }}>
              Join thousands of professionals finding their dream jobs on our platform.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Create your free profile', 'Apply to top companies', 'Get matched instantly'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg,#0f2942,#0d7a6b)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="11" height="11" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, fontFamily: 'DM Sans' }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card */}
        <div className="signup-card" style={{ marginLeft: 'auto', marginRight: '8%' }}>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg, #0f2942, #0d7a6b)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <h1 style={{ fontFamily: 'Sora', fontSize: 26, fontWeight: 800, color: 'white', margin: '0 0 4px' }}>Create Account</h1>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: 0 }}>Choose your role to get started</p>
          </div>

          {/* Role toggle */}
          <div className="role-toggle">
            <button type="button" className={`role-btn ${role === 'Job Seeker' ? 'active' : ''}`} onClick={() => setrole("Job Seeker")}>
              👤 Job Seeker
            </button>
            <button type="button" className={`role-btn ${role === 'Employer' ? 'active' : ''}`} onClick={() => setrole("Employer")}>
              🏢 Employer
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column' }}>

            {/* Full Name */}
            <div className="field-wrap">
              <div className="field-inner">
                <FieldIcon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" d2="M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
                <input {...register("fullName", { required: "Full name is required" })} placeholder="Full Name" type="text" />
              </div>
              {errors.fullName && <p className="field-error">⚠ {errors.fullName.message}</p>}
            </div>

            {/* Username */}
            <div className="field-wrap">
              <div className="field-inner">
                <FieldIcon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" d2="M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
                <input {...register("username", { required: "Username is required" })} placeholder="Username" type="text" />
              </div>
              {errors.username && <p className="field-error">⚠ {errors.username.message}</p>}
            </div>

            {/* Email */}
            <div className="field-wrap">
              <div className="field-inner">
                <FieldIcon d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" d2="M22 6l-10 7L2 6" />
                <input {...register("email", { required: "Email is required" })} placeholder="Email address" type="email" />
              </div>
              {errors.email && <p className="field-error">⚠ {errors.email.message}</p>}
            </div>

            {/* Mobile */}
            <div className="field-wrap">
              <div className="field-inner">
                <FieldIcon d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                <input {...register("mobile", { required: "Mobile number is required" })} placeholder="Mobile number" type="text" />
              </div>
              {errors.mobile && <p className="field-error">⚠ {errors.mobile.message}</p>}
            </div>

            {/* Password */}
            <div className="field-wrap">
              <div className="field-inner">
                <FieldIcon d="M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2z" d2="M7 11V7a5 5 0 0 1 10 0v4" />
                <input {...register("password", { required: "Password is required" })} placeholder="Password" type="password" />
              </div>
              {errors.password && <p className="field-error">⚠ {errors.password.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="signup-btn">
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
                  Creating Account...
                </span>
              ) : (
                'Create Account →'
              )}
            </button>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </form>

          {/* Divider */}
          <div className="divider">
            <div className="divider-line" />
            <span className="divider-text">or continue with</span>
            <div className="divider-line" />
          </div>

          {/* Social */}
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { label: 'Google', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" opacity=".8"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" opacity=".6"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" opacity=".4"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" opacity=".5"/></svg> },
              { label: 'Facebook', icon: <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
            ].map(s => (
              <button key={s.label} type="button" className="social-btn">
                {s.icon}
                {s.label}
              </button>
            ))}
          </div>

          {/* Switch to login */}
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.55)', fontSize: 13, marginTop: 20, margin: '20px 0 0' }}>
            Already have an account?{' '}
            <span onClick={() => setToggle(prev => !prev)} style={{ color: '#0ea88f', fontWeight: 700, cursor: 'pointer', fontFamily: 'Sora' }}>
              Sign In
            </span>
          </p>
        </div>

      </section>
    </>
  );
};

export default SignupPage;