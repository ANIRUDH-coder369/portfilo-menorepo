"use client"

import { usePhoneGetQuery } from '../../redux/api/auth.apis'

const DownSide = () => {
    const { data } = usePhoneGetQuery()
    const item = data?.result?.[0]

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');

                .ds-card {
                    width: 100%;
                    height: 150px;
                    background: linear-gradient(135deg, #0d0d1a 0%, #0a0a14 50%, #0d0d1a 100%);
                    border-top: 1px solid rgba(124,140,248,0.2);
                    border-bottom: 1px solid rgba(124,140,248,0.1);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 48px;
                    box-sizing: border-box;
                    position: relative;
                    overflow: hidden;
                    font-family: 'DM Sans', sans-serif;
                }

                /* Animated rainbow top stripe */
                .ds-card::before {
                    content: '';
                    position: absolute;
                    top: 0; left: 0; right: 0;
                    height: 2.5px;
                    background: linear-gradient(90deg, #6366f1, #a855f7, #ec4899, #f59e0b, #10b981, #6366f1);
                    background-size: 300% 100%;
                    animation: ds-stripe 5s linear infinite;
                }

                @keyframes ds-stripe {
                    0%   { background-position: 0% 50%; }
                    100% { background-position: 300% 50%; }
                }

                /* Subtle center radial glow */
                .ds-card-glow {
                    position: absolute;
                    top: 50%; left: 50%;
                    transform: translate(-50%, -50%);
                    width: 400px; height: 150px;
                    background: radial-gradient(ellipse, rgba(124,140,248,0.08) 0%, transparent 70%);
                    pointer-events: none;
                }

                /* Grid overlay */
                .ds-card::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-image:
                        linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
                    background-size: 40px 40px;
                    pointer-events: none;
                }

                /* ── LEFT ── */
                .ds-left {
                    flex: 0 0 auto;
                    display: flex;
                    align-items: baseline;
                    gap: 10px;
                }

                .ds-name {
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: 38px;
                    letter-spacing: 3px;
                    line-height: 1;
                    background: linear-gradient(135deg, #ffffff 0%, #c4c9ff 50%, #a5b4fc 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    filter: drop-shadow(0 0 18px rgba(124,140,248,0.5));
                }

                .ds-role {
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 3px;
                    text-transform: uppercase;
                    align-self: center;
                    padding: 3px 9px;
                    border-radius: 5px;
                    background: linear-gradient(135deg, rgba(99,102,241,0.25), rgba(168,85,247,0.25));
                    border: 1px solid rgba(139,92,246,0.45);
                    color: #c4b5fd;
                }

                /* ── DIVIDER ── */
                .ds-divider {
                    width: 1px;
                    height: 50px;
                    background: linear-gradient(to bottom, transparent, rgba(124,140,248,0.25), transparent);
                    flex-shrink: 0;
                }

                /* ── MIDDLE ── */
                .ds-middle {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 36px;
                }

                .ds-info-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .ds-icon-wrap {
                    width: 30px;
                    height: 30px;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 13px;
                    flex-shrink: 0;
                }

                .ds-icon-email {
                    background: rgba(99,102,241,0.15);
                    border: 1px solid rgba(99,102,241,0.35);
                }

                .ds-icon-phone {
                    background: rgba(16,185,129,0.12);
                    border: 1px solid rgba(16,185,129,0.3);
                }

                .ds-icon-location {
                    background: rgba(245,158,11,0.12);
                    border: 1px solid rgba(245,158,11,0.3);
                }

                .ds-info-text {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }

                .ds-info-label {
                    font-size: 9px;
                    font-weight: 600;
                    letter-spacing: 2px;
                    text-transform: uppercase;
                }

                .ds-label-email    { color: #818cf8; }
                .ds-label-phone    { color: #34d399; }
                .ds-label-location { color: #fbbf24; }

                .ds-info-value {
                    font-size: 12.5px;
                    font-weight: 400;
                    color: rgba(255,255,255,0.78);
                    letter-spacing: 0.2px;
                    white-space: nowrap;
                }

                /* ── RIGHT ── */
                .ds-right {
                    flex: 0 0 auto;
                    display: flex;
                    gap: 10px;
                    align-items: center;
                }

                .ds-link {
                    display: flex;
                    align-items: center;
                    gap: 7px;
                    padding: 0 18px;
                    height: 36px;
                    border-radius: 10px;
                    font-size: 12px;
                    font-weight: 600;
                    letter-spacing: 0.4px;
                    text-decoration: none;
                    transition: all 0.22s ease;
                    white-space: nowrap;
                }

                .ds-link:hover {
                    transform: translateY(-2px);
                }

                .ds-link-github {
                    background: linear-gradient(135deg, rgba(99,102,241,0.18), rgba(139,92,246,0.18));
                    border: 1px solid rgba(139,92,246,0.4);
                    color: #a5b4fc;
                }

                .ds-link-github:hover {
                    background: linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3));
                    box-shadow: 0 4px 20px rgba(99,102,241,0.3);
                }

                .ds-link-twitter {
                    background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(52,211,153,0.15));
                    border: 1px solid rgba(52,211,153,0.35);
                    color: #6ee7b7;
                }

                .ds-link-twitter:hover {
                    background: linear-gradient(135deg, rgba(16,185,129,0.28), rgba(52,211,153,0.28));
                    box-shadow: 0 4px 20px rgba(16,185,129,0.3);
                }

                .ds-link-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    flex-shrink: 0;
                }

                .ds-link-github  .ds-link-dot { background: #818cf8; box-shadow: 0 0 8px #818cf8; }
                .ds-link-twitter .ds-link-dot { background: #34d399; box-shadow: 0 0 8px #34d399; }
            `}</style>

            <div className="ds-card">

                {/* Radial glow layer */}
                <div className="ds-card-glow" />

                {/* LEFT — Name + Role */}
                <div className="ds-left">
                    <span className="ds-name">ANIRUDH</span>
                    <span className="ds-role">Full‑Stack</span>
                </div>

                <div className="ds-divider" />

                {/* MIDDLE — Contact Info from API */}
                <div className="ds-middle">

                    {item?.email && (
                        <div className="ds-info-item">
                            <div className="ds-icon-wrap ds-icon-email">✉</div>
                            <div className="ds-info-text">
                                <span className="ds-info-label ds-label-email">Email</span>
                                <span className="ds-info-value">{item.email}</span>
                            </div>
                        </div>
                    )}

                    {item?.phone && (
                        <div className="ds-info-item">
                            <div className="ds-icon-wrap ds-icon-phone">📞</div>
                            <div className="ds-info-text">
                                <span className="ds-info-label ds-label-phone">Phone</span>
                                <span className="ds-info-value">{item.phone}</span>
                            </div>
                        </div>
                    )}

                    {item?.location && (
                        <div className="ds-info-item">
                            <div className="ds-icon-wrap ds-icon-location">📍</div>
                            <div className="ds-info-text">
                                <span className="ds-info-label ds-label-location">Location</span>
                                <span className="ds-info-value">{item.location}</span>
                            </div>
                        </div>
                    )}

                </div>

                <div className="ds-divider" />

                {/* RIGHT — Links from API */}
                <div className="ds-right">
                    {item?.link01 && (
                        <a href={item.link01} target="_blank" rel="noopener noreferrer" className="ds-link ds-link-github">
                            <span className="ds-link-dot" />
                            GitHub ↗
                        </a>
                    )}
                    {item?.link02 && (
                        <a href={item.link02} target="_blank" rel="noopener noreferrer" className="ds-link ds-link-twitter">
                            <span className="ds-link-dot" />
                            Twitter ↗
                        </a>
                    )}
                </div>

            </div>
        </>
    )
}

export default DownSide
