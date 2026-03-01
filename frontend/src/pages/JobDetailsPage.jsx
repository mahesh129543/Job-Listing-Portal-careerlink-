import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { applyJobApi } from "../apis/jobApi";
import { axiosInstance } from "../config/axiosinstance";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const JobDetailsPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const { user } = useSelector((state) => state.user);
  const role = user?.role;

  useEffect(() => {
    async function fetchJob() {
      const res = await axiosInstance.get(`/api/job/single/post/${id}`);
      setJob(res.data.job);
    }
    fetchJob();
  }, [id]);

  if (!job) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f2f5f7", fontFamily: "sans-serif" }}>
      <div style={{ width: 36, height: 36, border: "3px solid #e2e8ec", borderTopColor: "#00a896", borderRadius: "50%", animation: "spin .7s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  const applyJob = async () => {
    const response = await applyJobApi(id);
    if (response) toast.success("Applied Successfully ✅");
  };

  const deleteJob = async () => {};

  const daysLeft = job.dueDate
    ? Math.max(0, Math.ceil((new Date(job.dueDate) - new Date()) / (1000 * 60 * 60 * 24)))
    : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');

        :root {
          --navy: #0b2d3a;
          --teal: #00a896;
          --teal-soft: rgba(0,168,150,.1);
          --teal-mid: rgba(0,168,150,.18);
          --danger: #e5534b;
          --ink: #0f2028;
          --muted: #6b8290;
          --border: #e2e8ec;
          --surface: #ffffff;
          --bg: #f2f5f7;
        }

        .jd * { box-sizing: border-box; margin: 0; padding: 0; }

        .jd {
          font-family: 'Epilogue', sans-serif;
          min-height: 100vh;
          background: var(--bg);
          background-image:
            radial-gradient(ellipse 70% 50% at 5% 0%, rgba(0,168,150,.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 95% 100%, rgba(11,45,58,.05) 0%, transparent 60%);
          padding: 48px 20px 80px;
        }

        /* ── Shell ── */
        .jd-shell {
          max-width: 820px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* ── Card base ── */
        .jd-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 22px;
          padding: 32px 36px;
        }

        @media (max-width: 600px) { .jd-card { padding: 24px 20px; } }

        /* ── Hero card ── */
        .jd-hero-card {
          position: relative;
          overflow: hidden;
        }

        .jd-hero-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--teal), #00d4c2);
        }

        .jd-hero-top {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          margin-bottom: 20px;
        }

        .jd-company-logo {
          width: 60px; height: 60px;
          border-radius: 16px;
          background: linear-gradient(135deg, var(--teal-soft), var(--teal-mid));
          border: 1px solid var(--teal-mid);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.6rem;
          font-weight: 900;
          color: var(--teal);
          flex-shrink: 0;
        }

        .jd-hero-meta { flex: 1; }

        .jd-company-name {
          font-size: .85rem;
          font-weight: 600;
          color: var(--muted);
          margin-bottom: 4px;
        }

        .jd-job-title {
          font-size: clamp(1.5rem, 4vw, 2rem);
          font-weight: 900;
          color: var(--ink);
          letter-spacing: -.02em;
          line-height: 1.15;
          margin-bottom: 12px;
        }

        .jd-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .jd-tag {
          font-size: .7rem;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
          padding: 5px 12px;
          border-radius: 100px;
        }

        .jd-tag-type {
          background: rgba(245,158,11,.08);
          color: #b45309;
          border: 1px solid rgba(245,158,11,.2);
        }

        .jd-tag-loc {
          background: var(--teal-soft);
          color: var(--teal);
          border: 1px solid var(--teal-mid);
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* ── Stats row ── */
        .jd-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        @media (max-width: 500px) { .jd-stats { grid-template-columns: 1fr; } }

        .jd-stat {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 16px 18px;
        }

        .jd-stat-label {
          font-size: .65rem;
          font-weight: 700;
          letter-spacing: .09em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 6px;
        }

        .jd-stat-value {
          font-family: 'DM Mono', monospace;
          font-size: .95rem;
          font-weight: 500;
          color: var(--ink);
        }

        .jd-stat-value.green { color: #16a34a; }

        /* ── Section label ── */
        .jd-section-label {
          font-size: .7rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--teal);
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .jd-section-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--border);
        }

        /* ── Skills ── */
        .jd-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .jd-skill {
          background: var(--bg);
          border: 1px solid var(--border);
          color: var(--ink);
          font-size: .78rem;
          font-weight: 600;
          padding: 7px 14px;
          border-radius: 9px;
          transition: background .15s, border-color .15s, color .15s;
          cursor: default;
        }

        .jd-skill:hover {
          background: var(--teal-soft);
          border-color: var(--teal-mid);
          color: var(--teal);
        }

        /* ── Description ── */
        .jd-desc {
          font-size: .92rem;
          color: #3a5260;
          line-height: 1.8;
          font-weight: 400;
        }

        /* ── Deadline card ── */
        .jd-deadline {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 24px;
          background: rgba(229,83,75,.05);
          border: 1px solid rgba(229,83,75,.2);
          border-radius: 14px;
        }

        .jd-deadline-icon {
          width: 40px; height: 40px;
          border-radius: 12px;
          background: rgba(229,83,75,.08);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--danger);
        }

        .jd-deadline-label {
          font-size: .7rem;
          font-weight: 700;
          letter-spacing: .08em;
          text-transform: uppercase;
          color: var(--danger);
          margin-bottom: 2px;
        }

        .jd-deadline-date {
          font-family: 'DM Mono', monospace;
          font-size: .88rem;
          font-weight: 500;
          color: var(--ink);
        }

        .jd-days-pill {
          margin-left: auto;
          background: rgba(229,83,75,.08);
          border: 1px solid rgba(229,83,75,.2);
          color: var(--danger);
          font-size: .72rem;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 100px;
          white-space: nowrap;
        }

        /* ── Posted info ── */
        .jd-posted {
          font-size: .75rem;
          color: var(--muted);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* ── CTA card ── */
        .jd-cta-card {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .jd-apply-btn {
          width: 100%;
          padding: 16px;
          background: var(--navy);
          color: #fff;
          border: none;
          border-radius: 14px;
          font-family: 'Epilogue', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          transition: background .18s, transform .12s, box-shadow .18s;
          box-shadow: 0 4px 20px rgba(11,45,58,.25);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .jd-apply-btn:hover {
          background: var(--teal);
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(0,168,150,.35);
        }

        .jd-apply-btn:active { transform: translateY(0); }

        .jd-delete-btn {
          width: 100%;
          padding: 14px;
          background: rgba(229,83,75,.06);
          color: var(--danger);
          border: 1.5px solid rgba(229,83,75,.2);
          border-radius: 14px;
          font-family: 'Epilogue', sans-serif;
          font-size: .9rem;
          font-weight: 700;
          cursor: pointer;
          transition: background .18s, border-color .18s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .jd-delete-btn:hover {
          background: rgba(229,83,75,.12);
          border-color: rgba(229,83,75,.4);
        }

        .jd-trust {
          text-align: center;
          font-size: .72rem;
          color: var(--muted);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }
      `}</style>

      <div className="jd">
        <div className="jd-shell">

          {/* ── Hero card ── */}
          <div className="jd-card jd-hero-card">
            <div className="jd-hero-top">
              <div className="jd-company-logo">
                {job.company?.[0]?.toUpperCase() || "J"}
              </div>
              <div className="jd-hero-meta">
                <div className="jd-company-name">{job.company}</div>
                <h1 className="jd-job-title">{job.title}</h1>
                <div className="jd-tags">
                  <span className="jd-tag jd-tag-type">{job.jobType}</span>
                  <span className="jd-tag jd-tag-loc">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    {job.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="jd-stats">
              <div className="jd-stat">
                <div className="jd-stat-label">Salary</div>
                <div className="jd-stat-value green">{job.salary}</div>
              </div>
              <div className="jd-stat">
                <div className="jd-stat-label">Experience</div>
                <div className="jd-stat-value">{job.experience}</div>
              </div>
              <div className="jd-stat">
                <div className="jd-stat-label">Qualification</div>
                <div className="jd-stat-value">{job.qualification}</div>
              </div>
            </div>
          </div>

          {/* ── Skills card ── */}
          <div className="jd-card">
            <div className="jd-section-label">Required Skills</div>
            <div className="jd-skills">
              {job.skills?.map((skill, i) => (
                <span key={i} className="jd-skill">{skill}</span>
              ))}
            </div>
          </div>

          {/* ── Description card ── */}
          <div className="jd-card">
            <div className="jd-section-label">Job Description</div>
            <p className="jd-desc">{job.description}</p>
          </div>

          {/* ── Deadline & posted ── */}
          <div className="jd-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {job.dueDate && (
              <div className="jd-deadline">
                <div className="jd-deadline-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <div className="jd-deadline-label">Application Deadline</div>
                  <div className="jd-deadline-date">{new Date(job.dueDate).toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" })}</div>
                </div>
                {daysLeft !== null && (
                  <div className="jd-days-pill">{daysLeft}d left</div>
                )}
              </div>
            )}
            <div className="jd-posted">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Posted on {new Date(job.createdAt).toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" })}
            </div>
          </div>

          {/* ── CTA card ── */}
          {(role === "Job Seeker" || role === "Admin") && (
            <div className="jd-card jd-cta-card">
              {role === "Job Seeker" && (
                <>
                  <button className="jd-apply-btn" onClick={applyJob}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
                    </svg>
                    Apply Now
                  </button>
                  <div className="jd-trust">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    Your application is secure and confidential
                  </div>
                </>
              )}
              {role === "Admin" && (
                <button className="jd-delete-btn" onClick={deleteJob}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                  </svg>
                  Delete Post
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default JobDetailsPage;