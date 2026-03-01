import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  Home,
  LayoutDashboard,
  Send,
  Settings,
  User,
  LogOut,
} from "lucide-react";

import { NavLink as RouterNavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { userLogoutApi } from "../features/Actions/userActions";

const navLink = [
  { label: "Home", icon: Home, to: "/home" },
  { label: "Dashboard", icon: LayoutDashboard, to: "/home/dashboard" },
  { label: "Profile", icon: User, to: "/home/profile" },
  { label: "Jobs", icon: BriefcaseBusiness, to: "/home/job" },
  { label: "Create Jobs", icon: BriefcaseBusiness, to: "/home/create-job" },
  { label: "Job Posts", icon: BriefcaseBusiness, to: "/home/job-post" },
  { label: "Applicants", icon: FileText, to: "/home/applicants" },
  { label: "Messages", icon: Send, to: "/home/messages" },
  { label: "Services", icon: ArrowUpRight, to: "/home/Services" },
  { label: "Settings", icon: Settings, to: "/home/settings" },
];

// Group nav items
const primaryLinks = ["Home", "Dashboard", "Profile", "Jobs"];
const employerLinks = ["Create Jobs", "Job Posts", "Applicants"];
const generalLinks = ["Messages", "Services", "Settings"];

const NavLink = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const role = user?.role;

  const logoutUser = async () => {
    try {
      dispatch(userLogoutApi());
      navigate("/");
    } catch (error) {
      console.log("error in logout", error);
    }
  };

  const initials = user?.fullName
    ? user.fullName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  const renderLink = ({ label, icon: Icon, to }) => {
    if (
      role === "Job Seeker" &&
      (label === "Create Jobs" || label === "Applicants" || label === "Job Posts")
    ) return null;

    return (
      <RouterNavLink
        key={label}
        to={to}
        className={({ isActive }) =>
          `nl-item${isActive ? " nl-item--active" : ""}`
        }
      >
        <span className="nl-icon">
          <Icon size={16} strokeWidth={2} />
        </span>
        <span className="nl-label">{label}</span>
      </RouterNavLink>
    );
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500;600;700;800&display=swap');

        :root {
          --navy: #0b2d3a;
          --navy-2: #0f3a49;
          --teal: #00a896;
          --teal-soft: rgba(0,168,150,.1);
          --teal-mid: rgba(0,168,150,.18);
          --ink: #0f2028;
          --muted: #6b8290;
          --border: #e2e8ec;
          --surface: #ffffff;
          --bg: #f2f5f7;
          --danger: #e5534b;
        }

        .nl-root * { box-sizing: border-box; margin: 0; padding: 0; }

        .nl-root {
          font-family: 'Epilogue', sans-serif;
          height: 100vh;
          width: 240px;
          min-width: 240px;
          background: var(--surface);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          box-shadow: 2px 0 16px rgba(0,0,0,.04);
          overflow: hidden;
          padding-top: 100px;
        }

        /* ── Brand ── */
        .nl-brand {
          padding: 20px 18px 16px;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .nl-brand-dot {
          width: 30px; height: 30px;
          border-radius: 9px;
          background: var(--navy);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .nl-brand-name {
          font-size: .95rem;
          font-weight: 800;
          color: var(--ink);
          letter-spacing: -.015em;
        }

        .nl-brand-tag {
          font-size: .62rem;
          color: var(--teal);
          font-weight: 600;
          letter-spacing: .04em;
          text-transform: uppercase;
        }

        /* ── User card ── */
        .nl-user {
          margin: 14px 14px 0;
          background: var(--navy);
          border-radius: 14px;
          padding: 13px 14px;
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .nl-user-avatar {
          width: 36px; height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--teal), #00d4c2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: .82rem;
          font-weight: 800;
          color: #fff;
          flex-shrink: 0;
          overflow: hidden;
        }

        .nl-user-avatar img {
          width: 100%; height: 100%;
          object-fit: cover;
        }

        .nl-user-name {
          font-size: .82rem;
          font-weight: 700;
          color: #fff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.2;
        }

        .nl-user-role {
          font-size: .65rem;
          color: rgba(255,255,255,.5);
          font-weight: 400;
          margin-top: 1px;
        }

        /* ── Nav body ── */
        .nl-nav {
          flex: 1;
          overflow-y: auto;
          padding: 14px 10px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .nl-nav::-webkit-scrollbar { width: 0; }

        /* Section labels */
        .nl-section {
          font-size: .6rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--muted);
          padding: 10px 10px 4px;
        }

        /* Nav item */
        .nl-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 10px;
          border-radius: 11px;
          text-decoration: none;
          transition: background .15s, color .15s;
          position: relative;
        }

        .nl-item:hover:not(.nl-item--active) {
          background: var(--bg);
        }

        .nl-item--active {
          background: var(--teal-soft);
        }

        .nl-icon {
          width: 30px; height: 30px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--muted);
          background: transparent;
          transition: background .15s, color .15s;
        }

        .nl-item:hover .nl-icon {
          background: var(--border);
          color: var(--ink);
        }

        .nl-item--active .nl-icon {
          background: var(--teal-mid);
          color: var(--teal);
        }

        .nl-label {
          font-size: .84rem;
          font-weight: 600;
          color: var(--muted);
          transition: color .15s;
          white-space: nowrap;
        }

        .nl-item:hover .nl-label { color: var(--ink); }
        .nl-item--active .nl-label { color: var(--teal); font-weight: 700; }

        /* Active pip */
        .nl-item--active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 3px; height: 18px;
          background: var(--teal);
          border-radius: 0 3px 3px 0;
        }

        /* ── Footer ── */
        .nl-footer {
          padding: 12px 10px;
          border-top: 1px solid var(--border);
          flex-shrink: 0;
        }

        .nl-logout {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 10px;
          border-radius: 11px;
          width: 100%;
          background: none;
          border: none;
          cursor: pointer;
          transition: background .15s;
          font-family: 'Epilogue', sans-serif;
        }

        .nl-logout:hover { background: rgba(229,83,75,.06); }

        .nl-logout-icon {
          width: 30px; height: 30px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--danger);
          background: rgba(229,83,75,.08);
          flex-shrink: 0;
          transition: background .15s;
        }

        .nl-logout:hover .nl-logout-icon { background: rgba(229,83,75,.14); }

        .nl-logout-label {
          font-size: .84rem;
          font-weight: 600;
          color: var(--danger);
        }
      `}</style>

      <div className="nl-root">

        {/* ── Brand ── */}
        <div className="nl-brand">
          <div className="nl-brand-dot">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="3"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
            </svg>
          </div>
          <div>
            <div className="nl-brand-name">JobPortal</div>
            <div className="nl-brand-tag">Find your role</div>
          </div>
        </div>

        {/* ── User card ── */}
        <div className="nl-user">
          <div className="nl-user-avatar">
            {user?.profilePhoto
              ? <img src={user.profilePhoto} alt={user.fullName} />
              : initials
            }
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="nl-user-name">{user?.fullName || "User"}</div>
            <div className="nl-user-role">{role || "Member"}</div>
          </div>
        </div>

        {/* ── Nav ── */}
        <nav className="nl-nav">

          {/* Main */}
          <div className="nl-section">Main</div>
          {navLink.filter(n => primaryLinks.includes(n.label)).map(renderLink)}

          {/* Employer — only shown to non Job Seekers */}
          {role !== "Job Seeker" && (
            <>
              <div className="nl-section">Employer</div>
              {navLink.filter(n => employerLinks.includes(n.label)).map(renderLink)}
            </>
          )}

          {/* General */}
          <div className="nl-section">General</div>
          {navLink.filter(n => generalLinks.includes(n.label)).map(renderLink)}

        </nav>

        {/* ── Logout ── */}
        <div className="nl-footer">
          <button className="nl-logout" onClick={logoutUser}>
            <span className="nl-logout-icon">
              <LogOut size={15} strokeWidth={2.2} />
            </span>
            <span className="nl-logout-label">Sign out</span>
          </button>
        </div>

      </div>
    </>
  );
};

export default NavLink;