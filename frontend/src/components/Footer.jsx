const Footer = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@300;400;500;600;700;800&display=swap');

        .ft * { box-sizing: border-box; margin: 0; padding: 0; }

        .ft {
          font-family: 'Epilogue', sans-serif;
          background: #0b2d3a;
          color: rgba(255,255,255,.6);
          padding: 64px 24px 0;
        }

        .ft-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* ── Top grid ── */
        .ft-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 1.4fr;
          gap: 40px;
          padding-bottom: 48px;
        }

        @media (max-width: 900px) { .ft-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 520px) { .ft-grid { grid-template-columns: 1fr; } }

        /* Brand column */
        .ft-brand-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .ft-brand-icon {
          width: 34px; height: 34px;
          border-radius: 10px;
          background: #00a896;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ft-brand-name {
          font-size: 1.05rem;
          font-weight: 800;
          color: #fff;
          letter-spacing: -.01em;
        }

        .ft-brand-tag {
          font-size: .62rem;
          color: #00d4c2;
          font-weight: 600;
          letter-spacing: .06em;
          text-transform: uppercase;
        }

        .ft-about {
          font-size: .82rem;
          line-height: 1.75;
          color: rgba(255,255,255,.45);
          font-weight: 300;
          margin-bottom: 20px;
        }

        .ft-socials {
          display: flex;
          gap: 9px;
        }

        .ft-social {
          width: 34px; height: 34px;
          border-radius: 9px;
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,.45);
          text-decoration: none;
          transition: background .18s, color .18s, border-color .18s;
        }

        .ft-social:hover {
          background: rgba(0,168,150,.15);
          border-color: rgba(0,168,150,.3);
          color: #00d4c2;
        }

        /* Columns */
        .ft-col-title {
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 18px;
        }

        .ft-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
          list-style: none;
        }

        .ft-links li a {
          font-size: .82rem;
          color: rgba(255,255,255,.45);
          text-decoration: none;
          font-weight: 400;
          transition: color .15s;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .ft-links li a:hover { color: #00d4c2; }

        .ft-links li a::before {
          content: '';
          width: 4px; height: 4px;
          border-radius: 50%;
          background: rgba(0,168,150,.5);
          flex-shrink: 0;
          transition: background .15s;
        }

        .ft-links li a:hover::before { background: #00d4c2; }

        /* Contact column */
        .ft-contact-rows {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ft-contact-row {
          display: flex;
          align-items: flex-start;
          gap: 11px;
        }

        .ft-contact-icon {
          width: 30px; height: 30px;
          border-radius: 8px;
          background: rgba(0,168,150,.1);
          border: 1px solid rgba(0,168,150,.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #00d4c2;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .ft-contact-label {
          font-size: .62rem;
          font-weight: 700;
          letter-spacing: .07em;
          text-transform: uppercase;
          color: rgba(255,255,255,.3);
          margin-bottom: 2px;
        }

        .ft-contact-val {
          font-size: .8rem;
          color: rgba(255,255,255,.6);
          font-weight: 400;
          line-height: 1.5;
        }

        /* ── Bottom bar ── */
        .ft-bottom {
          border-top: 1px solid rgba(255,255,255,.08);
          padding: 18px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .ft-copy {
          font-size: .75rem;
          color: rgba(255,255,255,.3);
          font-weight: 400;
        }

        .ft-copy span { color: #00d4c2; font-weight: 600; }

        .ft-bottom-links {
          display: flex;
          gap: 20px;
        }

        .ft-bottom-links a {
          font-size: .72rem;
          color: rgba(255,255,255,.3);
          text-decoration: none;
          transition: color .15s;
        }

        .ft-bottom-links a:hover { color: #00d4c2; }
      `}</style>

      <footer className="ft">
        <div className="ft-inner">
          <div className="ft-grid">

            {/* ── Brand ── */}
            <div>
              <div className="ft-brand-row">
                <div className="ft-brand-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="3"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
                  </svg>
                </div>
                <div>
                  <div className="ft-brand-name">CareerLink</div>
                  <div className="ft-brand-tag">Find your role</div>
                </div>
              </div>

              <p className="ft-about">
                CareerLink connects job seekers with top employers. Build your profile, upload your resume, explore thousands of listings, and apply instantly.
              </p>

              <div className="ft-socials">
                {[
                  { label: "Facebook", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg> },
                  { label: "LinkedIn", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
                  { label: "Twitter", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg> },
                  { label: "YouTube", icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg> },
                ].map(s => (
                  <a key={s.label} href="#" className="ft-social" title={s.label}>{s.icon}</a>
                ))}
              </div>
            </div>

            {/* ── Useful Links ── */}
            <div>
              <div className="ft-col-title">Company</div>
              <ul className="ft-links">
                {["About Us", "FAQs", "Privacy Policy", "Terms & Conditions", "Contact Us"].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* ── Job Types ── */}
            <div>
              <div className="ft-col-title">Job Types</div>
              <ul className="ft-links">
                {["Full Time", "Part Time", "Remote", "Internship", "Work From Home"].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* ── Contact ── */}
            <div>
              <div className="ft-col-title">Contact Info</div>
              <div className="ft-contact-rows">
                <div className="ft-contact-row">
                  <div className="ft-contact-icon">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <div className="ft-contact-label">Address</div>
                    <div className="ft-contact-val">Pune, Maharashtra,<br/>India</div>
                  </div>
                </div>

                <div className="ft-contact-row">
                  <div className="ft-contact-icon">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="ft-contact-label">Phone</div>
                    <div className="ft-contact-val">+1 234 567 7890</div>
                  </div>
                </div>

                <div className="ft-contact-row">
                  <div className="ft-contact-icon">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <div className="ft-contact-label">Email</div>
                    <div className="ft-contact-val">careerlink@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ── Bottom bar ── */}
          <div className="ft-bottom">
            <div className="ft-copy">
              © 2026 <span>CareerLink</span> — All rights reserved
            </div>
            <div className="ft-bottom-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;