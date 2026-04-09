"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { CSSProperties, useState } from "react"
import { useForm } from "react-hook-form"
import z, { ZodType } from "zod"
import { useCreateMessageMutation } from "../../../redux/api/Message.apis"
import { usePhoneGetQuery } from "../../../redux/api/auth.apis"
import { CREATE_MESSAGE_REQUEST } from "@repo/types"
import Navbar from "../../_compontes/Navbar"
import DownSide from "../../_compontes/DownSide"

const page = () => {

    const [select, setSelect] = useState<number | null>(null)
    const [add] = useCreateMessageMutation()
    const { data } = usePhoneGetQuery()

    const createMessageSchema = z.object({
        name: z.string().min(1),
        email: z.string().min(1),
        issue: z.string().min(1),
        subject: z.string().min(1)
    }) satisfies ZodType<CREATE_MESSAGE_REQUEST>

    const { register, reset, handleSubmit } = useForm<CREATE_MESSAGE_REQUEST>({
        defaultValues: { name: "", email: "", subject: "", issue: "" },
        resolver: zodResolver(createMessageSchema)
    })

    const handleCreate = async (jack: CREATE_MESSAGE_REQUEST) => {
        try {
            if (select) {
                setSelect(null)
            } else {
                await add(jack).unwrap()
            }
            reset()
        } catch (error) {
            console.log(error)
        }
    }

    return <>
        <>
            <Navbar />

            <div style={styles.page}>

                {/* PAGE HEADER */}
                <div style={styles.header}>
                    <h1 style={styles.headerTitle}>Contact Us</h1>
                    <p style={styles.headerSub}>We'd love to hear from you. Send us a message and we'll respond shortly.</p>
                </div>

                {/* TWO COLUMN GRID */}
                <div style={styles.grid}>

                    {/* ── LEFT: Contact Info ── */}
                    <div style={styles.leftPanel}>

                        <h2 style={styles.leftTitle}>Get in Touch</h2>
                        <p style={styles.leftDesc}>Reach out through any of the channels below.</p>

                        <div style={styles.divider} />

                        {data && data.result?.map(item => (
                            <div key={item.id}>

                                {item.email && (
                                    <div style={styles.infoRow}>
                                        <div style={styles.iconBox}>✉️</div>
                                        <div style={styles.infoTexts}>
                                            <span style={styles.infoLabel}>Email</span>
                                            <span style={styles.infoValue}>{item.email}</span>
                                        </div>
                                    </div>
                                )}

                                {item.phone && (
                                    <div style={styles.infoRow}>
                                        <div style={styles.iconBox}>📞</div>
                                        <div style={styles.infoTexts}>
                                            <span style={styles.infoLabel}>Phone</span>
                                            <span style={styles.infoValue}>{item.phone}</span>
                                        </div>
                                    </div>
                                )}

                                {item.location && (
                                    <div style={styles.infoRow}>
                                        <div style={styles.iconBox}>📍</div>
                                        <div style={styles.infoTexts}>
                                            <span style={styles.infoLabel}>Location</span>
                                            <span style={styles.infoValue}>{item.location}</span>
                                        </div>
                                    </div>
                                )}

                                <div style={styles.socialRow}>

                                    {item.link01 && (
                                        <a
                                            href={item.link01}
                                            target="_blank"
                                            rel="noreferrer"
                                            style={styles.socialBtn}
                                        >
                                            {/* GitHub SVG */}
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="#f9fafb">
                                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12z" />
                                            </svg>
                                            GitHub
                                        </a>
                                    )}

                                    {item.link02 && (
                                        <a
                                            href={item.link02}
                                            target="_blank"
                                            rel="noreferrer"
                                            style={styles.socialBtn}
                                        >
                                            {/* X / Twitter SVG */}
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="#f9fafb">
                                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.632 5.903-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                            </svg>
                                            Twitter
                                        </a>
                                    )}

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* ── RIGHT: Message Form ── */}
                    <div style={styles.rightPanel}>

                        <h2 style={styles.formTitle}>Send a Message</h2>
                        <p style={styles.formDesc}>Fill in the details and we'll get back to you as soon as possible.</p>

                        <form onSubmit={handleSubmit(handleCreate)} style={styles.form}>

                            <div style={styles.formRow}>
                                <div style={styles.field}>
                                    <label style={styles.label}>Full Name</label>
                                    <input type="text" {...register("name")} placeholder="John Doe" style={styles.input} />
                                </div>
                                <div style={styles.field}>
                                    <label style={styles.label}>Email Address</label>
                                    <input type="text" {...register("email")} placeholder="john@example.com" style={styles.input} />
                                </div>
                            </div>

                            <div style={styles.field}>
                                <label style={styles.label}>Subject</label>
                                <input type="text" {...register("subject")} placeholder="How can we help?" style={styles.input} />
                            </div>

                            <div style={styles.field}>
                                <label style={styles.label}>Message</label>
                                <textarea {...register("issue")} placeholder="Write your message here..." style={styles.textarea} />
                            </div>

                            <button type="submit" style={styles.submitBtn}>
                                Send Message &nbsp;→
                            </button>

                        </form>

                    </div>

                </div>

            </div>
        </>
        <DownSide />
    </>
}

/* ─────────────────────────────────────────
   STYLES  (typed as Record<string, CSSProperties>)
───────────────────────────────────────── */

const styles: Record<string, CSSProperties> = {

    page: {
        minHeight: "100vh",
        background: "#f0f2f5",
        padding: "56px 72px 80px",
        fontFamily: "'Segoe UI', sans-serif",
    },

    // ── Header ──
    header: {
        textAlign: "center",
        marginBottom: "48px",
    },
    headerTitle: {
        fontSize: "36px",
        fontWeight: 700,
        color: "#111827",
        marginBottom: "10px",
    },
    headerSub: {
        fontSize: "15px",
        color: "#6b7280",
    },

    // ── Two-column grid ──
    grid: {
        display: "grid",
        gridTemplateColumns: "340px 1fr",
        gap: "28px",
        maxWidth: "1060px",
        margin: "0 auto",
        alignItems: "start",
    },

    // ── Left Panel ──
    leftPanel: {
        background: "#111827",
        borderRadius: "18px",
        padding: "36px 28px",
        display: "flex",
        flexDirection: "column",
        gap: "0px",
    },
    leftTitle: {
        fontSize: "22px",
        fontWeight: 700,
        color: "#f9fafb",
        marginBottom: "8px",
    },
    leftDesc: {
        fontSize: "13.5px",
        color: "#6b7280",
        lineHeight: 1.6,
        marginBottom: "28px",
    },
    divider: {
        height: "1px",
        background: "#1f2937",
        marginBottom: "28px",
    },

    // ── Info rows ──
    infoRow: {
        display: "flex",
        alignItems: "flex-start",
        gap: "14px",
        marginBottom: "20px",
    },
    iconBox: {
        width: "38px",
        height: "38px",
        borderRadius: "10px",
        background: "#1f2937",
        border: "1px solid #374151",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "15px",
        flexShrink: 0,
    },
    infoTexts: {
        display: "flex",
        flexDirection: "column",
        gap: "3px",
        paddingTop: "2px",
    },
    infoLabel: {
        fontSize: "10px",
        fontWeight: 700,
        color: "#4b5563",
        textTransform: "uppercase",
        letterSpacing: "0.8px",
    },
    infoValue: {
        fontSize: "13.5px",
        color: "#d1d5db",
        wordBreak: "break-all",
        lineHeight: 1.4,
    },

    // ── Social Buttons ──
    socialRow: {
        display: "flex",
        gap: "12px",
        marginTop: "8px",
    },
    socialBtn: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        flex: 1,
        padding: "11px 16px",
        background: "#1f2937",
        border: "1px solid #374151",
        borderRadius: "10px",
        color: "#f9fafb",
        fontSize: "13.5px",
        fontWeight: 600,
        cursor: "pointer",
        textDecoration: "none",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
    },

    // ── Right Panel ──
    rightPanel: {
        background: "#ffffff",
        borderRadius: "18px",
        padding: "44px 40px",
        boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
    },
    formTitle: {
        fontSize: "24px",
        fontWeight: 700,
        color: "#111827",
        marginBottom: "6px",
    },
    formDesc: {
        fontSize: "13.5px",
        color: "#9ca3af",
        marginBottom: "32px",
        paddingBottom: "28px",
        borderBottom: "1px solid #f3f4f6",
    },

    // ── Form ──
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "22px",
    },
    formRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
    },
    field: {
        display: "flex",
        flexDirection: "column",
        gap: "7px",
    },
    label: {
        fontSize: "11.5px",
        fontWeight: 700,
        color: "#374151",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
    },
    input: {
        padding: "13px 16px",
        borderRadius: "10px",
        border: "1.5px solid #e5e7eb",
        background: "#f9fafb",
        fontSize: "14px",
        color: "#111827",
        fontFamily: "'Segoe UI', sans-serif",
        outline: "none",
    },
    textarea: {
        padding: "13px 16px",
        borderRadius: "10px",
        border: "1.5px solid #e5e7eb",
        background: "#f9fafb",
        fontSize: "14px",
        color: "#111827",
        fontFamily: "'Segoe UI', sans-serif",
        outline: "none",
        minHeight: "130px",
        resize: "vertical",
        lineHeight: 1.6,
    },
    submitBtn: {
        padding: "14px 28px",
        background: "#111827",
        color: "#f9fafb",
        border: "none",
        borderRadius: "10px",
        fontSize: "14.5px",
        fontWeight: 600,
        cursor: "pointer",
        fontFamily: "'Segoe UI', sans-serif",
        marginTop: "4px",
    },

}

export default page
