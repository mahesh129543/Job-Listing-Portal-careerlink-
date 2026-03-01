import Homepng from '../images/Home-page1.webp'
import { useEffect, useState } from "react";
import { getAllJobApi } from '../apis/jobApi';
import { Link } from "react-router";
// import Contact from '../components/Contact'
import Footer from '../components/Footer'

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

  .home-root { font-family: 'DM Sans', sans-serif; }
  .home-root h1, .home-root h2, .home-root h3, .home-sora { font-family: 'Sora', sans-serif; }

  /* Hero background */
  .hero-bg {
    background: #ffffff;
    position: relative;
    overflow: hidden;
  }
  .hero-bg::before {
    content: '';
    position: absolute;
    top: -120px; right: -80px;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(10,61,76,0.05) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }
  .hero-bg::after {
    content: '';
    position: absolute;
    bottom: -100px; left: -60px;
    width: 400px; height: 400px;
    background: radial-gradient(circle, rgba(13,122,107,0.06) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }

  /* Floating badge on image */
  .float-badge {
    position: absolute;
    background: white;
    border-radius: 14px;
    padding: 10px 16px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.12);
    border: 1px solid rgba(255,255,255,0.8);
    font-family: 'Sora', sans-serif;
    font-weight: 700;
    font-size: 13px;
    color: #0f2942;
    display: flex;
    align-items: center;
    gap: 8px;
    animation: floatBadge 3s ease-in-out infinite;
  }
  .float-badge-2 { animation-delay: 1.5s; }

  @keyframes floatBadge {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }

  /* Hero CTA button */
  .btn-hero {
    background: linear-gradient(135deg, #0f2942 0%, #1a4a6e 100%);
    color: white; border: none;
    padding: 14px 32px; border-radius: 14px;
    font-family: 'Sora', sans-serif; font-weight: 700; font-size: 15px;
    cursor: pointer; transition: all 0.25s;
    display: inline-flex; align-items: center; gap: 8px;
    text-decoration: none; letter-spacing: 0.01em;
    box-shadow: 0 4px 20px rgba(15,41,66,0.25);
  }
  .btn-hero:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(15,41,66,0.35);
  }

  .btn-hero-outline {
    background: transparent;
    color: #0f2942; border: 2px solid #0f2942;
    padding: 12px 28px; border-radius: 14px;
    font-family: 'Sora', sans-serif; font-weight: 600; font-size: 14px;
    cursor: pointer; transition: all 0.2s;
    display: inline-flex; align-items: center; gap: 8px;
    text-decoration: none;
  }
  .btn-hero-outline:hover { background: #0f2942; color: white; }

  /* Stats pill */
  .stat-pill {
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    padding: 14px 20px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.06);
    text-align: center;
  }

  /* Jobs section */
  .jobs-section {
    background: linear-gradient(160deg, #f0f4f8 0%, #e8f4f1 100%);
    padding: 80px 0;
    position: relative;
  }
  .jobs-section::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #cbd5e1, transparent);
  }

  /* Job card */
  .job-card {
    background: white;
    border-radius: 20px;
    padding: 24px;
    border: 1px solid #f1f5f9;
    box-shadow: 0 2px 12px rgba(0,0,0,0.05);
    transition: all 0.25s;
    display: flex;
    flex-direction: column;
    gap: 12px;
    position: relative;
    overflow: hidden;
  }
  .job-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 4px; height: 100%;
    background: linear-gradient(#0f2942, #0d7a6b);
    opacity: 0;
    transition: opacity 0.2s;
  }
  .job-card:hover {
    box-shadow: 0 12px 40px rgba(0,0,0,0.1);
    transform: translateY(-4px);
    border-color: #e2e8f0;
  }
  .job-card:hover::before { opacity: 1; }

  .job-type-tag {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 4px 12px; border-radius: 20px;
    font-family: 'Sora', sans-serif; font-size: 11px; font-weight: 700;
    letter-spacing: 0.04em; text-transform: uppercase;
  }

  .btn-apply {
    display: block; text-align: center;
    background: linear-gradient(135deg, #0f2942, #0d7a6b);
    color: white; text-decoration: none;
    padding: 11px 20px; border-radius: 12px;
    font-family: 'Sora', sans-serif; font-weight: 700; font-size: 13px;
    transition: all 0.2s; margin-top: auto;
    letter-spacing: 0.02em;
  }
  .btn-apply:hover {
    box-shadow: 0 6px 20px rgba(15,41,66,0.3);
    transform: translateY(-1px);
  }

  /* Features strip */
  .feature-chip {
    display: flex; align-items: center; gap: 10px;
    background: white; border: 1px solid #e2e8f0;
    border-radius: 12px; padding: 14px 20px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  }

  /* Animations */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp 0.5s ease both; }
  .delay-1 { animation-delay: 0.1s; }
  .delay-2 { animation-delay: 0.2s; }
  .delay-3 { animation-delay: 0.3s; }
  .delay-4 { animation-delay: 0.4s; }
  .delay-5 { animation-delay: 0.5s; }
  .delay-6 { animation-delay: 0.6s; }

  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
  .scale-in { animation: scaleIn 0.5s ease both; }

  /* Responsive grid */
  .jobs-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  @media (max-width: 1024px) {
    .jobs-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 640px) {
    .jobs-grid { grid-template-columns: 1fr; }
    .hero-inner { flex-direction: column-reverse !important; }
    .hero-text { text-align: center; align-items: center !important; }
    .stat-row { justify-content: center !important; }
  }
