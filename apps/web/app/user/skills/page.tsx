"use client"

import { useGetInputQuery } from "../../../redux/api/headline.apis"
import { useGetSkillQuery } from "../../../redux/api/skill.apis"
import DownSide from "../../_compontes/DownSide"
import Navbar from "../../_compontes/Navbar"


const Skills = () => {
    const { data } = useGetInputQuery()
    const { data: getData } = useGetSkillQuery()

    return (
        <>
            <Navbar />

            <main style={{ fontFamily: "'Segoe UI', sans-serif", padding: "24px 0", background: "#f5f6fa", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

                {/* ── Centered Name Section ── */}
                <section style={{ textAlign: "center", marginBottom: "32px" }}>
                    {data?.result?.map(item => (
                        <h1
                            key={item.id}
                            style={{
                                fontSize: "2.2rem",
                                fontWeight: "700",
                                color: "#1a1a2e",
                                margin: "0 0 8px 0",
                                letterSpacing: "0.5px",
                            }}
                        >
                            {item.name}
                        </h1>
                    ))}
                </section>

                {/* ── Skill Buttons Section ── */}
                <section
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        gap: "12px",
                        padding: "0 24px",
                        marginBottom: "40px",
                    }}
                >
                    {getData?.result?.map(item => (
                        <button
                            key={item.id}
                            style={{
                                padding: "8px 20px",
                                borderRadius: "999px",
                                border: "2px solid #4f46e5",
                                background: "transparent",
                                color: "#4f46e5",
                                fontSize: "0.95rem",
                                fontWeight: "600",
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                                letterSpacing: "0.3px",
                            }}
                            onMouseEnter={e => {
                                const btn = e.currentTarget
                                btn.style.background = "#4f46e5"
                                btn.style.color = "#fff"
                            }}
                            onMouseLeave={e => {
                                const btn = e.currentTarget
                                btn.style.background = "transparent"
                                btn.style.color = "#4f46e5"
                            }}
                        >
                            {item.skill}
                        </button>
                    ))}
                </section>

                {/* ── Full-Width Cards Section ── */}
                <section
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                        padding: "0 24px",
                        marginTop: "auto",
                    }}
                >
                    {data?.result?.map(item => (
                        <div
                            key={item.id}
                            style={{
                                width: "100%",
                                background: "#ffffff",
                                borderRadius: "12px",
                                boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                                padding: "20px 24px",
                                boxSizing: "border-box",
                            }}
                        >
                            {/* Centered Headline */}
                            <h2
                                style={{
                                    textAlign: "center",
                                    fontSize: "1.2rem",
                                    fontWeight: "700",
                                    color: "#1a1a2e",
                                    marginBottom: "16px",
                                    paddingBottom: "12px",
                                    borderBottom: "1px solid #e5e7eb",
                                }}
                            >
                                {item.head}
                            </h2>

                            {/* Three-column row: input01 left | input02 center | input03 right */}
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr 1fr",
                                    gap: "12px",
                                    alignItems: "start",
                                }}
                            >
                                {/* input01 — Left aligned */}
                                <div style={{ textAlign: "left" }}>
                                    <span
                                        style={{
                                            display: "inline-block",
                                            fontSize: "0.75rem",
                                            fontWeight: "600",
                                            color: "#6b7280",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.8px",
                                            marginBottom: "4px",
                                        }}
                                    >
                                        Info 01
                                    </span>
                                    <p style={{ margin: 0, color: "#374151", fontSize: "0.95rem" }}>
                                        {item.input01}
                                    </p>
                                </div>

                                {/* input02 — Center aligned */}
                                <div style={{ textAlign: "center" }}>
                                    <span
                                        style={{
                                            display: "inline-block",
                                            fontSize: "0.75rem",
                                            fontWeight: "600",
                                            color: "#6b7280",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.8px",
                                            marginBottom: "4px",
                                        }}
                                    >
                                        Info 02
                                    </span>
                                    <p style={{ margin: 0, color: "#374151", fontSize: "0.95rem" }}>
                                        {item.input02}
                                    </p>
                                </div>

                                {/* input03 — Right aligned */}
                                <div style={{ textAlign: "right" }}>
                                    <span
                                        style={{
                                            display: "inline-block",
                                            fontSize: "0.75rem",
                                            fontWeight: "600",
                                            color: "#6b7280",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.8px",
                                            marginBottom: "4px",
                                        }}
                                    >
                                        Info 03
                                    </span>
                                    <p style={{ margin: 0, color: "#374151", fontSize: "0.95rem" }}>
                                        {item.input03}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </section>

            </main>

            <DownSide />
        </>
    )
}

export default Skills
