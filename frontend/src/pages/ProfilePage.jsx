import { useForm } from "react-hook-form";
import {
  createProfileApi,
  getProfileApi,
  updateProfileApi,
} from "../apis/profileApi";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Contact from "../components/Contact";

const ProfilePage = () => {
  const { register, handleSubmit, reset } = useForm();

  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [showCoverLetter, setShowCoverLetter] = useState(false);

  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [previewCoverImage, setPreviewCoverImage] = useState(null);
  const [previewResume, setPreviewResume] = useState(null);

  const [photoFileName, setPhotoFileName] = useState(null);
  const [coverFileName, setCoverFileName] = useState(null);
  const [resumeFileName, setResumeFileName] = useState(null);

  // =========================
  // submit
  // =========================
  const onSubmit = async (data) => {
    const formData = new FormData();

    if (data.photo?.[0]) formData.append("photo", data.photo[0]);
    if (data.coverImage?.[0])
      formData.append("coverImage", data.coverImage[0]);

    formData.append("firstName", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("email", data.email);
    formData.append("number", data.number);
    formData.append("description", data.description);
    formData.append("dob", data.dob);
    formData.append("age", data.age);
    formData.append("gender", data.gender);
    formData.append("languages", data.languages);
    formData.append("qualification", data.qualification);
    formData.append("experience", data.experience);

    if (data.resume?.[0]) formData.append("resume", data.resume[0]);

    if (profile) {
      await updateProfileApi(formData);
      toast.success("Profile updated ✅");
      setEditMode(false);
    } else {
      await createProfileApi(formData);
      toast.success("Profile created successfully ✅");
    }

    fetchProfile();
  };

  // =========================
  // fetch profile
  // =========================
  const fetchProfile = async () => {
    const data = await getProfileApi();
    const p = data?.profile;

    if (!p) return;

    setProfile(p);
    setPreviewPhoto(p.photoUrl);
    setPreviewCoverImage(p.coverImageUrl);
    setPreviewResume(p.resumeUrl);

    reset({
      firstName: p.firstName || "",
      lastName: p.lastName || "",
      email: p.email || "",
      number: p.number || "",
      description: p.description || "",
      dob: p.dob ? p.dob.split("T")[0] : "",
      age: p.age || "",
      gender: p.gender || "",
      languages: p.languages || "",
      qualification: p.qualification || "",
      experience: p.experience || "",
    });
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        .profile-root {
          font-family: 'DM Sans', sans-serif;
        }
        .profile-root h1, .profile-root h2, .profile-root h3, .section-title {
          font-family: 'Sora', sans-serif;
        }

        .card-glass {
          background: rgba(255,255,255,0.85);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.6);
        }

        .cover-bar {
          background: linear-gradient(135deg, #0f2942 0%, #1a4a6e 40%, #0d7a6b 100%);
          position: relative;
          overflow: hidden;
        }
        .cover-bar::before {
          content: '';
          position: absolute;
          top: -40%;
          right: -10%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(255,255,255,0.07) 0%, transparent 70%);
          border-radius: 50%;
        }
        .cover-bar::after {
          content: '';
          position: absolute;
          bottom: -30%;
          left: 5%;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(13,122,107,0.3) 0%, transparent 70%);
          border-radius: 50%;
        }

        .btn-primary {
          background: linear-gradient(135deg, #0f2942, #1a4a6e);
          color: white;
          border: none;
          padding: 10px 22px;
          border-radius: 10px;
          font-family: 'Sora', sans-serif;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          letter-spacing: 0.01em;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(15,41,66,0.35);
        }

        .btn-outline {
          background: transparent;
          color: #0f2942;
          border: 1.5px solid #0f2942;
          padding: 9px 20px;
          border-radius: 10px;
          font-family: 'Sora', sans-serif;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }
        .btn-outline:hover {
          background: #0f2942;
          color: white;
        }

        .btn-teal {
          background: linear-gradient(135deg, #0d7a6b, #0ea88f);
          color: white;
          border: none;
          padding: 10px 22px;
          border-radius: 10px;
          font-family: 'Sora', sans-serif;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }
        .btn-teal:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(13,122,107,0.35);
        }

        .btn-ghost {
          background: #f1f5f9;
          color: #475569;
          border: none;
          padding: 9px 18px;
          border-radius: 10px;
          font-family: 'Sora', sans-serif;
          font-weight: 500;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }
        .btn-ghost:hover { background: #e2e8f0; }

        .info-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #f0f9ff;
          color: #0369a1;
          border: 1px solid #bae6fd;
          border-radius: 20px;
          padding: 5px 14px;
          font-size: 13px;
          font-weight: 500;
        }

        .stat-card {
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 18px 20px;
          transition: box-shadow 0.2s;
        }
        .stat-card:hover {
          box-shadow: 0 4px 20px rgba(0,0,0,0.07);
        }

        .stat-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #94a3b8;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .stat-value {
          font-family: 'Sora', sans-serif;
          font-size: 15px;
          font-weight: 600;
          color: #1e293b;
        }

        .form-label {
          font-family: 'Sora', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #64748b;
          margin-bottom: 6px;
          display: block;
        }
        .form-input {
          width: 100%;
          border: 1.5px solid #e2e8f0;
          background: #f8fafc;
          padding: 11px 14px;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #1e293b;
          transition: border-color 0.2s, box-shadow 0.2s;
          outline: none;
          box-sizing: border-box;
        }
        .form-input:focus {
          border-color: #1a4a6e;
          box-shadow: 0 0 0 3px rgba(26,74,110,0.1);
          background: white;
        }
        .form-input::placeholder { color: #94a3b8; }

        .file-input-wrapper {
          border: 2px dashed #cbd5e1;
          border-radius: 10px;
          padding: 16px;
          text-align: center;
          background: #f8fafc;
          cursor: pointer;
          transition: border-color 0.2s;
        }
        .file-input-wrapper:hover { border-color: #1a4a6e; }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.55);
          backdrop-filter: blur(4px);
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .modal-box {
          background: white;
          border-radius: 20px;
          max-width: 680px;
          width: 100%;
          max-height: 80vh;
          overflow-y: auto;
          box-shadow: 0 25px 60px rgba(0,0,0,0.2);
        }

        .section-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
          margin: 24px 0;
        }

        .avatar-ring {
          border: 4px solid white;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }

        .bg-page {
          background: linear-gradient(160deg, #f0f4f8 0%, #e8f4f1 100%);
          min-height: 100vh;
        }
      `}</style>

      <section className="profile-root bg-page py-10 px-4 lg:px-12">

        {/* ================= PROFILE VIEW ================= */}
        {profile && !editMode ? (
          <div style={{ maxWidth: 860, margin: '0 auto' }}>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <span style={{
                fontFamily: 'Sora, sans-serif',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#0d7a6b',
                background: '#d1fae5',
                padding: '5px 14px',
                borderRadius: 20,
                display: 'inline-block',
                marginBottom: 12
              }}>My Account</span>
              <h1 style={{
                fontFamily: 'Sora, sans-serif',
                fontSize: 32,
                fontWeight: 700,
                color: '#0f2942',
                margin: 0
              }}>Profile</h1>
            </div>

            {/* Main card */}
            <div className="card-glass" style={{ borderRadius: 24, overflow: 'hidden', boxShadow: '0 10px 40px rgba(15,41,66,0.1)' }}>

              {/* Cover + overlapping avatar */}
              <div style={{ position: 'relative', marginBottom: 60 }}>
                {/* Cover image */}
                <div className="cover-bar" style={{ height: 220, position: 'relative', borderRadius: '24px 24px 0 0', overflow: 'hidden' }}>
                  {profile.coverImageUrl && (
                    <img src={profile.coverImageUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}
                  <div style={{ position: 'absolute', bottom: 20, right: 28, opacity: 0.18 }}>
                    <div style={{ fontFamily: 'Sora', fontSize: 72, fontWeight: 700, color: 'white', lineHeight: 1 }}>JOB</div>
                  </div>
                </div>

                {/* Avatar overlapping cover bottom-left */}
                <div style={{ position: 'absolute', bottom: -48, left: 32 }}>
                  <img
                    src={profile.photoUrl}
                    className="avatar-ring"
                    style={{ width: 110, height: 110, borderRadius: '50%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </div>

              <div style={{ padding: '0 32px 32px' }}>

                {/* Name + badges + buttons all below cover */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
                  {/* Left: name, email, chips */}
                  <div>
                    <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 24, fontWeight: 700, color: '#0f2942', margin: '0 0 4px' }}>
                      {profile.firstName} {profile.lastName}
                    </h2>
                    <p style={{ color: '#64748b', fontSize: 14, margin: '0 0 10px' }}>{profile.email}</p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <span className="info-chip">
                        <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 4 3 6 3s6-1 6-3v-5"/></svg>
                        {profile.qualification}
                      </span>
                      <span className="info-chip" style={{ background: '#fdf4ff', color: '#7e22ce', borderColor: '#e9d5ff' }}>
                        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        {profile.experience} yrs experience
                      </span>
                    </div>
                  </div>

                  {/* Right: action buttons */}
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                    {profile.coverLetterUrl && (
                      <button className="btn-teal" onClick={() => setShowCoverLetter(true)}>
                        <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                        Cover Letter
                      </button>
                    )}
                    {profile.resumeUrl && (
                      <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-outline">
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        Resume
                      </a>
                    )}
                    <button className="btn-primary" onClick={() => setEditMode(true)}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                      Edit Profile
                    </button>
                  </div>
                </div>

                <div className="section-divider" />

                {/* About */}
                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: 10 }}>About</div>
                  <p style={{ color: '#334155', fontSize: 15, lineHeight: 1.7, margin: 0 }}>{profile.description}</p>
                </div>

                <div className="section-divider" />

                {/* Stats grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14 }}>
                  <div className="stat-card">
                    <div className="stat-label">Phone</div>
                    <div className="stat-value">{profile.number}</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label">Gender</div>
                    <div className="stat-value" style={{ textTransform: 'capitalize' }}>{profile.gender}</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label">Languages</div>
                    <div className="stat-value">{profile.languages}</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label">Date of Birth</div>
                    <div className="stat-value">{profile.dob?.split("T")[0]}</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label">Age Group</div>
                    <div className="stat-value">{profile.age}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        ) : (
          /* ================= FORM ================= */
          <div style={{ maxWidth: 780, margin: '0 auto' }}>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <span style={{
                fontFamily: 'Sora, sans-serif',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: profile ? '#0d7a6b' : '#0369a1',
                background: profile ? '#d1fae5' : '#e0f2fe',
                padding: '5px 14px',
                borderRadius: 20,
                display: 'inline-block',
                marginBottom: 12
              }}>{profile ? 'Edit Mode' : 'Get Started'}</span>
              <h1 style={{
                fontFamily: 'Sora, sans-serif',
                fontSize: 30,
                fontWeight: 700,
                color: '#0f2942',
                margin: 0
              }}>{profile ? 'Update Your Profile' : 'Create Your Profile'}</h1>
              <p style={{ color: '#64748b', marginTop: 8, fontSize: 14 }}>Fill in your details to get matched with the right opportunities</p>
            </div>

            <div className="card-glass" style={{ borderRadius: 24, padding: '36px 40px', boxShadow: '0 10px 40px rgba(15,41,66,0.1)' }}>

              {/* Back button is OUTSIDE the form so it never triggers submit */}
              {profile && (
                <button type="button" onClick={() => setEditMode(false)} className="btn-ghost" style={{ marginBottom: 28 }}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                  Back to Profile
                </button>
              )}

              <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

                {/* Photos — using label wrapping for clean file click, no absolute positioning */}
                <div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontSize: 13, fontWeight: 700, color: '#0f2942', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 4, height: 16, background: 'linear-gradient(#0f2942,#0d7a6b)', borderRadius: 2 }} />
                    Profile Photos
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <label className="form-label" htmlFor="photo-input">Profile Photo</label>
                      <label htmlFor="photo-input" style={{
                        display: 'block', cursor: 'pointer', padding: '18px 16px', borderRadius: 12, textAlign: 'center',
                        border: photoFileName ? '2px solid #0d7a6b' : '2px dashed #cbd5e1',
                        background: photoFileName ? '#f0fdf9' : '#f8fafc',
                        transition: 'all 0.2s'
                      }}>
                        {photoFileName ? (
                          <>
                            <svg width="20" height="20" fill="none" stroke="#0d7a6b" strokeWidth="2" viewBox="0 0 24 24" style={{ display: 'block', margin: '0 auto 6px' }}><polyline points="20 6 9 17 4 12"/></svg>
                            <p style={{ fontSize: 12, color: '#0d7a6b', margin: 0, fontWeight: 600, wordBreak: 'break-all' }}>{photoFileName}</p>
                            <p style={{ fontSize: 11, color: '#6ee7b7', margin: '3px 0 0' }}>✓ Photo selected</p>
                          </>
                        ) : (
                          <>
                            <svg width="20" height="20" fill="none" stroke="#94a3b8" strokeWidth="1.5" viewBox="0 0 24 24" style={{ display: 'block', margin: '0 auto 6px' }}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                            <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>Click to upload photo</p>
                            <p style={{ fontSize: 11, color: '#cbd5e1', margin: '3px 0 0' }}>JPG, PNG up to 5MB</p>
                          </>
                        )}
                      </label>
                      <input id="photo-input" {...register("photo")} type="file" accept="image/*" style={{ display: 'none' }}
                        onChange={e => setPhotoFileName(e.target.files?.[0]?.name || null)} />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="cover-input">Cover Image</label>
                      <label htmlFor="cover-input" style={{
                        display: 'block', cursor: 'pointer', padding: '18px 16px', borderRadius: 12, textAlign: 'center',
                        border: coverFileName ? '2px solid #0d7a6b' : '2px dashed #cbd5e1',
                        background: coverFileName ? '#f0fdf9' : '#f8fafc',
                        transition: 'all 0.2s'
                      }}>
                        {coverFileName ? (
                          <>
                            <svg width="20" height="20" fill="none" stroke="#0d7a6b" strokeWidth="2" viewBox="0 0 24 24" style={{ display: 'block', margin: '0 auto 6px' }}><polyline points="20 6 9 17 4 12"/></svg>
                            <p style={{ fontSize: 12, color: '#0d7a6b', margin: 0, fontWeight: 600, wordBreak: 'break-all' }}>{coverFileName}</p>
                            <p style={{ fontSize: 11, color: '#6ee7b7', margin: '3px 0 0' }}>✓ Cover selected</p>
                          </>
                        ) : (
                          <>
                            <svg width="20" height="20" fill="none" stroke="#94a3b8" strokeWidth="1.5" viewBox="0 0 24 24" style={{ display: 'block', margin: '0 auto 6px' }}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                            <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>Click to upload cover</p>
                            <p style={{ fontSize: 11, color: '#cbd5e1', margin: '3px 0 0' }}>JPG, PNG up to 5MB</p>
                          </>
                        )}
                      </label>
                      <input id="cover-input" {...register("coverImage")} type="file" accept="image/*" style={{ display: 'none' }}
                        onChange={e => setCoverFileName(e.target.files?.[0]?.name || null)} />
                    </div>
                  </div>
                </div>

                {/* Personal Info */}
                <div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontSize: 13, fontWeight: 700, color: '#0f2942', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 4, height: 16, background: 'linear-gradient(#0f2942,#0d7a6b)', borderRadius: 2 }} />
                    Personal Information
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <label className="form-label">First Name</label>
                      <input {...register("firstName")} placeholder="John" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Last Name</label>
                      <input {...register("lastName")} placeholder="Doe" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Email Address</label>
                      <input {...register("email")} placeholder="john@example.com" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Phone Number</label>
                      <input {...register("number")} placeholder="+91 98765 43210" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Date of Birth</label>
                      <input type="date" {...register("dob")} className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Age Group</label>
                      <input {...register("age")} placeholder="e.g. 18-24" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Gender</label>
                      <input {...register("gender")} placeholder="Male / Female / Other" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Languages</label>
                      <input {...register("languages")} placeholder="English, Hindi..." className="form-input" />
                    </div>
                  </div>
                </div>

                {/* About */}
                <div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontSize: 13, fontWeight: 700, color: '#0f2942', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 4, height: 16, background: 'linear-gradient(#0f2942,#0d7a6b)', borderRadius: 2 }} />
                    About Yourself
                  </div>
                  <label className="form-label">Bio / Description</label>
                  <textarea
                    {...register("description")}
                    rows={4}
                    placeholder="Tell employers about yourself, your skills, and what you're looking for..."
                    className="form-input"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                {/* Professional */}
                <div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontSize: 13, fontWeight: 700, color: '#0f2942', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 4, height: 16, background: 'linear-gradient(#0f2942,#0d7a6b)', borderRadius: 2 }} />
                    Professional Details
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <label className="form-label">Qualification</label>
                      <input {...register("qualification")} placeholder="e.g. Bachelor Degree" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Years of Experience</label>
                      <input {...register("experience")} placeholder="e.g. 0-1" className="form-input" />
                    </div>
                  </div>
                </div>

                {/* Resume */}
                <div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontSize: 13, fontWeight: 700, color: '#0f2942', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 4, height: 16, background: 'linear-gradient(#0f2942,#0d7a6b)', borderRadius: 2 }} />
                    Documents
                  </div>
                  <label className="form-label" htmlFor="resume-input">Resume (PDF)</label>
                  <label htmlFor="resume-input" style={{
                    display: 'block', cursor: 'pointer', padding: '22px 16px', borderRadius: 12, textAlign: 'center',
                    border: resumeFileName ? '2px solid #0d7a6b' : '2px dashed #cbd5e1',
                    background: resumeFileName ? '#f0fdf9' : '#f8fafc',
                    transition: 'all 0.2s'
                  }}>
                    {resumeFileName ? (
                      <>
                        <svg width="24" height="24" fill="none" stroke="#0d7a6b" strokeWidth="2" viewBox="0 0 24 24" style={{ display: 'block', margin: '0 auto 8px' }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 12 18 15 15"/><line x1="12" y1="18" x2="12" y2="11"/></svg>
                        <p style={{ fontSize: 13, color: '#0d7a6b', margin: 0, fontWeight: 700, wordBreak: 'break-all' }}>{resumeFileName}</p>
                        <p style={{ fontSize: 12, color: '#6ee7b7', margin: '4px 0 0', fontWeight: 500 }}>✓ Resume ready to upload</p>
                      </>
                    ) : (
                      <>
                        <svg width="24" height="24" fill="none" stroke="#94a3b8" strokeWidth="1.5" viewBox="0 0 24 24" style={{ display: 'block', margin: '0 auto 8px' }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                        <p style={{ fontSize: 13, color: '#64748b', margin: 0, fontWeight: 500 }}>Click to upload your resume</p>
                        <p style={{ fontSize: 12, color: '#94a3b8', margin: '4px 0 0' }}>PDF, DOC up to 5MB</p>
                      </>
                    )}
                  </label>
                  <input id="resume-input" {...register("resume")} type="file" accept=".pdf,.doc,.docx" style={{ display: 'none' }}
                    onChange={e => setResumeFileName(e.target.files?.[0]?.name || null)} />
                </div>

                <button type="submit" className="btn-primary" style={{ fontSize: 15, padding: '14px 28px', justifyContent: 'center', background: 'linear-gradient(135deg, #0f2942 0%, #0d7a6b 100%)' }}>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                  {profile ? 'Save Changes' : 'Create Profile'}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>

      {/* ================= COVER LETTER MODAL ================= */}
      {showCoverLetter && (
        <div className="modal-overlay" onClick={() => setShowCoverLetter(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div style={{ padding: '28px 32px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 20, fontWeight: 700, color: '#0f2942', margin: 0 }}>Cover Letter</h2>
                <p style={{ color: '#94a3b8', fontSize: 13, margin: '4px 0 0' }}>{profile?.firstName} {profile?.lastName}</p>
              </div>
              <button onClick={() => setShowCoverLetter(false)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" fill="none" stroke="#64748b" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div style={{ padding: '28px 32px' }}>
              {profile?.coverLetterUrl ? (
                <iframe src={profile.coverLetterUrl} style={{ width: '100%', height: 500, border: 'none', borderRadius: 8 }} title="Cover Letter" />
              ) : (
                <p style={{ color: '#64748b', textAlign: 'center', padding: '40px 0' }}>No cover letter uploaded yet.</p>
              )}
            </div>
          </div>
        </div>
      )}

      <Contact />
      <Footer />
    </>
  );
};

export default ProfilePage;