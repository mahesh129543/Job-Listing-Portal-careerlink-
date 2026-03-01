import Footer from '../components/Footer';
// import Contact from '../components/Contact';
import { useState } from "react";
import { useForm } from "react-hook-form";
import { createJobpostApi } from '../apis/jobApi';

const jobTypes = ["Full-Time", "Part-Time", "Internship", "Remote"];
const qualifications = ["Bachelor Degree", "Master's Degree", "Diploma"];
const Experience = ["Fresher", "0-1", "2-3", "3-4", "4-5"];

const CreateJobPage = () => {
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [serverMsg, setServerMsg] = useState("");

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const handleAddSkill = (e) => {
    e.preventDefault();
    const skill = skillInput.trim();
    if (skill && !skills.includes(skill)) {
      setSkills([...skills, skill]);
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setServerMsg("");
    try {
      const payload = { ...data, skills };
      const response = await createJobpostApi(payload);
      if (response) setServerMsg("Job posted successfully ✅");
      reset();
      setSkills([]);
    } catch (err) {
      setServerMsg("Error posting job. Check fields and try again.");
    }
    setLoading(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');

        :root {
          --navy: #0b2d3a;
          --teal: #00a896;
          --teal-soft: rgba(0,168,150,.09);
          --teal-mid: rgba(0,168,150,.18);
          --teal-border: rgba(0,168,150,.3);
          --ink: #0f2028;
          --muted: #6b8290;
          --border: #e2e8ec;
          --surface: #ffffff;
          --bg: #f2f5f7;
          --danger: #e5534b;
        }

        .cj * { box-sizing: border-box; margin: 0; padding: 0; }

        .cj {
          font-family: 'Epilogue', sans-serif;
          min-height: 100vh;
          background: var(--bg);
          background-image:
            radial-gradient(ellipse 70% 50% at 5% 0%, rgba(0,168,150,.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 95% 100%, rgba(11,45,58,.05) 0%, transparent 60%);
        }

        /* ── Top bar ── */
        .cj-topbar {
          background: var(--navy);
          padding: 48px 24px 36px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .cj-topbar::before {
          content: '';
          position: absolute;
          top: -120px; left: 50%;
          transform: translateX(-50%);
          width: 500px; height: 300px;
          background: radial-gradient(ellipse, rgba(0,168,150,.18) 0%, transparent 70%);
          pointer-events: none;
        }

        .cj-topbar-eyebrow {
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
        }

        .cj-topbar-title {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 900;
          color: #fff;
          letter-spacing: -.025em;
          line-height: 1.1;
        }

        .cj-topbar-title span { color: #00d4c2; }

        .cj-topbar-sub {
          color: rgba(255,255,255,.45);
          font-size: .9rem;
          font-weight: 300;
          margin-top: 10px;
        }

        /* ── Main layout ── */
        .cj-body {
          max-width: 860px;
          margin: -24px auto 0;
          padding: 0 20px 80px;
          position: relative;
          z-index: 1;
        }

        /* ── Form card ── */
        .cj-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 36px 40px;
          margin-bottom: 20px;
        }

        @media (max-width: 600px) { .cj-card { padding: 24px 20px; } }

        .cj-card-label {
          font-size: .68rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--teal);
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cj-card-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--border);
        }

        /* ── Grid rows ── */
        .cj-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }

        @media (max-width: 600px) { .cj-row { grid-template-columns: 1fr; } }

        .cj-row:last-child { margin-bottom: 0; }

        /* ── Field ── */
        .cj-field { display: flex; flex-direction: column; gap: 6px; }

        .cj-label {
          font-size: .75rem;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: .02em;
        }

        .cj-input,
        .cj-select,
        .cj-textarea {
          font-family: 'Epilogue', sans-serif;
          font-size: .88rem;
          color: var(--ink);
          background: #f8fafb;
          border: 1.5px solid var(--border);
          border-radius: 12px;
          padding: 12px 14px;
          outline: none;
          transition: border-color .18s, background .18s, box-shadow .18s;
          width: 100%;
        }

        .cj-input::placeholder,
        .cj-textarea::placeholder { color: #aab5bb; }

        .cj-input:focus,
        .cj-select:focus,
        .cj-textarea:focus {
          border-color: var(--teal);
          background: var(--surface);
          box-shadow: 0 0 0 3px var(--teal-soft);
        }

        .cj-input.err { border-color: var(--danger); }
        .cj-err-msg { font-size: .72rem; color: var(--danger); font-weight: 500; }

        .cj-select { cursor: pointer; appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b8290' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; padding-right: 36px; }

        .cj-textarea { resize: vertical; min-height: 130px; }

        /* ── Skill row ── */
        .cj-skill-row {
          display: flex;
          gap: 10px;
          margin-bottom: 12px;
        }

        .cj-skill-row .cj-input { flex: 1; margin-bottom: 0; }

        .cj-add-btn {
          padding: 12px 20px;
          background: var(--navy);
          color: #fff;
          border: none;
          border-radius: 12px;
          font-family: 'Epilogue', sans-serif;
          font-size: .85rem;
          font-weight: 700;
          cursor: pointer;
          transition: background .18s;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .cj-add-btn:hover { background: var(--teal); }

        .cj-skills-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          min-height: 16px;
        }

        .cj-skill-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--teal-soft);
          border: 1px solid var(--teal-mid);
          color: var(--teal);
          font-size: .78rem;
          font-weight: 600;
          padding: 6px 12px;
          border-radius: 9px;
          animation: chipIn .18s ease;
        }

        @keyframes chipIn {
          from { opacity: 0; transform: scale(.85); }
          to   { opacity: 1; transform: scale(1); }
        }

        .cj-skill-remove {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--teal);
          font-size: 1rem;
          line-height: 1;
          padding: 0;
          display: flex;
          align-items: center;
          opacity: .6;
          transition: opacity .15s;
        }

        .cj-skill-remove:hover { opacity: 1; color: var(--danger); }

        /* ── Submit ── */
        .cj-submit-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 28px 40px;
        }

        @media (max-width: 600px) { .cj-submit-card { padding: 20px; } }

        .cj-submit-btn {
          width: 100%;
          padding: 16px;
          background: var(--navy);
          color: #fff;
          border: none;
          border-radius: 14px;
          font-family: 'Epilogue', sans-serif;
          font-size: 1rem;
          font-weight: 800;
          cursor: pointer;
          transition: background .18s, transform .15s, box-shadow .18s;
          box-shadow: 0 4px 20px rgba(11,45,58,.25);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .cj-submit-btn:hover:not(:disabled) {
          background: var(--teal);
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(0,168,150,.35);
        }

        .cj-submit-btn:disabled { opacity: .6; cursor: not-allowed; }

        .cj-spinner {
          width: 18px; height: 18px;
          border: 2.5px solid rgba(255,255,255,.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin .65s linear infinite;
          flex-shrink: 0;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .cj-server-msg {
          text-align: center;
          font-size: .85rem;
          font-weight: 600;
          color: var(--teal);
          padding: 12px 16px;
          background: var(--teal-soft);
          border: 1px solid var(--teal-mid);
          border-radius: 12px;
        }

        .cj-server-msg.err {
          color: var(--danger);
          background: rgba(229,83,75,.06);
          border-color: rgba(229,83,75,.2);
        }
      `}</style>

      <div className="cj">

        {/* ── Top bar ── */}
        <div className="cj-topbar">
          <div className="cj-topbar-eyebrow">
            <svg width="7" height="7" viewBox="0 0 7 7" fill="#5de0d4"><circle cx="3.5" cy="3.5" r="3.5"/></svg>
            Employer Tools
          </div>
          <h1 className="cj-topbar-title">Create a <span>Job Post</span></h1>
          <p className="cj-topbar-sub">Fill in the details below to attract the right candidates</p>
        </div>

        <div className="cj-body">
          <form onSubmit={handleSubmit(onSubmit)}>

            {/* ── Card 1: Basic Info ── */}
            <div className="cj-card">
              <div className="cj-card-label">Basic Information</div>

              <div className="cj-row">
                <div className="cj-field">
                  <label className="cj-label">Job Title *</label>
                  <input
                    {...register("title", { required: "Title is required" })}
                    className={`cj-input${errors.title ? " err" : ""}`}
                    placeholder="e.g. Frontend Developer"
                  />
                  {errors.title && <span className="cj-err-msg">{errors.title.message}</span>}
                </div>
                <div className="cj-field">
                  <label className="cj-label">Company Name *</label>
                  <input
                    {...register("company", { required: "Company is required" })}
                    className={`cj-input${errors.company ? " err" : ""}`}
                    placeholder="e.g. Google"
                  />
                  {errors.company && <span className="cj-err-msg">{errors.company.message}</span>}
                </div>
              </div>

              <div className="cj-row">
                <div className="cj-field">
                  <label className="cj-label">Location *</label>
                  <input
                    {...register("location", { required: "Location is required" })}
                    className="cj-input"
                    placeholder="e.g. Pune, Remote"
                  />
                </div>
                <div className="cj-field">
                  <label className="cj-label">Salary *</label>
                  <input
                    {...register("salary", { required: "Salary is required" })}
                    className="cj-input"
                    placeholder="e.g. 10 LPA"
                  />
                </div>
              </div>
            </div>

            {/* ── Card 2: Role Details ── */}
            <div className="cj-card">
              <div className="cj-card-label">Role Details</div>

              <div className="cj-row">
                <div className="cj-field">
                  <label className="cj-label">Job Type</label>
                  <select {...register("jobType")} className="cj-select">
                    {jobTypes.map((jt) => <option key={jt}>{jt}</option>)}
                  </select>
                </div>
                <div className="cj-field">
                  <label className="cj-label">Qualification</label>
                  <select {...register("qualification")} className="cj-select">
                    {qualifications.map((q) => <option key={q}>{q}</option>)}
                  </select>
                </div>
              </div>

              <div className="cj-row">
                <div className="cj-field">
                  <label className="cj-label">Experience</label>
                  <select {...register("experience")} className="cj-select">
                    {Experience.map((ex) => <option key={ex}>{ex}</option>)}
                  </select>
                </div>
                <div className="cj-field">
                  <label className="cj-label">Application Deadline</label>
                  <input type="date" {...register("dueDate")} className="cj-input" />
                </div>
              </div>
            </div>

            {/* ── Card 3: Skills ── */}
            <div className="cj-card">
              <div className="cj-card-label">Required Skills</div>

              <div className="cj-skill-row">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddSkill(e)}
                  className="cj-input"
                  placeholder="Type a skill and click Add… (e.g. React, Node.js)"
                />
                <button type="button" onClick={handleAddSkill} className="cj-add-btn">
                  + Add
                </button>
              </div>

              <div className="cj-skills-wrap">
                {skills.map((skill) => (
                  <span key={skill} className="cj-skill-chip">
                    {skill}
                    <button
                      type="button"
                      className="cj-skill-remove"
                      onClick={() => handleRemoveSkill(skill)}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* ── Card 4: Description ── */}
            <div className="cj-card">
              <div className="cj-card-label">Job Description</div>
              <div className="cj-field">
                <textarea
                  {...register("description", { required: "Description is required" })}
                  className={`cj-textarea${errors.description ? " err" : ""}`}
                  placeholder="Describe responsibilities, perks, expectations, culture…"
                />
                {errors.description && <span className="cj-err-msg">{errors.description.message}</span>}
              </div>
            </div>

            {/* ── Submit ── */}
            <div className="cj-submit-card">
              <button type="submit" className="cj-submit-btn" disabled={loading}>
                {loading ? (
                  <>
                    <span className="cj-spinner" />
                    Publishing…
                  </>
                ) : (
                  <>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
                    </svg>
                    Publish Job Post
                  </>
                )}
              </button>

              {serverMsg && (
                <div className={`cj-server-msg${serverMsg.includes("Error") ? " err" : ""}`}>
                  {serverMsg}
                </div>
              )}
            </div>

          </form>
        </div>

        {/* <Contact /> */}
        <Footer />
      </div>
    </>
  );
};

export default CreateJobPage;