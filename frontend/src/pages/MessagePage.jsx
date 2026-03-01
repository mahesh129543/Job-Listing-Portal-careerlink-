import { useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";
import { useParams } from "react-router";

const MessagePage = ({ selectedUser }) => {
  const [allMessage, setAllMessage] = useState([]);
  const [socket_id, setSocket_id] = useState(null);
  const [message, setMessage] = useState("");
  const { user } = useSelector((state) => state.user);
  const { id } = useParams();
  const socket = useMemo(() => io("http://localhost:3000"), [id]);
  const bottomRef = useRef(null);

  if (!user?._id) {
    return (
      <div className="mp-loading">
        <div className="mp-spinner" />
      </div>
    );
  }

  const chatUser = {
    roomId: [user._id, id].sort().join("_"),
    sender_id: user._id,
    receiver_id: id,
    socket_id,
  };

  useEffect(() => {
    const handleCount = () => console.log("socket is connected");
    const handleTakeSID = (SID) => setSocket_id(SID);

    socket.on("connect", handleCount);
    socket.on("take_SID", handleTakeSID);

    return () => {
      socket.off("connect", handleCount);
      socket.off("take_SID", handleTakeSID);
    };
  });

  useEffect(() => {
    if (!socket_id) return;
    socket.emit("join-room", chatUser);
  }, [socket_id, socket]);

  const handleSendMesg = () => {
    if (!message.trim()) return;
    const newMesg = {
      sender_id: user._id,
      receiver_id: id,
      text: message,
      roomId: chatUser.roomId,
    };
    socket.emit("send-msg", newMesg);
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMesg();
    }
  };

  useEffect(() => {
    const handleReceiveMsg = (msg) => setAllMessage((prev) => [...prev, msg]);
    const handleLoadOldMessage = (message) => setAllMessage(message);

    socket.on("receive-msg", handleReceiveMsg);
    socket.on("load-old-msg", handleLoadOldMessage);

    return () => {
      socket.off("receive-msg", handleReceiveMsg);
      socket.off("load-old-msg", handleLoadOldMessage);
    };
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [allMessage]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

        :root {
          --ink: #0d1117;
          --surface: #ffffff;
          --surface-2: #f4f6f8;
          --border: #e8eaed;
          --accent: #1a6b52;
          --accent-light: #22a87a;
          --accent-dim: rgba(26,107,82,.1);
          --sender-bg: #1a6b52;
          --receiver-bg: #ffffff;
          --muted: #8a9099;
          --shadow-sm: 0 1px 3px rgba(0,0,0,.07), 0 1px 2px rgba(0,0,0,.05);
          --shadow-md: 0 4px 16px rgba(0,0,0,.08);
          --shadow-lg: 0 12px 40px rgba(0,0,0,.12);
          --radius: 20px;
        }

        .mp-root * { box-sizing: border-box; margin: 0; padding: 0; }

        .mp-root {
          font-family: 'Sora', sans-serif;
          height: 100vh;
          width: 100%;
          background: #eef1f5;
          display: flex;
          align-items: stretch;
          justify-content: stretch;
          padding: 20px;
        }

        @media (max-width: 640px) { .mp-root { padding: 0; } }

        /* ── Shell ── */
        .mp-shell {
          width: 100%;
          background: var(--surface);
          border-radius: var(--radius);
          box-shadow: var(--shadow-lg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          position: relative;
        }

        /* ── Loading ── */
        .mp-loading {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eef1f5;
        }

        .mp-spinner {
          width: 36px;
          height: 36px;
          border: 3px solid var(--border);
          border-top-color: var(--accent);
          border-radius: 50%;
          animation: spin .7s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── Empty state ── */
        .mp-empty-state {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          color: var(--muted);
          background: var(--surface-2);
        }

        .mp-empty-icon {
          width: 72px;
          height: 72px;
          background: var(--accent-dim);
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mp-empty-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #3a4048;
        }

        .mp-empty-sub {
          font-size: .85rem;
          color: var(--muted);
        }

        /* ── Header ── */
        .mp-header {
          padding: 16px 24px;
          border-bottom: 1px solid var(--border);
          background: var(--surface);
          display: flex;
          align-items: center;
          gap: 14px;
          flex-shrink: 0;
        }

        .mp-avatar-wrap {
          position: relative;
          flex-shrink: 0;
        }

        .mp-avatar {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          object-fit: cover;
          display: block;
          border: 2px solid var(--accent-dim);
        }

        .mp-avatar-fallback {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          background: linear-gradient(135deg, var(--accent), var(--accent-light));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          font-weight: 700;
          color: #fff;
          flex-shrink: 0;
        }

        .mp-online-dot {
          position: absolute;
          bottom: -2px;
          right: -2px;
          width: 12px;
          height: 12px;
          background: #22c55e;
          border-radius: 50%;
          border: 2px solid var(--surface);
        }

        .mp-header-name {
          font-size: 1rem;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: -.01em;
        }

        .mp-header-status {
          font-size: .75rem;
          color: #22c55e;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: 2px;
        }

        .mp-header-status::before {
          content: '';
          width: 6px;
          height: 6px;
          background: #22c55e;
          border-radius: 50%;
          display: inline-block;
        }

        .mp-header-actions {
          margin-left: auto;
          display: flex;
          gap: 8px;
        }

        .mp-icon-btn {
          width: 38px;
          height: 38px;
          border: 1px solid var(--border);
          border-radius: 11px;
          background: var(--surface);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background .15s, border-color .15s;
          color: var(--muted);
        }

        .mp-icon-btn:hover {
          background: var(--surface-2);
          border-color: #d0d3d8;
          color: var(--ink);
        }

        /* ── Body ── */
        .mp-body {
          flex: 1;
          overflow-y: auto;
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          background: var(--surface-2);
          scroll-behavior: smooth;
        }

        .mp-body::-webkit-scrollbar { width: 4px; }
        .mp-body::-webkit-scrollbar-track { background: transparent; }
        .mp-body::-webkit-scrollbar-thumb { background: #d0d3d8; border-radius: 4px; }

        .mp-no-msgs {
          margin: auto;
          text-align: center;
          color: var(--muted);
          font-size: .9rem;
        }

        .mp-no-msgs-icon {
          width: 56px;
          height: 56px;
          background: #fff;
          border-radius: 18px;
          box-shadow: var(--shadow-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
        }

        /* ── Message rows ── */
        .mp-msg-row {
          display: flex;
          animation: msgIn .2s ease;
        }

        .mp-msg-row.sender { justify-content: flex-end; }
        .mp-msg-row.receiver { justify-content: flex-start; }

        @keyframes msgIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Group spacing: if same sender follows, reduce gap */
        .mp-msg-row + .mp-msg-row { margin-top: 2px; }
        .mp-msg-row.sender + .mp-msg-row.receiver,
        .mp-msg-row.receiver + .mp-msg-row.sender { margin-top: 12px; }

        .mp-bubble {
          max-width: min(72%, 480px);
          padding: 10px 14px;
          border-radius: 18px;
          font-size: .875rem;
          line-height: 1.6;
          position: relative;
          word-break: break-word;
        }

        .mp-bubble.sender {
          background: var(--sender-bg);
          color: #fff;
          border-bottom-right-radius: 5px;
          box-shadow: 0 2px 12px rgba(26,107,82,.25);
        }

        .mp-bubble.receiver {
          background: var(--receiver-bg);
          color: var(--ink);
          border-bottom-left-radius: 5px;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
        }

        .mp-sender-name {
          font-size: .7rem;
          font-weight: 600;
          color: var(--muted);
          margin-bottom: 4px;
          letter-spacing: .02em;
        }

        .mp-time {
          font-family: 'JetBrains Mono', monospace;
          font-size: .65rem;
          margin-top: 5px;
          text-align: right;
        }

        .mp-time.sender { color: rgba(255,255,255,.55); }
        .mp-time.receiver { color: var(--muted); }

        /* ── Input ── */
        .mp-input-bar {
          padding: 14px 16px;
          border-top: 1px solid var(--border);
          background: var(--surface);
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .mp-attach-btn {
          width: 42px;
          height: 42px;
          border: 1px solid var(--border);
          background: var(--surface-2);
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          cursor: pointer;
          color: var(--muted);
          transition: background .15s, color .15s;
        }

        .mp-attach-btn:hover { background: var(--accent-dim); color: var(--accent); border-color: transparent; }

        .mp-input {
          flex: 1;
          padding: 11px 16px;
          border: 1px solid var(--border);
          border-radius: 14px;
          outline: none;
          font-family: 'Sora', sans-serif;
          font-size: .875rem;
          color: var(--ink);
          background: var(--surface-2);
          transition: border-color .15s, background .15s, box-shadow .15s;
          resize: none;
        }

        .mp-input::placeholder { color: var(--muted); }

        .mp-input:focus {
          border-color: var(--accent);
          background: var(--surface);
          box-shadow: 0 0 0 3px var(--accent-dim);
        }

        .mp-send-btn {
          width: 42px;
          height: 42px;
          background: var(--accent);
          border: none;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background .15s, transform .1s, box-shadow .15s;
          box-shadow: 0 3px 12px rgba(26,107,82,.35);
        }

        .mp-send-btn:hover {
          background: var(--accent-light);
          transform: scale(1.05);
          box-shadow: 0 5px 18px rgba(26,107,82,.45);
        }

        .mp-send-btn:active { transform: scale(.97); }

        .mp-send-btn svg { flex-shrink: 0; }

        /* ── Date separator ── */
        .mp-date-sep {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 10px 0;
          color: var(--muted);
          font-size: .7rem;
          font-weight: 600;
          letter-spacing: .05em;
          text-transform: uppercase;
        }

        .mp-date-sep::before,
        .mp-date-sep::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--border);
        }
      `}</style>

      <div className="mp-root">
        <div className="mp-shell">

          {!selectedUser ? (
            <div className="mp-empty-state">
              <div className="mp-empty-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a6b52" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
              </div>
              <p className="mp-empty-title">Your messages</p>
              <p className="mp-empty-sub">Select a conversation to start chatting</p>
            </div>
          ) : (
            <>
              {/* ── Header ── */}
              <div className="mp-header">
                <div className="mp-avatar-wrap">
                  {selectedUser?.profilePhoto ? (
                    <img src={selectedUser.profilePhoto} className="mp-avatar" alt={selectedUser.fullName} />
                  ) : (
                    <div className="mp-avatar-fallback">
                      {selectedUser.fullName?.[0]?.toUpperCase()}
                    </div>
                  )}
                  <span className="mp-online-dot" />
                </div>

                <div>
                  <div className="mp-header-name">{selectedUser?.fullName}</div>
                  <div className="mp-header-status">Active now</div>
                </div>

                <div className="mp-header-actions">
                  <button className="mp-icon-btn" title="Search">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    </svg>
                  </button>
                  <button className="mp-icon-btn" title="More">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* ── Messages ── */}
              <div className="mp-body">
                {allMessage.length === 0 ? (
                  <div className="mp-no-msgs">
                    <div className="mp-no-msgs-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a6b52" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                      </svg>
                    </div>
                    <p>No messages yet — say hello! 👋</p>
                  </div>
                ) : (
                  allMessage.map((msg, i) => {
                    const isSender = msg.sender_id === user._id;

                    // Date separator logic
                    const thisDate = msg.createdAt ? new Date(msg.createdAt).toDateString() : null;
                    const prevDate = i > 0 && allMessage[i - 1].createdAt
                      ? new Date(allMessage[i - 1].createdAt).toDateString()
                      : null;
                    const showDateSep = thisDate && thisDate !== prevDate;

                    return (
                      <div key={msg._id || i}>
                        {showDateSep && (
                          <div className="mp-date-sep">
                            {new Date(msg.createdAt).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}
                          </div>
                        )}
                        <div className={`mp-msg-row ${isSender ? "sender" : "receiver"}`}>
                          <div className={`mp-bubble ${isSender ? "sender" : "receiver"}`}>
                            {!isSender && (
                              <div className="mp-sender-name">{selectedUser.fullName}</div>
                            )}
                            <span>{msg.content}</span>
                            {msg.createdAt && (
                              <div className={`mp-time ${isSender ? "sender" : "receiver"}`}>
                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={bottomRef} />
              </div>

              {/* ── Input ── */}
              <div className="mp-input-bar">
                <button className="mp-attach-btn" title="Attach">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66L9.41 17.41a2 2 0 01-2.83-2.83l8.49-8.48"/>
                  </svg>
                </button>

                <input
                  className="mp-input"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  type="text"
                  placeholder="Type a message…"
                />

                <button className="mp-send-btn" onClick={handleSendMesg} title="Send">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default MessagePage;