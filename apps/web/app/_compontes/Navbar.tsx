"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const Navbar = () => {
  const pathname = usePathname()

  const navLinks = [
    { href: "/user", label: "Home" },
    { href: "/user/About", label: "About" },
    { href: "/user/skills", label: "Skills" },
    { href: "/user/project", label: "Projects" },
    { href: "/user/Experience", label: "Experience" },
    { href: "/user/Contact", label: "Contact" },
  ]

  return (
    <>
      <nav className="navbar">
        {/* Ambient glow layer */}
        <div className="navbar-glow" />

        {/* Logo */}
        <div className="logo">
          <span className="logo-main">Anirudh</span>
          <span className="logo-dot">.</span>
        </div>

        {/* Center pill nav */}
        <div className="center-links">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`btn ${label.toLowerCase()} ${pathname === href ? "active" : ""}`}
            >
              <span className="btn-label">{label}</span>
              {pathname === href && <span className="active-dot" />}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="nav-right">
          <Link href="/User/Contact" className="hire-btn">
            <span className="hire-text">Hire Me</span>
            <span className="hire-icon">✦</span>
          </Link>
        </div>
      </nav>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:wght@700&display=swap');

        /* ─────────────────────────────────────────
           ROOT SHELL
        ───────────────────────────────────────── */
        .navbar {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 0 48px;
          height: 68px;
          font-family: 'DM Sans', sans-serif;

          /* Frosted glass */
          background: rgba(255, 255, 255, 0.82);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);

          border-bottom: 1px solid rgba(99, 102, 241, 0.12);
          box-shadow:
            0 1px 0 rgba(255,255,255,0.9) inset,
            0 4px 32px rgba(99,102,241,0.08);

          position: sticky;
          top: 0;
          z-index: 100;
          overflow: hidden;
        }

        /* Animated rainbow top stripe */
        .navbar::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2.5px;
          background: linear-gradient(90deg, #6366f1, #a855f7, #ec4899, #f59e0b, #10b981, #6366f1);
          background-size: 300% 100%;
          animation: navbar-stripe 5s linear infinite;
        }

        @keyframes navbar-stripe {
          0%   { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }

        /* Subtle ambient gradient behind the bar */
        .navbar-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            105deg,
            rgba(99,102,241,0.05) 0%,
            transparent 40%,
            rgba(168,85,247,0.05) 100%
          );
          pointer-events: none;
        }

        /* ─────────────────────────────────────────
           LOGO
        ───────────────────────────────────────── */
        .logo {
          display: flex;
          align-items: baseline;
          gap: 1px;
        }

        .logo-main {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.5px;
          background: linear-gradient(135deg, #1e1b4b, #4f46e5);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          transition: filter 0.2s;
        }

        .logo:hover .logo-main {
          filter: brightness(1.2);
        }

        .logo-dot {
          font-family: 'Playfair Display', serif;
          font-size: 30px;
          font-weight: 700;
          line-height: 1;
          background: linear-gradient(135deg, #f59e0b, #ef4444);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .logo:hover .logo-dot {
          transform: translateY(-3px) scale(1.15);
        }

        /* ─────────────────────────────────────────
           CENTER NAV PILL
        ───────────────────────────────────────── */
        .center-links {
          display: flex;
          align-items: center;
          gap: 2px;
          background: rgba(238, 240, 255, 0.85);
          padding: 5px;
          border-radius: 16px;
          border: 1px solid rgba(99,102,241,0.15);
          box-shadow:
            0 1px 2px rgba(99,102,241,0.06) inset,
            0 1px 0 rgba(255,255,255,0.8);
        }

        /* ─────────────────────────────────────────
           NAV BUTTONS — base
        ───────────────────────────────────────── */
        .btn {
          position: relative;
          text-decoration: none;
          padding: 7px 15px;
          border-radius: 11px;
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
          letter-spacing: 0.15px;
          white-space: nowrap;
          transition:
            color 0.18s ease,
            background 0.18s ease,
            box-shadow 0.18s ease,
            transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1);
          display: flex;
          align-items: center;
          gap: 5px;
        }

        /* ── Hover: each link gets its own tinted bg ── */
        .btn.home:not(.active):hover       { color: #4f46e5; background: #eef2ff; }
        .btn.about:not(.active):hover      { color: #0284c7; background: #e0f2fe; }
        .btn.skills:not(.active):hover     { color: #059669; background: #d1fae5; }
        .btn.projects:not(.active):hover   { color: #9333ea; background: #f3e8ff; }
        .btn.experience:not(.active):hover { color: #d97706; background: #fef3c7; }
        .btn.contact:not(.active):hover    { color: #dc2626; background: #fee2e2; }

        /* ── Active: each link has its own gradient ── */
        .btn.home.active {
          background: linear-gradient(135deg, #6366f1, #818cf8);
          color: #ffffff;
          box-shadow: 0 2px 12px rgba(99,102,241,0.4);
        }
        .btn.about.active {
          background: linear-gradient(135deg, #0ea5e9, #38bdf8);
          color: #ffffff;
          box-shadow: 0 2px 12px rgba(14,165,233,0.4);
        }
        .btn.skills.active {
          background: linear-gradient(135deg, #10b981, #34d399);
          color: #ffffff;
          box-shadow: 0 2px 12px rgba(16,185,129,0.4);
        }
        .btn.projects.active {
          background: linear-gradient(135deg, #a855f7, #c084fc);
          color: #ffffff;
          box-shadow: 0 2px 12px rgba(168,85,247,0.4);
        }
        .btn.experience.active {
          background: linear-gradient(135deg, #f59e0b, #fbbf24);
          color: #ffffff;
          box-shadow: 0 2px 12px rgba(245,158,11,0.4);
        }
        .btn.contact.active {
          background: linear-gradient(135deg, #ef4444, #f87171);
          color: #ffffff;
          box-shadow: 0 2px 12px rgba(239,68,68,0.4);
        }

        /* Active hover lift */
        .btn.active:hover {
          transform: translateY(-1px);
          filter: brightness(1.08);
        }

        /* Active indicator dot */
        .active-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: rgba(255,255,255,0.7);
          flex-shrink: 0;
        }

        /* ─────────────────────────────────────────
           HIRE ME CTA — animated gradient
        ───────────────────────────────────────── */
        .nav-right {
          display: flex;
          justify-content: flex-end;
        }

        .hire-btn {
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 20px;
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.2px;
          color: #ffffff;

          background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
          background-size: 200% 200%;
          animation: hire-shift 4s ease infinite;

          box-shadow: 0 2px 16px rgba(99,102,241,0.4);

          transition:
            transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
            box-shadow 0.2s ease;
        }

        @keyframes hire-shift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .hire-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 28px rgba(168,85,247,0.5);
        }

        .hire-btn:active {
          transform: translateY(0px);
          box-shadow: 0 2px 8px rgba(99,102,241,0.3);
        }

        .hire-icon {
          font-size: 10px;
          opacity: 0.9;
          display: inline-block;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .hire-btn:hover .hire-icon {
          transform: rotate(90deg) scale(1.2);
        }

        /* ─────────────────────────────────────────
           RESPONSIVE
        ───────────────────────────────────────── */
        @media (max-width: 960px) {
          .navbar {
            grid-template-columns: 1fr auto;
            padding: 12px 24px;
            height: auto;
            gap: 10px;
          }
          .nav-right { display: none; }
        }

        @media (max-width: 660px) {
          .navbar {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 10px;
            padding: 14px 16px;
          }
          .logo { justify-content: center; }
          .center-links {
            flex-wrap: wrap;
            justify-content: center;
          }
          .btn { font-size: 12px; padding: 6px 12px; }
        }
      `}</style>
    </>
  )
}

export default Navbar
