import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { delelteJobPostApi, getMyJobPostApi } from "../apis/jobApi";
import { toast } from "react-toastify";
// import Contact from "../components/Contact";
import Footer from "../components/Footer";

const JobPostPage = () => {
  const [myJobs, setMyJobs] = useState([]);

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const res = await getMyJobPostApi();
      setMyJobs(res.jobs);
    } catch (error) {
      console.log("Error fetching employer jobs", error);
    }
  };

  const deletePost = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job post?")) return;
    try {
      await delelteJobPostApi(id);
      toast.success("Job post deleted successfully ✅");
      fetchMyJobs();
    } catch (error) {
      toast.error("Failed to delete job ❌");
      console.log(error);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

        :root {
          --navy: #0b2d3a;
          --teal: #00a896;
          --teal-light: rgba(0,168,150,.1);
          --teal-mid: rgba(0,168,150,.18);
          --danger: #e5534b;
          --danger-light: rgba(229,83,75,.08);
          --ink: #1a2f38;
          --muted: #7a8f96;
          --border: #e4eaed;
          --surface: #ffffff;
          --bg: #f0f4f6;
        }

        .jp-page * { box-sizing: border-box; }

        .jp-page {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          background: var(--bg);
          background-image:
            radial-gradient(ellipse 80% 50% at 10% 0%, rgba(0,168,150,.07) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 90% 100%, rgba(11,45,58,.06) 0%, transparent 60%);
        }

        /* ── Hero strip ── */
        .jp-hero {
          background: var(--navy);
          padding: 56px 24px 40px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .jp-hero::before {
          content: '';
          position: absolute;
          top: -60px; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 300px;
          background: radial-gradient(ellipse, rgba(0,168,150,.2) 0%, transparent 70%);
          pointer-events: none;
        }

        .jp-hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: var(--teal-mid);
          border: 1px solid rgba(0,168,150,.3);
          color: #5de0d4;
          font-size: .72rem;
          font-weight: 600;
          letter-spacing: .1em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 100px;
          margin-bottom: 20px;
        }

        .jp-hero-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(2.2rem, 5vw, 3.4rem);
          font-weight: 900;
          color: #fff;
          line-height: 1.1;
          letter-spacing: -.02em;
          margin-bottom: 10px;
        }

        .jp-hero-title span { color: #00d4c2; }

        .jp-hero-sub {
          color: rgba(255,255,255,.5);
          font-size: .95rem;
          font-weight: 300;
          margin-bottom: 28px;
        }

        .jp-hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--teal);
          color: #fff;
          padding: 13px 26px;
          border-radius: 13px;
          font-weight: 600;
          font-size: .9rem;
          text-decoration: none;
          transition: background .18s, transform .18s, box-shadow .18s;
          box-shadow: 0 4px 20px rgba(0,168,150,.4);
          position: relative;
          z-index: 1;
        }

        .jp-hero-cta:hover {
          background: #00c4b2;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(0,168,150,.5);
        }

        /* ── Count bar ── */
        .jp-count-bar {
          max-width: 1100px;
          margin: -22px auto 0;
          padding: 0 24px;
          position: relative;
          z-index: 2;
        }

        .jp-count-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 12px 20px;
          box-shadow: 0 4px 20px rgba(0,0,0,.07);
          font-size: .85rem;
          color: var(--muted);
          font-weight: 500;
        }

        .jp-count-num {
          font-family: 'Fraunces', serif;
          font-size: 1.4rem;
          font-weight: 900;
          color: var(--navy);
          line-height: 1;
        }

        /* ── Grid ── */
        .jp-grid-wrap {
          max-width: 1100px;
          margin: 0 auto;
          padding: 36px 24px 80px;
        }

        .jp-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }

        @media (max-width: 768px) { .jp-grid { grid-template-columns: 1fr; } }

        /* ── Card ── */
        .jp-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 22px;
          padding: 28px 26px 22px;
          display: flex;
          flex-direction: column;
          gap: 0;
          transition: transform .22s, box-shadow .22s, border-color .22s;
          position: relative;
          overflow: hidden;
        }

        .jp-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--teal), #00d4c2);
          opacity: 0;
          transition: opacity .22s;
        }

        .jp-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,.09);
          border-color: rgba(0,168,150,.2);
        }

        .jp-card:hover::before { opacity: 1; }

        .jp-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
        }

        .jp-card-logo {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: var(--teal-light);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-family: 'Fraunces', serif;
          font-size: 1.3rem;
          font-weight: 900;
          color: var(--teal);
        }

        .jp-card-title-wrap { flex: 1; }

        .jp-card-title {
          font-family: 'Fraunces', serif;
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--navy);
          line-height: 1.2;
          margin-bottom: 3px;
          transition: color .18s;
        }

        .jp-card:hover .jp-card-title { color: var(--teal); }

        .jp-card-company {
          font-size: .83rem;
          font-weight: 600;
          color: var(--muted);
        }

        .jp-card-location {
          font-size: .78rem;
          color: var(--muted);
          margin-top: 3px;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .jp-status-badge {
          flex-shrink: 0;
          background: rgba(34,197,94,.1);
          color: #16a34a;
          border: 1px solid rgba(34,197,94,.2);
          font-size: .68rem;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 100px;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .jp-status-badge::before {
          content: '';
          width: 6px; height: 6px;
          background: #22c55e;
          border-radius: 50%;
          display: inline-block;
        }

        /* ── Detail chips ── */
        .jp-chips {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-bottom: 20px;
        }

        .jp-chip {
          background: #f6f8fa;
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 9px 12px;
          font-size: .78rem;
          color: var(--ink);
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .jp-chip-label {
          font-size: .65rem;
          color: var(--muted);
          font-weight: 600;
          letter-spacing: .05em;
          text-transform: uppercase;
        }

        .jp-chip-val {
          font-weight: 600;
          color: var(--ink);
          font-size: .82rem;
        }

        /* ── Actions ── */
        .jp-card-actions {
          display: flex;
          gap: 10px;
          margin-top: auto;
        }

        .jp-btn-applicants {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 11px 16px;
          background: var(--teal-light);
          color: var(--teal);
          border: 1px solid rgba(0,168,150,.2);
          border-radius: 12px;
          font-weight: 600;
          font-size: .83rem;
          text-decoration: none;
          transition: background .15s, border-color .15s, transform .12s;
        }

        .jp-btn-applicants:hover {
          background: var(--teal-mid);
          border-color: rgba(0,168,150,.35);
          transform: translateX(2px);
        }

        .jp-btn-delete {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 11px 16px;
          background: var(--danger-light);
          color: var(--danger);
          border: 1px solid rgba(229,83,75,.15);
          border-radius: 12px;
          font-weight: 600;
          font-size: .83rem;
          cursor: pointer;
          transition: background .15s, border-color .15s;
        }

        .jp-btn-delete:hover {
          background: rgba(229,83,75,.14);
          border-color: rgba(229,83,75,.3);
        }

        /* ── Card footer ── */
        .jp-card-footer {
          margin-top: 16px;
          padding-top: 14px;
          border-top: 1px solid var(--border);
          font-size: .72rem;
          color: var(--muted);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* ── Empty state ── */
        .jp-empty {
          max-width: 440px;
          margin: 60px auto 0;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 26px;
          padding: 52px 40px;
          text-align: center;
          box-shadow: 0 8px 32px rgba(0,0,0,.05);
        }

        .jp-empty-icon {
          width: 72px;
          height: 72px;
          border-radius: 22px;
          background: var(--teal-light);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
        }

        .jp-empty-title {
          font-family: 'Fraunces', serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 10px;
        }

        .jp-empty-sub {
          color: var(--muted);
          font-size: .9rem;
          line-height: 1.6;
          font-weight: 300;
          margin-bottom: 28px;
        }
      `}</style>

      <div className="jp-page">

        {/* ── Hero ── */}
        <div className="jp-hero">
          <div className="jp-hero-eyebrow">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="#5de0d4">
              <circle cx="5" cy="5" r="5"/>
            </svg>
            Employer Dashboard
          </div>
          <h2 className="jp-hero-title">My Job <span>Posts</span></h2>
          <p className="jp-hero-sub">Manage all your active listings in one place</p>
          <Link to="/home/create-job" className="jp-hero-cta">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Post New Job
          </Link>
        </div>

        {/* ── Count bar ── */}
        {myJobs.length > 0 && (
          <div className="jp-count-bar">
            <div className="jp-count-pill">
              <span className="jp-count-num">{myJobs.length}</span>
              active job listing{myJobs.length !== 1 ? "s" : ""}
            </div>
          </div>
        )}

        <div className="jp-grid-wrap">

          {myJobs.length === 0 ? (
            <div className="jp-empty">
              <div className="jp-empty-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00a896" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="3"/>
                  <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
                </svg>
              </div>
              <h3 className="jp-empty-title">No job posts yet</h3>
              <p className="jp-empty-sub">Start attracting talent by creating your first job listing.</p>
              <Link to="/home/create-job" className="jp-hero-cta" style={{ display: "inline-flex" }}>
                Create First Job
              </Link>
            </div>
          ) : (
            <div className="jp-grid">
              {myJobs.map((job) => (
                <div key={job._id} className="jp-card">

                  <div className="jp-card-top">
                    <div className="jp-card-logo">
                      {job.company?.[0]?.toUpperCase() || "J"}
                    </div>
                    <div className="jp-card-title-wrap">
                      <div className="jp-card-title">{job.title}</div>
                      <div className="jp-card-company">{job.company}</div>
                      <div className="jp-card-location">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                        </svg>
                        {job.location}
                      </div>
                    </div>
                    <span className="jp-status-badge">Active</span>
                  </div>

                  <div className="jp-chips">
                    <div className="jp-chip">
                      <span className="jp-chip-label">Salary</span>
                      <span className="jp-chip-val">{job.salary}</span>
                    </div>
                    <div className="jp-chip">
                      <span className="jp-chip-label">Job Type</span>
                      <span className="jp-chip-val">{job.jobType}</span>
                    </div>
                    <div className="jp-chip">
                      <span className="jp-chip-label">Qualification</span>
                      <span className="jp-chip-val">{job.qualification}</span>
                    </div>
                    <div className="jp-chip">
                      <span className="jp-chip-label">Experience</span>
                      <span className="jp-chip-val">{job.experience}</span>
                    </div>
                  </div>

                  <div className="jp-card-actions">
                    <Link to="/home/applicants" className="jp-btn-applicants">
                      View Applicants
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </Link>
                    <button onClick={() => deletePost(job._id)} className="jp-btn-delete">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                      </svg>
                      Delete
                    </button>
                  </div>

                  <div className="jp-card-footer">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    Posted {new Date(job.createdAt).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* <Contact /> */}
      <Footer />
    </>
  );
};

export default JobPostPage;