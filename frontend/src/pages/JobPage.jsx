// import Contact from '../components/Contact';
import Footer from '../components/Footer';
import workon from '../images/work-on1.webp';
import workon2 from '../images/work-on2.jpg';
import { useEffect, useState } from "react";
import { getAllJobApi } from '../apis/jobApi';
import { Link } from "react-router";

const JobPage = () => {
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
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Satoshi:wght@300;400;500;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');

        :root {
          --navy: #0b2d3a;
          --teal: #00a896;
          --teal-soft: rgba(0,168,150,.1);
          --teal-mid: rgba(0,168,150,.2);
          --amber: #f59e0b;
          --ink: #0f2028;
          --muted: #6b8290;
          --border: #e2e8ec;
          --surface: #ffffff;
          --bg: #f2f5f7;
        }

        .jp2 * { box-sizing: border-box; }

        .jp2 {
          font-family: 'Epilogue', sans-serif;
          background: var(--bg);
        }

        /* ════════════ HERO ════════════ */
        .jp2-hero {
          min-height: 100vh;
          background: var(--surface);
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 60px;
          padding: 80px 72px;
          position: relative;
          overflow: hidden;
        }

        @media (max-width: 1024px) {
          .jp2-hero { grid-template-columns: 1fr; padding: 60px 32px; min-height: auto; gap: 40px; }
          .jp2-hero-right { display: none; }
        }

        .jp2-hero::before {
          content: '';
          position: absolute;
          top: -200px; right: -200px;
          width: 700px; height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,168,150,.06) 0%, transparent 65%);
          pointer-events: none;
        }

        .jp2-hero::after {
          content: '';
          position: absolute;
          bottom: -100px; left: -100px;
          width: 400px; height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(11,45,58,.04) 0%, transparent 65%);
          pointer-events: none;
        }

        /* Left */
        .jp2-hero-left { position: relative; z-index: 1; }

        .jp2-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--teal-soft);
          border: 1px solid var(--teal-mid);
          color: var(--teal);
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 100px;
          margin-bottom: 24px;
        }

        .jp2-eyebrow-dot {
          width: 7px; height: 7px;
          background: var(--teal);
          border-radius: 50%;
          animation: pulse 1.8s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: .5; transform: scale(.7); }
        }

        .jp2-hero-title {
          font-size: clamp(2.6rem, 5vw, 4rem);
          font-weight: 900;
          color: var(--ink);
          line-height: 1.08;
          letter-spacing: -.03em;
          margin-bottom: 18px;
        }

        .jp2-hero-title em {
          font-style: normal;
          color: var(--teal);
          position: relative;
        }

        .jp2-hero-title em::after {
          content: '';
          position: absolute;
          bottom: 2px; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--teal), transparent);
          border-radius: 2px;
        }

        .jp2-hero-sub {
          color: var(--muted);
          font-size: 1.05rem;
          font-weight: 400;
          line-height: 1.65;
          margin-bottom: 36px;
        }

        /* Search bar */
        .jp2-search {
          display: flex;
          align-items: stretch;
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0,0,0,.07);
          max-width: 600px;
          margin-bottom: 20px;
          transition: border-color .18s, box-shadow .18s;
        }

        .jp2-search:focus-within {
          border-color: var(--teal);
          box-shadow: 0 0 0 4px var(--teal-soft), 0 4px 24px rgba(0,0,0,.07);
        }

        .jp2-search-icon {
          padding: 0 16px;
          display: flex;
          align-items: center;
          color: var(--muted);
          flex-shrink: 0;
        }

        .jp2-search-input {
          flex: 1;
          padding: 16px 4px;
          border: none;
          outline: none;
          font-family: 'Epilogue', sans-serif;
          font-size: .92rem;
          color: var(--ink);
          background: transparent;
        }

        .jp2-search-input::placeholder { color: #aab5bb; }

        .jp2-search-divider {
          width: 1px;
          background: var(--border);
          margin: 10px 0;
          flex-shrink: 0;
        }

        .jp2-search-select {
          padding: 0 16px;
          border: none;
          outline: none;
          background: transparent;
          font-family: 'Epilogue', sans-serif;
          font-size: .88rem;
          color: var(--ink);
          cursor: pointer;
          flex-shrink: 0;
        }

        .jp2-search-btn {
          background: var(--navy);
          color: #fff;
          border: none;
          padding: 0 26px;
          font-family: 'Epilogue', sans-serif;
          font-size: .9rem;
          font-weight: 700;
          cursor: pointer;
          transition: background .18s;
          flex-shrink: 0;
        }

        .jp2-search-btn:hover { background: var(--teal); }

        .jp2-popular {
          font-size: .8rem;
          color: var(--muted);
        }

        .jp2-popular strong { color: var(--ink); font-weight: 700; }

        .jp2-popular-tag {
          display: inline-block;
          background: #f0f4f6;
          color: var(--ink);
          padding: 3px 10px;
          border-radius: 6px;
          font-size: .75rem;
          font-weight: 600;
          margin-left: 6px;
          border: 1px solid var(--border);
        }

        /* Right image */
        .jp2-hero-right {
          position: relative;
          display: flex;
          justify-content: center;
          z-index: 1;
        }

        .jp2-img-card {
          position: relative;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: 0 24px 80px rgba(11,45,58,.18);
        }

        .jp2-img-card img {
          height: 480px;
          width: 400px;
          object-fit: cover;
          display: block;
          transition: transform .5s ease;
        }

        .jp2-img-card:hover img { transform: scale(1.03); }

        .jp2-img-badge {
          position: absolute;
          background: var(--surface);
          border-radius: 14px;
          padding: 10px 16px;
          box-shadow: 0 8px 28px rgba(0,0,0,.12);
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: .82rem;
          font-weight: 600;
          color: var(--ink);
          white-space: nowrap;
        }

        .jp2-img-badge.top { top: 20px; left: -20px; }
        .jp2-img-badge.bottom { bottom: 20px; right: -20px; }

        .jp2-badge-icon {
          width: 34px; height: 34px;
          border-radius: 10px;
          background: var(--teal-soft);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 1rem;
        }

        .jp2-badge-stat {
          font-family: 'DM Mono', monospace;
          font-size: 1rem;
          font-weight: 500;
          color: var(--teal);
        }

        .jp2-badge-sub { color: var(--muted); font-size: .72rem; font-weight: 500; }

        .jp2-badge-avatars {
          display: flex;
        }

        .jp2-badge-avatar {
          width: 28px; height: 28px;
          border-radius: 50%;
          border: 2px solid var(--surface);
          object-fit: cover;
          margin-left: -8px;
        }

        .jp2-badge-avatar:first-child { margin-left: 0; }

        /* ════════════ JOB LIST ════════════ */
        .jp2-jobs {
          padding: 80px 0;
          background: var(--bg);
        }

        .jp2-jobs-header {
          max-width: 1100px;
          margin: 0 auto 44px;
          padding: 0 32px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .jp2-jobs-title {
          font-size: clamp(1.8rem, 4vw, 2.5rem);
          font-weight: 900;
          color: var(--ink);
          letter-spacing: -.025em;
          line-height: 1.1;
        }

        .jp2-jobs-count {
          font-family: 'DM Mono', monospace;
          font-size: .8rem;
          color: var(--muted);
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 7px 16px;
          border-radius: 100px;
        }

        .jp2-jobs-count span {
          color: var(--teal);
          font-weight: 700;
        }

        .jp2-grid {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 32px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        @media (max-width: 1024px) { .jp2-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .jp2-grid { grid-template-columns: 1fr; padding: 0 16px; } }

        /* ── Job card ── */
        .jp2-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 0;
          transition: transform .22s, box-shadow .22s, border-color .22s;
          position: relative;
          overflow: hidden;
        }

        .jp2-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 52px rgba(11,45,58,.1);
          border-color: rgba(0,168,150,.25);
        }

        .jp2-card-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 16px;
        }

        .jp2-card-logo {
          width: 44px; height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--teal-soft), var(--teal-mid));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          font-weight: 900;
          color: var(--teal);
          flex-shrink: 0;
          border: 1px solid var(--teal-mid);
        }

        .jp2-card-type {
          font-size: .68rem;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
          color: var(--amber);
          background: rgba(245,158,11,.08);
          border: 1px solid rgba(245,158,11,.2);
          padding: 3px 10px;
          border-radius: 100px;
          white-space: nowrap;
        }

        .jp2-card-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--ink);
          margin-bottom: 4px;
          line-height: 1.3;
          transition: color .18s;
        }

        .jp2-card:hover .jp2-card-title { color: var(--teal); }

        .jp2-card-company {
          font-size: .8rem;
          color: var(--muted);
          font-weight: 500;
        }

        .jp2-card-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 12px 0 14px;
          flex-wrap: wrap;
        }

        .jp2-meta-item {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: .75rem;
          color: var(--muted);
          font-weight: 500;
        }

        .jp2-salary {
          font-family: 'DM Mono', monospace;
          font-size: .82rem;
          font-weight: 500;
          color: #16a34a;
          background: rgba(22,163,74,.07);
          border: 1px solid rgba(22,163,74,.15);
          padding: 4px 12px;
          border-radius: 8px;
          margin-bottom: 14px;
          display: inline-block;
        }

        .jp2-card-desc {
          font-size: .82rem;
          color: var(--muted);
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 20px;
          flex: 1;
        }

        .jp2-card-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          background: var(--navy);
          color: #fff;
          padding: 12px 20px;
          border-radius: 12px;
          font-weight: 700;
          font-size: .85rem;
          text-decoration: none;
          transition: background .18s, transform .12s, box-shadow .18s;
          box-shadow: 0 3px 12px rgba(11,45,58,.2);
        }

        .jp2-card-cta:hover {
          background: var(--teal);
          box-shadow: 0 6px 20px rgba(0,168,150,.3);
          transform: translateY(-1px);
        }

        .jp2-card-cta svg { transition: transform .18s; }
        .jp2-card-cta:hover svg { transform: translateX(3px); }
      `}</style>

      <div className="jp2">

        {/* ═══ HERO ═══ */}
        <section className="jp2-hero">

          {/* Left */}
          <div className="jp2-hero-left">
            <div className="jp2-eyebrow">
              <span className="jp2-eyebrow-dot" />
              Now Hiring
            </div>

            <h1 className="jp2-hero-title">
              Find the <em>perfect</em><br />job for you
            </h1>

            <p className="jp2-hero-sub">
              Fill your next role in hours, not weeks.<br />
              Search thousands of listings — completely free.
            </p>

            <form className="jp2-search">
              <div className="jp2-search-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>

              <input
                className="jp2-search-input"
                placeholder="Job title or keyword…"
                type="text"
              />

              <div className="jp2-search-divider" />

              <select className="jp2-search-select">
                <option>Delhi</option>
                <option>Pune</option>
                <option>Ahmedabad</option>
                <option>Other</option>
              </select>

              <button type="submit" className="jp2-search-btn">Search</button>
            </form>

            <p className="jp2-popular">
              Trending:
              <span className="jp2-popular-tag">Cloud</span>
              <span className="jp2-popular-tag">DBT</span>
              <span className="jp2-popular-tag">Content Editor</span>
            </p>
          </div>

          {/* Right */}
          <div className="jp2-hero-right">
            <div className="jp2-img-card">
              <img src={workon} alt="Professional at work" />
            </div>

            <div className="jp2-img-badge top">
              <div className="jp2-badge-icon">🔔</div>
              <div>
                <div>Job Alert</div>
                <div className="jp2-badge-sub">Subscribe for updates</div>
              </div>
            </div>

            <div className="jp2-img-badge bottom">
              <div className="jp2-badge-avatars">
                <img src={workon2} className="jp2-badge-avatar" alt="" />
                <img src={workon2} className="jp2-badge-avatar" alt="" />
                <img src={workon2} className="jp2-badge-avatar" alt="" />
              </div>
              <div>
                <div className="jp2-badge-stat">5k+</div>
                <div className="jp2-badge-sub">Candidates hired</div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ JOB LIST ═══ */}
        <section className="jp2-jobs">
          <div className="jp2-jobs-header">
            <h2 className="jp2-jobs-title">Available Openings</h2>
            <div className="jp2-jobs-count">
              <span>{jobs.length}</span> jobs found
            </div>
          </div>

          <div className="jp2-grid">
            {jobs?.map((job) => (
              <div key={job._id} className="jp2-card">

                <div className="jp2-card-head">
                  <div className="jp2-card-logo">
                    {job.company?.[0]?.toUpperCase() || "J"}
                  </div>
                  <span className="jp2-card-type">{job.jobType}</span>
                </div>

                <div className="jp2-card-title">{job.title}</div>
                <div className="jp2-card-company">{job.company}</div>

                <div className="jp2-card-meta">
                  <span className="jp2-meta-item">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    {job.location}
                  </span>
                  <span className="jp2-meta-item">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="3"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
                    </svg>
                    {job.experience}
                  </span>
                </div>

                <div className="jp2-salary">{job.salary}</div>

                <p className="jp2-card-desc">{job.description}</p>

                <Link to={`/home/jobs/details/${job._id}`} className="jp2-card-cta">
                  View & Apply
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* <Contact /> */}
        <Footer />
      </div>
    </>
  );
};

export default JobPage;