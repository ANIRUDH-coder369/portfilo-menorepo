"use client"

import { useGetInputQuery } from "../../../redux/api/input.apis"
// import { useGetInputQuery } from "../../../redux/api/headline.apis"
import DownSide from "../../_compontes/DownSide"
import Navbar from "../../_compontes/Navbar"



const Experience = () => {

    const { data } = useGetInputQuery()

    const cardColors = [
        { border: '#2a5cff', glow: 'rgba(42,92,255,0.2)', leftBg: '#080e22', accent: '#4f7cff', light: 'rgba(42,92,255,0.08)' },
        { border: '#7c3aed', glow: 'rgba(124,58,237,0.2)', leftBg: '#10082a', accent: '#9d6ff7', light: 'rgba(124,58,237,0.08)' },
        { border: '#06b6d4', glow: 'rgba(6,182,212,0.2)', leftBg: '#04161c', accent: '#22d3ee', light: 'rgba(6,182,212,0.08)' },
    ]

    return (
        <div className="page-wrapper">
            <Navbar />

            <main className="main-content">
                {(
                    <section className="section experience-section">
                        <div className="section-header">
                            <span className="section-tag">Career</span>
                            <h2 className="section-title">Experience</h2>
                        </div>

                        {data && data.result?.map((item, index) => (
                            <div className="exp-row" key={item.id} style={{ animationDelay: `${index * 0.15}s` }}>
                                <div className="row-number">0{index + 1}</div>

                                <div className="three-cards">

                                    {/* Card 1 — input01 left small */}
                                    <div
                                        className="split-card"

                                    >
                                        <div className="card-left">
                                            <span>Role</span>
                                            <p className="card-left-text">{item.input01}</p>
                                        </div>
                                        <div className="card-right">
                                            <p className="card-right-text">{item.text01}</p>
                                        </div>
                                    </div>

                                    {/* Card 2 — input02 left small */}
                                    <div
                                        className="split-card"

                                    >
                                        <div className="card-left">
                                            <span className="card-tag">Company</span>
                                            <p className="card-left-text">{item.input02}</p>
                                        </div>
                                        <div className="card-right">
                                            <p className="card-right-text">{item.text02}</p>
                                        </div>
                                    </div>

                                    {/* Card 3 — input03 left small */}
                                    <div
                                        className="split-card"

                                    >
                                        <div className="card-left">
                                            <span className="card-tag" >Duration</span>
                                            <p className="card-left-text">{item.input03}</p>
                                        </div>
                                        <div className="card-right">
                                            <p className="card-right-text">{item.text03}</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </section>
                )}

                {/* Education Section */}
                <section className="section education-section">
                    <div className="section-header">
                        <span className="section-tag">Academic</span>
                        <h2 className="section-title">Education</h2>
                    </div>
                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-dot" />
                            <div className="timeline-connector" />
                            <div className="timeline-card">
                                <div className="degree-badge">MCA</div>
                                <div className="timeline-content">
                                    <h3 className="degree-title">Master of Computer Applications</h3>
                                    <p className="university">Dr. Babasaheb Ambedkar Marathwada University</p>
                                    <p className="university-location">Chhatrapati Sambhajinagar</p>
                                    <span className="duration-badge">2021 – 2024</span>
                                </div>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot" />
                            <div className="timeline-card">
                                <div className="degree-badge">BSc</div>
                                <div className="timeline-content">
                                    <h3 className="degree-title">Bachelor of Science</h3>
                                    <p className="university">Dr. Babasaheb Ambedkar Marathwada University</p>
                                    <p className="university-location">Chhatrapati Sambhajinagar</p>
                                    <span className="duration-badge">2018 – 2021</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <DownSide />

            <style jsx>{`
                .page-wrapper {
                    background-color: #080b12;
                    min-height: 100vh;
                    color: #eef0f8;
                    font-family: 'Segoe UI', sans-serif;
                }

                .main-content {
                    max-width: 1100px;
                    margin: 0 auto;
                    padding: 60px 32px 80px;
                    display: flex;
                    flex-direction: column;
                    gap: 72px;
                }

                .section-header {
                    margin-bottom: 36px;
                }

                .section-tag {
                    display: inline-block;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.14em;
                    text-transform: uppercase;
                    color: #7fa3ff;
                    background: rgba(79,124,255,0.1);
                    padding: 4px 14px;
                    border-radius: 20px;
                    margin-bottom: 10px;
                    border: 1px solid rgba(79,124,255,0.2);
                }

                .section-title {
                    font-size: 36px;
                    font-weight: 800;
                    color: #eef0f8;
                    margin: 0;
                    letter-spacing: -0.03em;
                }

                /* Row per result */
                .exp-row {
                    display: flex;
                    align-items: flex-start;
                    gap: 18px;
                    animation: fadeUp 0.5s ease both;
                    margin-bottom: 28px;
                }

                .row-number {
                    font-size: 11px;
                    font-weight: 700;
                    letter-spacing: 0.12em;
                    color: #2a3352;
                    margin-top: 18px;
                    min-width: 24px;
                    user-select: none;
                }

                /* Three cards stacked vertically */
                .three-cards {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                /* Split card */
                .split-card {
                    display: flex;
                    border: 1.5px solid var(--cb);
                    border-radius: 14px;
                    overflow: hidden;
                    background: #0f1320;
                    transition: all 0.28s ease;
                }

                .split-card:hover {
                    box-shadow: 0 0 28px var(--cg), 0 4px 20px rgba(0,0,0,0.35);
                    transform: translateY(-2px);
                }

                /* Left small panel */
                .card-left {
                    width: 200px;
                    min-width: 200px;
                    background: var(--cl);
                    border-right: 1.5px solid var(--cb);
                    padding: 18px 20px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 8px;
                    position: relative;
                    overflow: hidden;
                }

                .card-left::after {
                    content: '';
                    position: absolute;
                    bottom: -20px;
                    right: -20px;
                    width: 70px;
                    height: 70px;
                    border-radius: 50%;
                    background: var(--cb);
                    opacity: 0.08;
                    filter: blur(16px);
                }

                .card-tag {
                    display: inline-block;
                    font-size: 10px;
                    font-weight: 700;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    padding: 3px 10px;
                    border-radius: 20px;
                    border: 1px solid;
                    width: fit-content;
                }

                .card-left-text {
                    font-size: 14px;
                    font-weight: 700;
                    color: #c8d0e8;
                    margin: 0;
                    line-height: 1.4;
                }

                /* Right large panel */
                .card-right {
                    flex: 1;
                    background: var(--clight);
                    padding: 18px 24px;
                    display: flex;
                    align-items: center;
                }

                .card-right-text {
                    font-size: 14px;
                    line-height: 1.75;
                    color: #a0aac4;
                    margin: 0;
                }

                /* Timeline */
                .timeline {
                    display: flex;
                    flex-direction: column;
                    padding-left: 8px;
                }

                .timeline-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 24px;
                    position: relative;
                    padding-bottom: 28px;
                }

                .timeline-item:last-child { padding-bottom: 0; }

                .timeline-dot {
                    width: 14px;
                    height: 14px;
                    border-radius: 50%;
                    background: #4f7cff;
                    box-shadow: 0 0 12px rgba(79,124,255,0.3);
                    flex-shrink: 0;
                    margin-top: 22px;
                    position: relative;
                    z-index: 1;
                }

                .timeline-connector {
                    position: absolute;
                    left: 6px;
                    top: 36px;
                    width: 2px;
                    height: calc(100% - 14px);
                    background: linear-gradient(180deg, #4f7cff, transparent);
                    opacity: 0.25;
                }

                .timeline-card {
                    flex: 1;
                    background: #0f1320;
                    border: 1.5px solid #1e2a4a;
                    border-radius: 14px;
                    padding: 24px 28px;
                    display: flex;
                    gap: 20px;
                    align-items: flex-start;
                    transition: all 0.25s ease;
                }

                .timeline-card:hover {
                    border-color: #4f7cff;
                    box-shadow: 0 0 20px rgba(79,124,255,0.2);
                    transform: translateX(4px);
                }

                .degree-badge {
                    background: rgba(79,124,255,0.12);
                    color: #4f7cff;
                    font-size: 12px;
                    font-weight: 700;
                    padding: 6px 14px;
                    border-radius: 8px;
                    border: 1px solid rgba(79,124,255,0.25);
                    white-space: nowrap;
                    height: fit-content;
                    margin-top: 2px;
                }

                .timeline-content {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }

                .degree-title {
                    font-size: 18px;
                    font-weight: 700;
                    color: #eef0f8;
                    margin: 0;
                }

                .university {
                    font-size: 14px;
                    color: #8b93b0;
                    margin: 0;
                }

                .university-location {
                    font-size: 13px;
                    color: #4a5168;
                    margin: 0;
                }

                .duration-badge {
                    display: inline-block;
                    margin-top: 8px;
                    font-size: 12px;
                    font-weight: 600;
                    color: #34d399;
                    background: rgba(52,211,153,0.08);
                    border: 1px solid rgba(52,211,153,0.2);
                    padding: 3px 12px;
                    border-radius: 20px;
                    width: fit-content;
                }

                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(16px); }
                    to   { opacity: 1; transform: translateY(0); }
                }

                @media (max-width: 680px) {
                    .main-content { padding: 40px 16px 60px; gap: 52px; }
                    .section-title { font-size: 28px; }
                    .split-card { flex-direction: column; }
                    .card-left { width: 100%; min-width: unset; border-right: none; border-bottom: 1.5px solid var(--cb); }
                    .timeline-card { flex-direction: column; gap: 12px; }
                    .row-number { display: none; }
                }
            `}</style>
        </div >
    )
}

export default Experience