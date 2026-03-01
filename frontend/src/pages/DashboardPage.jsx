import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import Footer from "../components/Footer";
// import Contact from "../components/Contact";
import {
  delelteJobPostApi,
  getMyJobPostApi,
  getRecentJobsApi,
} from "../apis/jobApi";
import {
  getAppliedJobsApi,
  getMyApplicantsApi,
} from "../apis/applicantsApi";
import { dashboardSummaryApi } from "../apis/dashboardApi";
import { getProfileProgressAPi } from "../apis/profileApi";

/* ================= API HELPERS ================= */
const fetchDashboardSummary = async () => { const res = await dashboardSummaryApi(); return res; };
const fetchMyPosts = async () => { const res = await getMyJobPostApi(); return res.jobs || []; };
const deleteJobPost = async (jobId) => { const res = await delelteJobPostApi(jobId); return res.data; };
const fetchMyApplicants = async () => { const res = await getMyApplicantsApi(); return res.applicants || []; };
const fetchAppliedJobs = async () => { const res = await getAppliedJobsApi(); return res.applied || []; };
const fetchRecommendedJobs = async () => { const res = await getRecentJobsApi(); return res.recommended || []; };
const fetchProfileProgress = async () => { const res = await getProfileProgressAPi(); return res || { percent: 0 }; };

