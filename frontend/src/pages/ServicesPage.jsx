import React from 'react'
import image1 from '../images/service-page-1.avif'
import image2 from '../images/service-page-2.png'
import image3 from '../images/service-page-3.png'
import Footer from '../components/Footer';
// import Contact from '../components/Contact';

const ServicesPage = () => {

  const categories = [
    {
      name: "Development & IT",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#14804A" />
          <path stroke="white" d="M8 12l2-2m0 0l2 2m-2-2v6" />
        </svg>
      ),
    },
    {
      name: "Marketing & Sales",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#14804A" />
          <circle cx="12" cy="12" r="3" stroke="white" strokeWidth={2} />
          <path stroke="white" d="M12 6v2" />
        </svg>
      ),
    },
    {
      name: "Customer Service",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#14804A" />
          <path stroke="white" d="M9 15a3 3 0 006 0" />
          <circle cx="9" cy="10" r="1" fill="white" />
          <circle cx="15" cy="10" r="1" fill="white" />
        </svg>
      ),
    },
    {
      name: "Design & Creative",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#14804A" />
          <path stroke="white" d="M8 16h8M9 8h6M12 8v8" />
        </svg>
      ),
    },
    {
      name: "Legal & Finance",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#14804A" />
          <path stroke="white" d="M8 12h8M12 8v8" />
        </svg>
      ),
    },
    {
      name: "Product Management",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#14804A" />
          <path stroke="white" d="M9 10h6M10 14h4" />
        </svg>
      ),
    },
    {
      name: "Writing & Translation",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#14804A" />
          <path stroke="white" d="M8 15h8M9 8h6" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

        .services-page {
          font-family: 'DM Sans', sans-serif;
          background: #f8faf8;
        }

        .services-page h1,
        .services-page h2 {
          font-family: 'Playfair Display', serif;
        }

        /* ── Hero ── */
        .sp-hero {
          position: relative;
          overflow: hidden;
          padding: 80px 0 60px;
        }

        .sp-hero::before {
          content: '';
          position: absolute;
          top: -120px;
          right: -120px;
          width: 480px;
          height: 480px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(20,128,74,.12) 0%, transparent 70%);
          pointer-events: none;
        }

        .sp-hero::after {
          content: '';
          position: absolute;
          bottom: -80px;
          left: -80px;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(20,128,74,.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .sp-hero-card {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 56px;
          align-items: center;
          background: #fff;
          border-radius: 32px;
          box-shadow: 0 4px 40px rgba(20,128,74,.08), 0 1px 4px rgba(0,0,0,.04);
          padding: 56px 56px;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 768px) {
          .sp-hero-card { grid-template-columns: 1fr; padding: 32px 24px; gap: 32px; }
          .sp-hero { padding: 40px 16px 40px; }
        }

        .sp-hero-img-wrap {
          border-radius: 24px;
          overflow: hidden;
          height: 420px;
          position: relative;
          box-shadow: 0 20px 60px rgba(0,0,0,.12);
        }

        .sp-hero-img-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(20,128,74,.15) 0%, transparent 60%);
          pointer-events: none;
        }

        .sp-hero-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s ease;
        }

        .sp-hero-img-wrap:hover img { transform: scale(1.04); }

        .sp-badge {
          display: inline-block;
          background: rgba(20,128,74,.1);
          color: #14804A;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: .08em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 100px;
          margin-bottom: 18px;
        }

        .sp-hero-title {
          font-size: clamp(2rem, 4vw, 3rem);
          line-height: 1.2;
          color: #0f1f0f;
          margin-bottom: 16px;
        }

        .sp-hero-title span { color: #14804A; }

        .sp-hero-desc {
          color: #5a6b5a;
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 36px;
          font-weight: 300;
        }

        .sp-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #14804A;
          color: #fff;
          padding: 14px 28px;
          border-radius: 14px;
          font-weight: 600;
          font-size: .95rem;
          text-decoration: none;
          transition: background .2s, transform .2s, box-shadow .2s;
          box-shadow: 0 4px 20px rgba(20,128,74,.3);
        }

        .sp-btn-primary:hover {
          background: #0f6638;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(20,128,74,.4);
        }

        .sp-btn-primary svg { transition: transform .2s; }
        .sp-btn-primary:hover svg { transform: translateX(4px); }

        /* ── Stats strip ── */
        .sp-stats {
          max-width: 1200px;
          margin: 40px auto 0;
          padding: 0 32px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        @media (max-width: 640px) { .sp-stats { grid-template-columns: 1fr; padding: 0 16px; } }

        .sp-stat-card {
          background: #fff;
          border: 1px solid #e8f0e8;
          border-radius: 20px;
          padding: 24px 28px;
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .sp-stat-icon {
          width: 48px;
          height: 48px;
          background: rgba(20,128,74,.08);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sp-stat-number {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 900;
          color: #14804A;
          line-height: 1;
        }

        .sp-stat-label {
          font-size: .8rem;
          color: #7a8f7a;
          margin-top: 4px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: .05em;
        }

        /* ── Employer / Candidate ── */
        .sp-dual {
          max-width: 1200px;
          margin: 60px auto 0;
          padding: 0 32px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        @media (max-width: 768px) { .sp-dual { grid-template-columns: 1fr; padding: 0 16px; } }

        .sp-dual-card {
          background: #fff;
          border-radius: 28px;
          padding: 40px 36px 36px;
          box-shadow: 0 4px 24px rgba(0,0,0,.05);
          border: 1px solid #f0f5f0;
          transition: transform .25s, box-shadow .25s;
          position: relative;
          overflow: hidden;
        }

        .sp-dual-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, #14804A, #22c55e);
          border-radius: 28px 28px 0 0;
        }

        .sp-dual-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(20,128,74,.12);
        }

        .sp-dual-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: #14804A;
          margin-bottom: 10px;
        }

        .sp-dual-title {
          font-size: 2rem;
          font-weight: 700;
          color: #0f1f0f;
          margin-bottom: 10px;
          line-height: 1.2;
        }

        .sp-dual-desc {
          color: #5a6b5a;
          margin-bottom: 28px;
          font-size: .95rem;
          line-height: 1.65;
          font-weight: 300;
        }

        .sp-dual-footer {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
        }

        .sp-dual-card img {
          width: 130px;
          height: 110px;
          object-fit: contain;
          filter: drop-shadow(0 4px 12px rgba(0,0,0,.1));
        }

        /* ── Categories ── */
        .sp-cats {
          max-width: 1200px;
          margin: 72px auto 0;
          padding: 0 32px 80px;
        }

        @media (max-width: 768px) { .sp-cats { padding: 0 16px 60px; margin-top: 48px; } }

        .sp-cats-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 36px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .sp-cats-title {
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 900;
          color: #0f1f0f;
          margin-bottom: 6px;
        }

        .sp-cats-sub {
          color: #7a8f7a;
          font-size: 1rem;
          font-weight: 400;
        }

        .sp-cats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        @media (max-width: 1024px) { .sp-cats-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 480px) { .sp-cats-grid { grid-template-columns: 1fr; } }

        .sp-cat-card {
          background: #fff;
          border-radius: 22px;
          padding: 28px 24px;
          border: 1px solid #eef3ee;
          cursor: pointer;
          transition: transform .25s, box-shadow .25s, border-color .25s;
          position: relative;
          overflow: hidden;
        }

        .sp-cat-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(20,128,74,.05) 0%, transparent 60%);
          opacity: 0;
          transition: opacity .25s;
          pointer-events: none;
        }

        .sp-cat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(20,128,74,.14);
          border-color: rgba(20,128,74,.25);
        }

        .sp-cat-card:hover::after { opacity: 1; }

        .sp-cat-icon {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #14804A, #22c55e);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          box-shadow: 0 6px 20px rgba(20,128,74,.25);
        }

        .sp-cat-icon svg { width: 26px; height: 26px; }
        .sp-cat-icon circle[fill="#14804A"] { fill: transparent !important; }

        .sp-cat-name {
          font-size: 1rem;
          font-weight: 600;
          color: #1a2e1a;
          margin-bottom: 6px;
        }

        .sp-cat-arrow {
          font-size: .8rem;
          color: #14804A;
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity .2s, transform .2s;
          font-weight: 600;
        }

        .sp-cat-card:hover .sp-cat-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .sp-cat-viewall {
          background: linear-gradient(135deg, #14804A 0%, #0f6638 100%);
          border-radius: 22px;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          transition: transform .25s, box-shadow .25s;
          min-height: 140px;
          text-decoration: none;
          box-shadow: 0 6px 24px rgba(20,128,74,.3);
        }

        .sp-cat-viewall:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(20,128,74,.4);
        }

        .sp-cat-viewall-text {
          color: #fff;
          font-weight: 700;
          font-size: 1rem;
          font-family: 'DM Sans', sans-serif;
        }

        .sp-cat-viewall-sub {
          color: rgba(255,255,255,.7);
          font-size: .8rem;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── Divider ── */
        .sp-divider {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          border-top: 1px solid #eef3ee;
        }
      `}</style>

      <div className="services-page">
        <section>

          {/* ─── HERO ─── */}
          <div className="sp-hero">
            <div className="sp-hero-card">
              <div className="sp-hero-img-wrap">
                <img src={image1} alt="service" />
              </div>

              <div>
                <span className="sp-badge">✦ Trusted Reviews</span>

                <h2 className="sp-hero-title">
                  Read company reviews &amp; avoid <span>career mistakes</span>
                </h2>

                <p className="sp-hero-desc">
                  Discover honest employee experiences and choose the right company
                  for your career growth.
                </p>

                <a href="/home" className="sp-btn-primary">
                  Explore Company Reviews
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Stats strip */}
            <div className="sp-stats">
              {[
                { n: "50K+", label: "Companies Reviewed", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14804A" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg> },
                { n: "1.2M", label: "Verified Reviews", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14804A" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg> },
                { n: "98%", label: "Satisfaction Rate", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14804A" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/></svg> },
              ].map(s => (
                <div key={s.n} className="sp-stat-card">
                  <div className="sp-stat-icon">{s.icon}</div>
                  <div>
                    <div className="sp-stat-number">{s.n}</div>
                    <div className="sp-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ─── EMPLOYER / CANDIDATE ─── */}
          <div className="sp-dual">
            {/* EMPLOYER */}
            <div className="sp-dual-card">
              <p className="sp-dual-label">For Businesses</p>
              <h2 className="sp-dual-title">For Employers</h2>
              <p className="sp-dual-desc">
                Find professionals from around the world and across all skills.
              </p>
              <div className="sp-dual-footer">
                <button className="sp-btn-primary">Post Jobs</button>
                <img src={image2} alt="Employer" />
              </div>
            </div>

            {/* CANDIDATE */}
            <div className="sp-dual-card">
              <p className="sp-dual-label">For Job Seekers</p>
              <h2 className="sp-dual-title">For Candidate</h2>
              <p className="sp-dual-desc">
                Build your professional profile and discover new opportunities.
              </p>
              <div className="sp-dual-footer">
                <button className="sp-btn-primary">Upload your CV</button>
                <img src={image3} alt="Candidate" />
              </div>
            </div>
          </div>

          {/* ─── CATEGORIES ─── */}
          <div className="sp-cats">
            <div className="sp-cats-header">
              <div>
                <h1 className="sp-cats-title">Popular Categories</h1>
                <p className="sp-cats-sub">Find and hire professionals across all skills</p>
              </div>
            </div>

            <div className="sp-cats-grid">
              {categories.map((cat) => (
                <div key={cat.name} className="sp-cat-card">
                  <div className="sp-cat-icon">{cat.icon}</div>
                  <div className="sp-cat-name">{cat.name}</div>
                  <div className="sp-cat-arrow">Explore →</div>
                </div>
              ))}

              {/* VIEW ALL */}
              <a href="/home/services" className="sp-cat-viewall">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg>
                <span className="sp-cat-viewall-text">View All</span>
                <span className="sp-cat-viewall-sub">See all categories →</span>
              </a>
            </div>
          </div>

        </section>

        {/* <Contact /> */}
        <Footer />
      </div>
    </>
  );
};

export default ServicesPage;