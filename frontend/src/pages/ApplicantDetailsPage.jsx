import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { singleApplicantApi } from "../apis/applicantsApi";

const ApplicantDetailsPage = () => {
  const { id } = useParams();
  const [applicant, setApplicant] = useState(null);

  useEffect(() => {
    const fetchApplicantDetails = async () => {
      try {
        const { data } = await singleApplicantApi(id);
        setApplicant(data.applicant);
      } catch (error) {
        console.log("Error fetching applicant:", error);
      }
    };
    fetchApplicantDetails();
  }, [id]);

  if (!applicant) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f2f5f7", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ width: 36, height: 36, border: "3px solid #e2e8ec", borderTopColor: "#00a896", borderRadius: "50%", animation: "spin .7s linear infinite" }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <span style={{ color: "#6b8290", fontSize: ".9rem", fontWeight: 500 }}>Loading applicant…</span>
        </div>
      </div>
    );
  }

  const profile = applicant.profile;
  const job = applicant.job;

  const initials = `${profile?.firstName?.[0] || ""}${profile?.lastName?.[0] || ""}`.toUpperCase();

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

        .ad * { box-sizing: border-box; margin: 0; padding: 0; }

        .ad {
          font-family: 'Epilogue', sans-serif;
          min-height: 100vh;
          background: var(--bg);
          background-image:
            radial-gradient(ellipse 70% 50% at 5% 0%, rgba(0,168,150,.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 95% 100%, rgba(11,45,58,.05) 0%, transparent 60%);
          padding: 0 0 80px;
        }

        /* ── Profile banner ── */
        .ad-banner {
          background: var(--navy);
          padding: 52px 24px 80px;
          position: relative;
          overflow: hidden;
        }

        .ad-banner::before {
          content: '';
          position: absolute;
          top: -140px; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 360px;
          background: radial-gradient(ellipse, rgba(0,168,150,.18) 0%, transparent 70%);
          pointer-events: none;
        }

        .ad-banner-inner {
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 28px;
          position: relative;
          z-index: 1;
        }

        .ad-avatar-wrap { position: relative; flex-shrink: 0; }

        .ad-avatar {
          width: 88px; height: 88px;
          border-radius: 24px;
          object-fit: cover;
          border: 3px solid rgba(0,168,150,.4);
          display: block;
          box-shadow: 0 8px 32px rgba(0,0,0,.25);
        }

        .ad-avatar-fallback {
          width: 88px; height: 88px;
          border-radius: 24px;
          background: linear-gradient(135deg, var(--teal), #00d4c2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          font-weight: 900;
          color: #fff;
          flex-shrink: 0;
          border: 3px solid rgba(0,168,150,.4);
          box-shadow: 0 8px 32px rgba(0,0,0,.25);
        }

        .ad-name {
          font-size: clamp(1.6rem, 4vw, 2.4rem);
          font-weight: 900;
          color: #fff;
          letter-spacing: -.02em;
          line-height: 1.1;
          margin-bottom: 8px;
        }

        .ad-applied-for {
          color: rgba(255,255,255,.5);
          font-size: .88rem;
          font-weight: 400;
        }

        .ad-applied-for strong { color: #5de0d4; font-weight: 700; }

        /* ── Shell ── */
        .ad-shell {
          max-width: 900px;
          margin: -40px auto 0;
          padding: 0 20px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          position: relative;
          z-index: 2;
        }

        /* ── Card base ── */
        .ad-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 22px;
          padding: 28px 32px;
        }

        @media (max-width: 600px) { .ad-card { padding: 20px 18px; } }

        .ad-section-label {
          font-size: .68rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--teal);
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ad-section-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--border);
        }

        /* ── Job info strip ── */
        .ad-job-strip {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        @media (max-width: 600px) { .ad-job-strip { grid-template-columns: 1fr; } }

        .ad-job-tile {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .ad-job-tile-label {
          font-size: .65rem;
          font-weight: 700;
          letter-spacing: .08em;
          text-transform: uppercase;
          color: var(--muted);
        }

        .ad-job-tile-val {
          font-size: .9rem;
          font-weight: 700;
          color: var(--ink);
        }

        /* ── Detail grid ── */
        .ad-detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        @media (max-width: 640px) { .ad-detail-grid { grid-template-columns: 1fr; } }

        .ad-detail-group { display: flex; flex-direction: column; gap: 12px; }

        .ad-detail-row {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .ad-detail-icon {
          width: 32px; height: 32px;
          border-radius: 9px;
          background: var(--teal-soft);
          border: 1px solid var(--teal-mid);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--teal);
          margin-top: 1px;
        }

        .ad-detail-text { flex: 1; }

        .ad-detail-label {
          font-size: .65rem;
          font-weight: 700;
          letter-spacing: .07em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 2px;
        }

        .ad-detail-val {
          font-size: .88rem;
          font-weight: 600;
          color: var(--ink);
        }

        /* ── Resume card ── */
        .ad-resume-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .ad-resume-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .ad-resume-icon {
          width: 48px; height: 48px;
          border-radius: 14px;
          background: var(--teal-soft);
          border: 1px solid var(--teal-mid);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal);
          flex-shrink: 0;
        }

        .ad-resume-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--ink);
        }

        .ad-resume-sub {
          font-size: .75rem;
          color: var(--muted);
          margin-top: 2px;
        }

        .ad-resume-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: var(--navy);
          color: #fff;
          padding: 12px 22px;
          border-radius: 12px;
          font-weight: 700;
          font-size: .85rem;
          text-decoration: none;
          transition: background .18s, transform .12s, box-shadow .18s;
          box-shadow: 0 3px 14px rgba(11,45,58,.2);
        }

        .ad-resume-btn:hover {
          background: var(--teal);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0,168,150,.3);
        }

        /* ── About ── */
        .ad-about-text {
          font-size: .92rem;
          color: #3a5260;
          line-height: 1.8;
          font-weight: 400;
          white-space: pre-line;
        }
      `}</style>

      <div className="ad">

        {/* ── Banner ── */}
        <div className="ad-banner">
          <div className="ad-banner-inner">
            {profile?.photoUrl ? (
              <img src={profile.photoUrl} className="ad-avatar" alt="profile" />
            ) : (
              <div className="ad-avatar-fallback">{initials}</div>
            )}
            <div>
              <h2 className="ad-name">{profile?.firstName} {profile?.lastName}</h2>
              <p className="ad-applied-for">
                Applied for <strong>{job?.title}</strong> at {job?.company}
              </p>
            </div>
          </div>
        </div>

        <div className="ad-shell">

          {/* ── Job info ── */}
          <div className="ad-card">
            <div className="ad-section-label">Applied Job Details</div>
            <div className="ad-job-strip">
              <div className="ad-job-tile">
                <span className="ad-job-tile-label">Role</span>
                <span className="ad-job-tile-val">{job?.title}</span>
              </div>
              <div className="ad-job-tile">
                <span className="ad-job-tile-label">Company</span>
                <span className="ad-job-tile-val">{job?.company}</span>
              </div>
              <div className="ad-job-tile">
                <span className="ad-job-tile-label">Location</span>
                <span className="ad-job-tile-val">{job?.location}</span>
              </div>
            </div>
          </div>

          {/* ── Profile details ── */}
          <div className="ad-card">
            <div className="ad-section-label">Candidate Profile</div>
            <div className="ad-detail-grid">

              {/* Contact & Career */}
              <div className="ad-detail-group">
                <div className="ad-detail-row">
                  <div className="ad-detail-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div className="ad-detail-text">
                    <div className="ad-detail-label">Email</div>
                    <div className="ad-detail-val">{profile?.email}</div>
                  </div>
                </div>

                <div className="ad-detail-row">
                  <div className="ad-detail-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
                    </svg>
                  </div>
                  <div className="ad-detail-text">
                    <div className="ad-detail-label">Phone</div>
                    <div className="ad-detail-val">{profile?.number}</div>
                  </div>
                </div>

                <div className="ad-detail-row">
                  <div className="ad-detail-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                    </svg>
                  </div>
                  <div className="ad-detail-text">
                    <div className="ad-detail-label">Qualification</div>
                    <div className="ad-detail-val">{profile?.qualification}</div>
                  </div>
                </div>

                <div className="ad-detail-row">
                  <div className="ad-detail-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="3"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
                    </svg>
                  </div>
                  <div className="ad-detail-text">
                    <div className="ad-detail-label">Experience</div>
                    <div className="ad-detail-val">{profile?.experience} Years</div>
                  </div>
                </div>
              </div>

              {/* Personal */}
              <div className="ad-detail-group">
                <div className="ad-detail-row">
                  <div className="ad-detail-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                  </div>
                  <div className="ad-detail-text">
                    <div className="ad-detail-label">Date of Birth</div>
                    <div className="ad-detail-val">{profile?.dob?.substring(0, 10)}</div>
                  </div>
                </div>

                <div className="ad-detail-row">
                  <div className="ad-detail-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div className="ad-detail-text">
                    <div className="ad-detail-label">Age Group</div>
                    <div className="ad-detail-val">{profile?.age}</div>
                  </div>
                </div>

                <div className="ad-detail-row">
                  <div className="ad-detail-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <div className="ad-detail-text">
                    <div className="ad-detail-label">Gender</div>
                    <div className="ad-detail-val">{profile?.gender}</div>
                  </div>
                </div>

                <div className="ad-detail-row">
                  <div className="ad-detail-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
                    </svg>
                  </div>
                  <div className="ad-detail-text">
                    <div className="ad-detail-label">Languages</div>
                    <div className="ad-detail-val">{profile?.languages}</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ── Resume ── */}
          <div className="ad-card">
            <div className="ad-section-label">Resume</div>
            <div className="ad-resume-row">
              <div className="ad-resume-left">
                <div className="ad-resume-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
                  </svg>
                </div>
                <div>
                  <div className="ad-resume-title">{profile?.firstName}'s Resume</div>
                  <div className="ad-resume-sub">Click to open in a new tab</div>
                </div>
              </div>
              <a
                href={applicant.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ad-resume-btn"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                View Resume
              </a>
            </div>
          </div>

          {/* ── About ── */}
          {profile?.description && (
            <div className="ad-card">
              <div className="ad-section-label">About Candidate</div>
              <p className="ad-about-text">{profile.description}</p>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default ApplicantDetailsPage;