/* ================= STYLES ================= */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  .dash-root { font-family: 'DM Sans', sans-serif; }
  .dash-root h1, .dash-root h2, .dash-root h3, .dash-root .font-sora { font-family: 'Sora', sans-serif; }

  .dash-bg {
    min-height: 100vh;
    background: #f0f2f5;
    background-image:
      radial-gradient(ellipse at 0% 0%, rgba(10,61,76,0.06) 0%, transparent 50%),
      radial-gradient(ellipse at 100% 100%, rgba(13,122,107,0.05) 0%, transparent 50%);
  }

  .glass-card {
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.8);
    border-radius: 20px;
    box-shadow: 0 2px 20px rgba(0,0,0,0.06);
    transition: box-shadow 0.2s, transform 0.2s;
  }
  .glass-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.10); }

  .stat-gradient-1 { background: linear-gradient(135deg, #0f2942 0%, #1a4a6e 100%); }
  .stat-gradient-2 { background: linear-gradient(135deg, #0d7a6b 0%, #0ea88f 100%); }
  .stat-gradient-3 { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); }
  .stat-gradient-4 { background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%); }

  .dash-btn-primary {
    background: linear-gradient(135deg, #0f2942, #1a4a6e);
    color: white; border: none; padding: 9px 18px; border-radius: 10px;
    font-family: 'Sora', sans-serif; font-weight: 600; font-size: 13px;
    cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px;
    text-decoration: none;
  }
  .dash-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(15,41,66,0.3); }

  .dash-btn-green {
    background: linear-gradient(135deg, #0d7a6b, #0ea88f);
    color: white; border: none; padding: 9px 18px; border-radius: 10px;
    font-family: 'Sora', sans-serif; font-weight: 600; font-size: 13px;
    cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px;
    text-decoration: none;
  }
  .dash-btn-green:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(13,122,107,0.3); }

  .dash-btn-ghost {
    background: #f1f5f9; color: #475569; border: 1px solid #e2e8f0;
    padding: 7px 14px; border-radius: 8px;
    font-family: 'Sora', sans-serif; font-weight: 500; font-size: 12px;
    cursor: pointer; transition: all 0.15s; text-decoration: none; display: inline-flex; align-items: center; gap: 5px;
  }
  .dash-btn-ghost:hover { background: #e2e8f0; }

  .dash-btn-danger {
    background: #fff1f2; color: #e11d48; border: 1px solid #fecdd3;
    padding: 5px 12px; border-radius: 7px;
    font-family: 'Sora', sans-serif; font-weight: 600; font-size: 12px;
    cursor: pointer; transition: all 0.15s;
  }
  .dash-btn-danger:hover { background: #ffe4e6; }

  .progress-track {
    width: 100%; height: 8px; background: #e2e8f0; border-radius: 99px; overflow: hidden;
  }
  .progress-fill {
    height: 100%; border-radius: 99px;
    background: linear-gradient(90deg, #0f2942, #0d7a6b);
    transition: width 0.8s cubic-bezier(0.4,0,0.2,1);
  }

  .applicant-row {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px; border-radius: 12px; border: 1px solid #f1f5f9;
    margin-bottom: 8px; transition: background 0.15s, border-color 0.15s;
  }
  .applicant-row:hover { background: #f8fafc; border-color: #e2e8f0; }

  .job-row {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px; border-radius: 12px; border: 1px solid #f1f5f9;
    margin-bottom: 8px; transition: background 0.15s;
  }
  .job-row:hover { background: #f8fafc; }

  .section-title {
    font-family: 'Sora', sans-serif; font-size: 15px; font-weight: 700;
    color: #0f2942; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;
  }
  .section-title-bar {
    width: 4px; height: 18px; border-radius: 2px;
    background: linear-gradient(#0f2942, #0d7a6b);
  }

  .tag {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600;
  }
  .tag-blue { background: #eff6ff; color: #1d4ed8; }
  .tag-green { background: #f0fdf4; color: #15803d; }
  .tag-orange { background: #fff7ed; color: #c2410c; }

  .empty-state {
    text-align: center; padding: 40px 20px; color: #94a3b8;
    font-size: 14px;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp 0.4s ease both; }
  .fade-up-1 { animation-delay: 0.05s; }
  .fade-up-2 { animation-delay: 0.1s; }
  .fade-up-3 { animation-delay: 0.15s; }
  .fade-up-4 { animation-delay: 0.2s; }
  .fade-up-5 { animation-delay: 0.25s; }
`;

/* ================= STAT CARD ================= */
const StatCard = ({ label, value, icon, gradientClass, delay = "" }) => (
  <div className={`glass-card fade-up ${delay}`} style={{ padding: 24, position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', opacity: 0.06, background: '#0f2942' }} />
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ fontFamily: 'DM Sans', fontSize: 13, color: '#64748b', fontWeight: 500, margin: '0 0 10px' }}>{label}</p>
        <h2 style={{ fontFamily: 'Sora', fontSize: 36, fontWeight: 800, color: '#0f2942', margin: 0, lineHeight: 1 }}>{value}</h2>
      </div>
      <div className={gradientClass} style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {icon}
      </div>
    </div>
  </div>
);

/* ================= EMPLOYER DASHBOARD ================= */
const EmployerDashboard = ({ summary, myPosts, applicants, onDelete }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

    {/* Stats Row */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
      <StatCard delay="fade-up-1" label="Total Applicants" value={summary?.totalApplicants ?? 0} gradientClass="stat-gradient-1"
        icon={<svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
      />
      <StatCard delay="fade-up-2" label="Total Job Posts" value={summary?.totalPosts ?? 0} gradientClass="stat-gradient-2"
        icon={<svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>}
      />
      <StatCard delay="fade-up-3" label="Active Posts" value={summary?.activePosts ?? 0} gradientClass="stat-gradient-3"
        icon={<svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
      />
      {/* Quick Actions Card */}
      <div className="glass-card fade-up fade-up-4" style={{ padding: 24 }}>
        <p style={{ fontFamily: 'DM Sans', fontSize: 13, color: '#64748b', fontWeight: 500, margin: '0 0 14px' }}>Quick Actions</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Link to="/home/create-job" className="dash-btn-green" style={{ justifyContent: 'center' }}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Post a Job
          </Link>
          <Link to="/home/job-post" className="dash-btn-ghost" style={{ justifyContent: 'center' }}>
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Manage Posts
          </Link>
        </div>
      </div>
    </div>

    {/* Recent Applicants */}
    <div className="glass-card fade-up fade-up-3" style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-title" style={{ margin: 0 }}>
          <div className="section-title-bar" />
          Recent Applicants
        </div>
        <Link to="/home/applicants" className="dash-btn-ghost">
          View All
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </Link>
      </div>

      {!applicants?.length ? (
        <div className="empty-state">
          <svg width="40" height="40" fill="none" stroke="#cbd5e1" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: '0 auto 10px' }}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          No applicants yet.
        </div>
      ) : (
        applicants.slice(0, 5).map((a) => (
          <div key={a._id} className="applicant-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#0f2942,#0d7a6b)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 14, color: 'white' }}>
                  {a.profile?.firstName?.[0]?.toUpperCase() || '?'}
                </span>
              </div>
              <div>
                <p style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: 14, color: '#1e293b', margin: 0 }}>
                  {a.profile?.firstName} {a.profile?.lastName}
                </p>
                <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>{a.job?.title}</p>
              </div>
            </div>
            <Link to={`/home/applicant/details/${a._id}`} className="dash-btn-ghost">
              View
              <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          </div>
        ))
      )}
    </div>

    {/* Job Posts Table */}
    <div className="glass-card fade-up fade-up-4" style={{ padding: 24 }}>
      <div className="section-title">
        <div className="section-title-bar" />
        My Job Posts
      </div>

      {!myPosts?.length ? (
        <div className="empty-state">
          <svg width="40" height="40" fill="none" stroke="#cbd5e1" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: '0 auto 10px' }}><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          No job posts yet.
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 6px' }}>
            <thead>
              <tr>
                {['Job Title', 'Location', 'Type', 'Salary', ''].map(h => (
                  <th key={h} style={{ fontFamily: 'Sora', fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#94a3b8', padding: '4px 12px', textAlign: 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {myPosts.map((job) => (
                <tr key={job._id} style={{ background: 'white' }}>
                  <td style={{ padding: '12px', borderRadius: '10px 0 0 10px', border: '1px solid #f1f5f9', borderRight: 'none' }}>
                    <span style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: 13, color: '#0f2942' }}>{job.title}</span>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #f1f5f9', borderLeft: 'none', borderRight: 'none', fontSize: 13, color: '#64748b' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <svg width="12" height="12" fill="none" stroke="#94a3b8" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {job.location}
                    </div>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #f1f5f9', borderLeft: 'none', borderRight: 'none' }}>
                    <span className={`tag ${job.jobType === 'Full Time' ? 'tag-blue' : job.jobType === 'Part Time' ? 'tag-orange' : 'tag-green'}`}>{job.jobType}</span>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #f1f5f9', borderLeft: 'none', borderRight: 'none', fontSize: 13, color: '#334155', fontWeight: 600 }}>
                    {job.salary}
                  </td>
                  <td style={{ padding: '12px', borderRadius: '0 10px 10px 0', border: '1px solid #f1f5f9', borderLeft: 'none' }}>
                    <button onClick={() => onDelete(job._id)} className="dash-btn-danger">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
);

/* ================= JOB SEEKER DASHBOARD ================= */
const JobSeekerDashboard = ({ profileProgress, appliedJobs, recommended }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

    {/* Stats Row */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>

      {/* Profile Completion */}
      <div className="glass-card fade-up fade-up-1" style={{ padding: 24, gridColumn: 'span 1' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <p style={{ fontFamily: 'DM Sans', fontSize: 13, color: '#64748b', fontWeight: 500, margin: 0 }}>Profile Completion</p>
          <span style={{ fontFamily: 'Sora', fontSize: 22, fontWeight: 800, color: '#0f2942' }}>{profileProgress?.percent ?? 0}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${profileProgress?.percent ?? 0}%` }} />
        </div>
        <p style={{ fontSize: 12, color: '#94a3b8', margin: '8px 0 0' }}>
          {(profileProgress?.percent ?? 0) < 100 ? 'Complete your profile to get better matches' : '🎉 Profile complete!'}
        </p>
        {(profileProgress?.percent ?? 0) < 100 && (
          <Link to="/home/profile" className="dash-btn-primary" style={{ marginTop: 12, fontSize: 12, padding: '7px 14px' }}>
            Complete Profile →
          </Link>
        )}
      </div>

      <StatCard delay="fade-up-2" label="Jobs Applied" value={appliedJobs?.length ?? 0} gradientClass="stat-gradient-1"
        icon={<svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>}
      />
      <StatCard delay="fade-up-3" label="Recommended Jobs" value={recommended?.length ?? 0} gradientClass="stat-gradient-2"
        icon={<svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>}
      />
    </div>

    {/* Applied + Recommended */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

      {/* Applied Jobs */}
      <div className="glass-card fade-up fade-up-3" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div className="section-title" style={{ margin: 0 }}>
            <div className="section-title-bar" />
            Recently Applied
          </div>
          <Link to="/home/applied" className="dash-btn-ghost" style={{ fontSize: 11 }}>
            View All
            <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        </div>

        {!appliedJobs?.length ? (
          <div className="empty-state">
            <svg width="36" height="36" fill="none" stroke="#cbd5e1" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: '0 auto 10px' }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            No applications yet.
          </div>
        ) : (
          appliedJobs.slice(0, 6).map((a) => (
            <div key={a._id} className="job-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: '#f0f9ff', border: '1px solid #bae6fd', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="16" height="16" fill="none" stroke="#0369a1" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                </div>
                <div>
                  <p style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: 13, color: '#1e293b', margin: 0 }}>{a.title}</p>
                  <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>{a.company}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Recommended Jobs */}
      <div className="glass-card fade-up fade-up-4" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div className="section-title" style={{ margin: 0 }}>
            <div className="section-title-bar" style={{ background: 'linear-gradient(#0d7a6b, #0ea88f)' }} />
            Recommended for You
          </div>
          <Link to="/home/jobs" className="dash-btn-ghost" style={{ fontSize: 11 }}>
            Browse All
            <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        </div>

        {!recommended?.length ? (
          <div className="empty-state">
            <svg width="36" height="36" fill="none" stroke="#cbd5e1" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: '0 auto 10px' }}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            No recommendations yet.
          </div>
        ) : (
          recommended.slice(0, 6).map((job) => (
            <Link key={job._id} to={`/home/jobs/details/${job._id}`} className="job-row" style={{ textDecoration: 'none', display: 'flex' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: '#f0fdf9', border: '1px solid #6ee7b7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="16" height="16" fill="none" stroke="#0d7a6b" strokeWidth="2" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                </div>
                <div>
                  <p style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: 13, color: '#1e293b', margin: 0 }}>{job.title}</p>
                  <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>{job.company}</p>
                </div>
              </div>
              <svg width="14" height="14" fill="none" stroke="#94a3b8" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0, alignSelf: 'center' }}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          ))
        )}
      </div>
    </div>
  </div>
);

/* ================= MAIN PAGE ================= */
const DeshboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);
  const [summary, setSummary] = useState(null);
  const [myPosts, setMyPosts] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [profileProgress, setProfileProgress] = useState({ percent: 0 });

  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role) setRole(user.role);
  }, [user]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      if (role === "Employer") {
        setSummary(await fetchDashboardSummary());
        setMyPosts(await fetchMyPosts());
        setApplicants(await fetchMyApplicants());
      }
      if (role === "Job Seeker") {
        setAppliedJobs(await fetchAppliedJobs());
        setRecommended(await fetchRecommendedJobs());
        setProfileProgress(await fetchProfileProgress());
      }
      setLoading(false);
    };
    load();
  }, [role]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete job?")) return;
    await deleteJobPost(id);
    toast.success("Deleted");
    setMyPosts(await fetchMyPosts());
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 48, height: 48, border: '3px solid #e2e8f0', borderTopColor: '#0f2942', borderRadius: '50%', margin: '0 auto 16px', animation: 'spin 0.8s linear infinite' }} />
        <p style={{ fontFamily: 'Sora, sans-serif', color: '#64748b', fontSize: 14 }}>Loading dashboard...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );

  if (!role) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <button onClick={() => navigate("/")} className="dash-btn-primary">Go to Login</button>
    </div>
  );

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <>
      <style>{styles}</style>
      <section className="dash-root dash-bg" style={{ paddingBottom: 60 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '36px 20px' }}>

          {/* Header */}
          <div className="fade-up" style={{ marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <p style={{ fontFamily: 'DM Sans', fontSize: 13, color: '#94a3b8', fontWeight: 500, margin: '0 0 4px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                {greeting()}, {user?.name || user?.email?.split('@')[0] || 'there'} 👋
              </p>
              <h1 style={{ fontFamily: 'Sora', fontSize: 30, fontWeight: 800, color: '#0f2942', margin: 0 }}>
                {role === 'Employer' ? 'Employer Dashboard' : 'Job Seeker Dashboard'}
              </h1>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{
                fontFamily: 'Sora', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em',
                textTransform: 'uppercase', padding: '6px 14px', borderRadius: 20,
                background: role === 'Employer' ? '#eff6ff' : '#f0fdf9',
                color: role === 'Employer' ? '#1d4ed8' : '#0d7a6b',
                border: `1px solid ${role === 'Employer' ? '#bfdbfe' : '#6ee7b7'}`
              }}>
                {role}
              </span>
            </div>
          </div>

          {role === "Employer" && (
            <EmployerDashboard summary={summary} myPosts={myPosts} applicants={applicants} onDelete={handleDelete} />
          )}
          {role === "Job Seeker" && (
            <JobSeekerDashboard profileProgress={profileProgress} appliedJobs={appliedJobs} recommended={recommended} />
          )}
        </div>
      </section>

      {/* <Contact /> */}
      <Footer />
    </>
  );
};

export default DeshboardPage;