`;

const jobTypeStyle = (type) => {
  if (!type) return { bg: '#f1f5f9', color: '#475569' };
  const t = type.toLowerCase();
  if (t.includes('full')) return { bg: '#eff6ff', color: '#1d4ed8' };
  if (t.includes('part')) return { bg: '#fff7ed', color: '#c2410c' };
  if (t.includes('remote')) return { bg: '#f0fdf4', color: '#15803d' };
  if (t.includes('contract')) return { bg: '#fdf4ff', color: '#7e22ce' };
  return { bg: '#f0fdf9', color: '#0d7a6b' };
};

const HomePage = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    async function fetchJobs() {
      try {
        const res = await getAllJobApi();
        setJobs(res.data.job);
      } catch (err) {
        console.log("Error while fetching jobs", err);
      }
    }
    fetchJobs();
  }, []);

  return (
    <>
      <style>{styles}</style>
      <section className="home-root" style={{ width: '100%' }}>

        {/* ===== HERO ===== */}
        <div className="hero-bg" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '60px 5%' }}>
          <div className="hero-inner" style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 60 }}>

            {/* Left */}
            <div className="hero-text fade-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24 }}>

              {/* Eyebrow */}
              <span style={{
                fontFamily: 'Sora', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em',
                textTransform: 'uppercase', color: '#0d7a6b',
                background: '#d1fae5', padding: '6px 16px', borderRadius: 20,
                display: 'inline-block'
              }}>
                #1 Job Portal Platform
              </span>

              <h1 style={{ fontFamily: 'Sora', fontSize: 52, fontWeight: 800, lineHeight: 1.1, color: '#0f2942', margin: 0 }}>
                Find Your{' '}
                <span style={{ position: 'relative', display: 'inline-block' }}>
                  Dream
                  <span style={{
                    position: 'absolute', bottom: 4, left: 0, right: 0, height: 6,
                    background: 'linear-gradient(90deg, #0d7a6b, #0ea88f)',
                    borderRadius: 3, opacity: 0.35
                  }} />
                </span>
                {' '}Job<br />
                <span style={{ color: '#0d7a6b' }}>Matched</span> to Your Skills
              </h1>

              <p style={{ fontFamily: 'DM Sans', fontSize: 17, color: '#64748b', lineHeight: 1.75, maxWidth: 480, margin: 0 }}>
                Connect with top employers, build your professional profile, upload your resume, and apply to your perfect role — all in one place.
              </p>

              {/* CTAs */}
              <div className="stat-row" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/home/jobs" className="btn-hero">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  Browse Jobs
                </Link>
                <Link to="/home/profile" className="btn-hero-outline">
                  Build Profile
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
              </div>

              {/* Stats row */}
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 8 }}>
                {[
                  { value: '200+', label: 'Active Users' },
                  { value: '99%', label: 'Success Rate' },
                  { value: `${jobs.length}+`, label: 'Live Jobs' },
                ].map((s) => (
                  <div key={s.label} className="stat-pill">
                    <p style={{ fontFamily: 'Sora', fontWeight: 800, fontSize: 20, color: '#0f2942', margin: 0 }}>{s.value}</p>
                    <p style={{ fontSize: 12, color: '#94a3b8', margin: 0, fontWeight: 500 }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — image */}
            <div className="scale-in" style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative', maxWidth: 480 }}>
              {/* Decorative ring */}
              <div style={{
                position: 'absolute', inset: -16,
                borderRadius: 32,
                background: 'linear-gradient(135deg, rgba(10,61,76,0.08), rgba(13,122,107,0.08))',
                zIndex: 0
              }} />

              <div style={{ position: 'relative', zIndex: 1, borderRadius: 28, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.14)', border: '4px solid white' }}>
                <img
                  src={Homepng}
                  alt="Job portal"
                  style={{ width: 380, height: 420, objectFit: 'cover', display: 'block' }}
                />
                {/* Dark overlay at bottom */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(transparent, rgba(10,30,50,0.4))' }} />
              </div>

              {/* Floating badges */}
              <div className="float-badge" style={{ top: 24, right: -20, zIndex: 2 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
                99% Job Success
              </div>
              <div className="float-badge float-badge-2" style={{ bottom: 40, left: -24, zIndex: 2 }}>
                <svg width="14" height="14" fill="none" stroke="#0d7a6b" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                Instant Apply
              </div>
            </div>
          </div>
        </div>

        {/* ===== FEATURES STRIP ===== */}
        <div style={{ background: '#0f2942', padding: '28px 5%' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {[
              { icon: '🎯', title: 'Smart Matching', desc: 'AI-powered job recommendations' },
              { icon: '📄', title: 'Easy Apply', desc: 'One-click resume submissions' },
              { icon: '🏢', title: 'Top Employers', desc: 'Verified company listings' },
              { icon: '🔔', title: 'Job Alerts', desc: 'Get notified instantly' },
            ].map((f) => (
              <div key={f.title} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 24 }}>{f.icon}</span>
                <div>
                  <p style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 13, color: 'white', margin: 0 }}>{f.title}</p>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', margin: 0 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== JOBS SECTION ===== */}
        <div className="jobs-section">
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 5%' }}>

            {/* Section header */}
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <span style={{
                fontFamily: 'Sora', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em',
                textTransform: 'uppercase', color: '#0d7a6b',
                background: '#d1fae5', padding: '5px 14px', borderRadius: 20,
                display: 'inline-block', marginBottom: 14
              }}>Live Openings</span>
              <h2 style={{ fontFamily: 'Sora', fontSize: 36, fontWeight: 800, color: '#0f2942', margin: '0 0 12px' }}>
                Available Job Openings
              </h2>
              <p style={{ color: '#64748b', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>
                Explore the latest opportunities from companies actively hiring right now.
              </p>
            </div>

            {/* Jobs grid */}
            {jobs.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
                <svg width="48" height="48" fill="none" stroke="#cbd5e1" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: '0 auto 12px', display: 'block' }}><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                <p style={{ fontFamily: 'Sora', fontWeight: 600 }}>No jobs available yet.</p>
              </div>
            ) : (
              <div className="jobs-grid">
                {jobs.slice(0, 6).map((job, i) => {
                  const typeStyle = jobTypeStyle(job.jobType);
                  return (
                    <div key={job._id} className={`job-card fade-up delay-${Math.min(i + 1, 6)}`}>

                      {/* Company initial avatar */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{
                          width: 44, height: 44, borderRadius: 12,
                          background: 'linear-gradient(135deg, #0f2942, #0d7a6b)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <span style={{ fontFamily: 'Sora', fontWeight: 800, fontSize: 18, color: 'white' }}>
                            {job.company?.[0]?.toUpperCase() || '?'}
                          </span>
                        </div>
                        <span className="job-type-tag" style={{ background: typeStyle.bg, color: typeStyle.color }}>
                          {job.jobType}
                        </span>
                      </div>

                      {/* Title + company */}
                      <div>
                        <h2 style={{ fontFamily: 'Sora', fontSize: 17, fontWeight: 700, color: '#0f2942', margin: '0 0 4px', lineHeight: 1.3 }}>
                          {job.title}
                        </h2>
                        <p style={{ fontSize: 13, color: '#64748b', margin: 0, fontWeight: 500 }}>{job.company}</p>
                      </div>

                      {/* Meta */}
                      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#94a3b8' }}>
                          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                          {job.location}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#16a34a', fontWeight: 600 }}>
                          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                          {job.salary}
                        </span>
                      </div>

                      {/* Description */}
                      <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.65, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {job.description}
                      </p>

                      {/* CTA */}
                      <Link to={`/home/jobs/details/${job._id}`} className="btn-apply">
                        View & Apply →
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}

            {/* View all button */}
            {jobs.length > 6 && (
              <div style={{ textAlign: 'center', marginTop: 48 }}>
                <Link to="/home/jobs" className="btn-hero">
                  View All {jobs.length} Jobs
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
              </div>
            )}
          </div>
        </div>

      </section>

      {/* <Contact /> */}
      <Footer />
    </>
  );
}

export default HomePage;