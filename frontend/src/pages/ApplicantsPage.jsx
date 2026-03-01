import { useEffect, useState } from "react";
import { getMyApplicantsApi } from "../apis/applicantsApi";
import { Link } from "react-router";
import Footer from '../components/Footer';
// import Contact from '../components/Contact';

const ApplicantsPage = () => {
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    async function fetchApplicants() {
      try {
        const data = await getMyApplicantsApi();
        setApplicants(data.applicants);
      } catch (error) {
        console.log("Error loading applicants", error);
      }
    }
    fetchApplicants();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');

        :root {
          --navy: #0b2d3a;
          --teal: #00a896;
          --teal-soft: rgba(0,168,150,.09);
          --teal-mid: rgba(0,168,150,.18);
          --ink: #0f2028;
          --muted: #6b8290;
          --border: #e2e8ec;
          --surface: #ffffff;
          --bg: #f2f5f7;
        }

        .ap * { box-sizing: border-box; margin: 0; padding: 0; }

        .ap {
          font-family: 'Epilogue', sans-serif;
          min-height: 100vh;
          background: var(--bg);
          background-image:
            radial-gradient(ellipse 70% 50% at 5% 0%, rgba(0,168,150,.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 95% 100%, rgba(11,45,58,.05) 0%, transparent 60%);
        }

        /* ── Top bar ── */
        .ap-topbar {
          background: var(--navy);
          padding: 52px 24px 40px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .ap-topbar::before {
          content: '';
          position: absolute;
          top: -120px; left: 50%;
          transform: translateX(-50%);
          width: 500px; height: 300px;
          background: radial-gradient(ellipse, rgba(0,168,150,.18) 0%, transparent 70%);
          pointer-events: none;
        }

        .ap-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: rgba(0,168,150,.15);
          border: 1px solid rgba(0,168,150,.3);
          color: #5de0d4;
          font-size: .7rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 100px;
          margin-bottom: 16px;
          position: relative;
          z-index: 1;
        }

        .ap-title {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 900;
          color: #fff;
          letter-spacing: -.025em;
          line-height: 1.1;
          position: relative;
          z-index: 1;
        }

        .ap-title span { color: #00d4c2; }

        .ap-sub {
          color: rgba(255,255,255,.45);
          font-size: .9rem;
          font-weight: 300;
          margin-top: 10px;
          position: relative;
          z-index: 1;
        }

        /* ── Count pill ── */
        .ap-count-wrap {
          max-width: 1060px;
          margin: -20px auto 0;
          padding: 0 24px;
          position: relative;
          z-index: 2;
        }

        .ap-count-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 11px 20px;
          box-shadow: 0 4px 20px rgba(0,0,0,.07);
          font-size: .82rem;
          color: var(--muted);
          font-weight: 500;
        }

        .ap-count-num {
          font-family: 'DM Mono', monospace;
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--teal);
          line-height: 1;
        }

        /* ── Body ── */
        .ap-body {
          max-width: 1060px;
          margin: 0 auto;
          padding: 32px 24px 80px;
        }

        /* ── Empty ── */
        .ap-empty {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 64px 40px;
          text-align: center;
        }

        .ap-empty-icon {
          width: 72px; height: 72px;
          border-radius: 22px;
          background: var(--teal-soft);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }

        .ap-empty-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--ink);
          margin-bottom: 8px;
        }

        .ap-empty-sub {
          color: var(--muted);
          font-size: .9rem;
          font-weight: 300;
        }

        /* ── Grid ── */
        .ap-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        @media (max-width: 768px) { .ap-grid { grid-template-columns: 1fr; } }

        /* ── Card ── */
        .ap-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 22px;
          padding: 26px;
          display: flex;
          flex-direction: column;
          gap: 0;
          transition: transform .22s, box-shadow .22s, border-color .22s;
          position: relative;
          overflow: hidden;
        }

        .ap-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--teal), #00d4c2);
          opacity: 0;
          transition: opacity .22s;
        }

        .ap-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(11,45,58,.09);
          border-color: rgba(0,168,150,.2);
        }

        .ap-card:hover::before { opacity: 1; }

        /* Job header */
        .ap-card-job {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          margin-bottom: 18px;
        }

        .ap-job-logo {
          width: 46px; height: 46px;
          border-radius: 13px;
          background: linear-gradient(135deg, var(--teal-soft), var(--teal-mid));
          border: 1px solid var(--teal-mid);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          font-weight: 900;
          color: var(--teal);
          flex-shrink: 0;
        }

        .ap-job-title {
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--ink);
          line-height: 1.2;
          margin-bottom: 3px;
          transition: color .18s;
        }

        .ap-card:hover .ap-job-title { color: var(--teal); }

        .ap-job-company {
          font-size: .78rem;
          color: var(--muted);
          font-weight: 500;
        }

        /* Divider */
        .ap-divider {
          height: 1px;
          background: var(--border);
          margin-bottom: 16px;
        }

        /* Applicant info */
        .ap-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .ap-info-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: .82rem;
          color: var(--ink);
        }

        .ap-info-icon {
          width: 28px; height: 28px;
          border-radius: 8px;
          background: var(--bg);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--muted);
        }

        .ap-info-label {
          font-size: .65rem;
          font-weight: 700;
          letter-spacing: .07em;
          text-transform: uppercase;
          color: var(--muted);
          min-width: 50px;
        }

        .ap-info-val {
          font-weight: 500;
          color: var(--ink);
          font-size: .83rem;
        }

        /* Actions */
        .ap-actions {
          display: flex;
          gap: 10px;
          margin-top: auto;
        }

        .ap-btn-resume {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 10px 16px;
          background: var(--teal-soft);
          color: var(--teal);
          border: 1px solid var(--teal-mid);
          border-radius: 11px;
          font-weight: 700;
          font-size: .8rem;
          text-decoration: none;
          transition: background .15s, border-color .15s;
        }

        .ap-btn-resume:hover {
          background: var(--teal-mid);
          border-color: var(--teal-border, rgba(0,168,150,.35));
        }

        .ap-btn-details {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px 16px;
          background: var(--navy);
          color: #fff;
          border-radius: 11px;
          font-weight: 700;
          font-size: .8rem;
          text-decoration: none;
          transition: background .18s, transform .12s, box-shadow .15s;
          box-shadow: 0 3px 12px rgba(11,45,58,.2);
        }

        .ap-btn-details:hover {
          background: var(--teal);
          box-shadow: 0 5px 18px rgba(0,168,150,.3);
          transform: translateX(2px);
        }

        .ap-btn-details svg { transition: transform .18s; }
        .ap-btn-details:hover svg { transform: translateX(3px); }
      `}</style>

      <div className="ap">

        {/* ── Top bar ── */}
        <div className="ap-topbar">
          <div className="ap-eyebrow">
            <svg width="7" height="7" viewBox="0 0 7 7" fill="#5de0d4"><circle cx="3.5" cy="3.5" r="3.5"/></svg>
            Employer Dashboard
          </div>
          <h2 className="ap-title">Applicants <span>List</span></h2>
          <p className="ap-sub">Everyone who has applied to your job postings</p>
        </div>

        {/* ── Count pill ── */}
        {applicants.length > 0 && (
          <div className="ap-count-wrap">
            <div className="ap-count-pill">
              <span className="ap-count-num">{applicants.length}</span>
              total applicant{applicants.length !== 1 ? "s" : ""}
            </div>
          </div>
        )}

        <div className="ap-body">

          {applicants.length === 0 ? (
            <div className="ap-empty">
              <div className="ap-empty-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00a896" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
                </svg>
              </div>
              <p className="ap-empty-title">No applicants yet</p>
              <p className="ap-empty-sub">Once candidates apply to your job posts, they'll appear here.</p>
            </div>
          ) : (
            <div className="ap-grid">
              {applicants.map((item) => (
                <div key={item._id} className="ap-card">

                  {/* Job info */}
                  <div className="ap-card-job">
                    <div className="ap-job-logo">
                      {item.job?.company?.[0]?.toUpperCase() || "J"}
                    </div>
                    <div>
                      <div className="ap-job-title">{item.job?.title}</div>
                      <div className="ap-job-company">{item.job?.company}</div>
                    </div>
                  </div>

                  <div className="ap-divider" />

                  {/* Applicant info */}
                  <div className="ap-info">
                    <div className="ap-info-row">
                      <div className="ap-info-icon">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                        </svg>
                      </div>
                      <span className="ap-info-label">Name</span>
                      <span className="ap-info-val">{item.profile?.firstName} {item.profile?.lastName}</span>
                    </div>

                    <div className="ap-info-row">
                      <div className="ap-info-icon">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                        </svg>
                      </div>
                      <span className="ap-info-label">Email</span>
                      <span className="ap-info-val">{item.applicant?.email}</span>
                    </div>

                    <div className="ap-info-row">
                      <div className="ap-info-icon">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
                        </svg>
                      </div>
                      <span className="ap-info-label">Mobile</span>
                      <span className="ap-info-val">{item.applicant?.mobile}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="ap-actions">
                    <a
                      href={item.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ap-btn-resume"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                      </svg>
                      Resume
                    </a>

                    <Link
                      to={`/home/applicant/details/${item._id}`}
                      className="ap-btn-details"
                    >
                      View Details
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </Link>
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

export default ApplicantsPage;