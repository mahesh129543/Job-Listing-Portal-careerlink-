import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getAllChatUserApi } from "../apis/messageApi";
import MessagePage from "../pages/MessagePage";

const MessagesLayout = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchChatUsers();
  }, []);

  const fetchChatUsers = async () => {
    try {
      const res = await getAllChatUserApi();
      setUsers(res.users);
    } catch (err) {
      console.log("Error fetching users:", err);
    }
  };

  const filtered = users.filter((u) =>
    u.fullName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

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

        .ml-root * { box-sizing: border-box; margin: 0; padding: 0; }

        .ml-root {
          font-family: 'Sora', sans-serif;
          height: 100vh;
          width: 100%;
          display: flex;
          background: var(--bg);
          overflow: hidden;
        }

        /* ════════ SIDEBAR ════════ */
        .ml-sidebar {
          width: 300px;
          min-width: 300px;
          background: var(--surface);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          box-shadow: 2px 0 16px rgba(0,0,0,.04);
          z-index: 2;
        }

        @media (max-width: 768px) {
          .ml-sidebar { width: 72px; min-width: 72px; }
          .ml-sidebar-header-text,
          .ml-search-wrap,
          .ml-user-info { display: none; }
          .ml-user-item { justify-content: center; padding: 10px 0; }
          .ml-sidebar-header { justify-content: center; padding: 18px 0; }
        }

        /* Header */
        .ml-sidebar-header {
          padding: 22px 20px 16px;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .ml-sidebar-icon {
          width: 40px; height: 40px;
          border-radius: 12px;
          background: var(--navy);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ml-sidebar-header-text h2 {
          font-size: 1rem;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -.01em;
        }

        .ml-sidebar-header-text p {
          font-size: .72rem;
          color: var(--muted);
          font-weight: 400;
          margin-top: 1px;
        }

        /* Search */
        .ml-search-wrap {
          padding: 14px 16px 10px;
          flex-shrink: 0;
        }

        .ml-search {
          display: flex;
          align-items: center;
          gap: 9px;
          background: var(--bg);
          border: 1.5px solid var(--border);
          border-radius: 12px;
          padding: 9px 13px;
          transition: border-color .18s, box-shadow .18s;
        }

        .ml-search:focus-within {
          border-color: var(--teal);
          box-shadow: 0 0 0 3px var(--teal-soft);
        }

        .ml-search svg { color: var(--muted); flex-shrink: 0; }

        .ml-search input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          font-family: 'Sora', sans-serif;
          font-size: .82rem;
          color: var(--ink);
        }

        .ml-search input::placeholder { color: #aab5bb; }

        /* Section label */
        .ml-section-label {
          padding: 8px 18px 6px;
          font-size: .62rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--muted);
          flex-shrink: 0;
        }

        /* Users list */
        .ml-users {
          flex: 1;
          overflow-y: auto;
        }

        .ml-users::-webkit-scrollbar { width: 3px; }
        .ml-users::-webkit-scrollbar-track { background: transparent; }
        .ml-users::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

        /* Empty */
        .ml-empty {
          padding: 40px 20px;
          text-align: center;
          color: var(--muted);
          font-size: .82rem;
        }

        .ml-empty-icon {
          width: 52px; height: 52px;
          border-radius: 16px;
          background: var(--teal-soft);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
        }

        /* User item */
        .ml-user-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 16px;
          cursor: pointer;
          border-bottom: 1px solid #f4f6f8;
          position: relative;
          transition: background .15s;
        }

        .ml-user-item:hover { background: var(--bg); }

        .ml-user-item.active {
          background: var(--teal-soft);
          border-left: 3px solid var(--teal);
        }

        .ml-user-item.active .ml-user-name { color: var(--teal); }

        .ml-avatar-wrap { position: relative; flex-shrink: 0; }

        .ml-avatar {
          width: 44px; height: 44px;
          border-radius: 13px;
          object-fit: cover;
          display: block;
          border: 1.5px solid var(--border);
        }

        .ml-avatar-fallback {
          width: 44px; height: 44px;
          border-radius: 13px;
          background: linear-gradient(135deg, var(--navy), #1a5068);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: .95rem;
          font-weight: 700;
          color: #fff;
          flex-shrink: 0;
        }

        .ml-online {
          position: absolute;
          bottom: -1px; right: -1px;
          width: 11px; height: 11px;
          background: #22c55e;
          border-radius: 50%;
          border: 2px solid var(--surface);
        }

        .ml-user-info { flex: 1; min-width: 0; }

        .ml-user-name {
          font-size: .88rem;
          font-weight: 600;
          color: var(--ink);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          transition: color .15s;
        }

        .ml-user-sub {
          font-size: .7rem;
          color: var(--muted);
          margin-top: 2px;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .ml-user-sub::before {
          content: '';
          width: 5px; height: 5px;
          background: #22c55e;
          border-radius: 50%;
          display: inline-block;
        }

        /* ════════ CHAT AREA ════════ */
        .ml-chat {
          flex: 1;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
      `}</style>

      <div className="ml-root">

        {/* ── Sidebar ── */}
        <div className="ml-sidebar">

          <div className="ml-sidebar-header">
            <div className="ml-sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              </svg>
            </div>
            <div className="ml-sidebar-header-text">
              <h2>Messages</h2>
              <p>Your conversations</p>
            </div>
          </div>

          <div className="ml-search-wrap">
            <div className="ml-search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search people…"
              />
            </div>
          </div>

          {filtered.length > 0 && (
            <div className="ml-section-label">Recent — {filtered.length}</div>
          )}

          <div className="ml-users">
            {filtered.length === 0 ? (
              <div className="ml-empty">
                <div className="ml-empty-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00a896" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                  </svg>
                </div>
                <p>{search ? "No results found" : "No conversations yet"}</p>
              </div>
            ) : (
              filtered.map((user) => (
                <div
                  key={user._id}
                  className={`ml-user-item${selectedUser?._id === user._id ? " active" : ""}`}
                  onClick={() => {
                    setSelectedUser(user);
                    navigate(`/home/messages/chat/${user._id}`);
                  }}
                >
                  <div className="ml-avatar-wrap">
                    {user.profilePhoto ? (
                      <img src={user.profilePhoto} className="ml-avatar" alt={user.fullName} />
                    ) : (
                      <div className="ml-avatar-fallback">
                        {user.fullName?.[0]?.toUpperCase()}
                      </div>
                    )}
                    <span className="ml-online" />
                  </div>

                  <div className="ml-user-info">
                    <div className="ml-user-name">{user.fullName}</div>
                    <div className="ml-user-sub">Active now</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ── Chat area ── */}
        <div className="ml-chat">
          <MessagePage selectedUser={selectedUser} />
        </div>

      </div>
    </>
  );
};

export default MessagesLayout;