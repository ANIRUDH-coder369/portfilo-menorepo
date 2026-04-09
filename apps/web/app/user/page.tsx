"use client"

import Link from "next/link"

import { useRouter } from "next/navigation"
import Navbar from "../_compontes/Navbar"
import { useGetSkillQuery } from "../../redux/api/skill.apis"
import { useGetProjectQuery } from "../../redux/api/project.api"
import { useGetQuery } from "../../redux/api/infromation.apis"
import DownSide from "../_compontes/DownSide"

const Page = () => {
    const { data } = useGetSkillQuery()
    const { data: getData } = useGetProjectQuery()
    const { data: Data } = useGetQuery()
    const router = useRouter()

    return (
        <>
            <Navbar />
            <div className="hero">
                {/* LEFT */}
                <div className="hero-left">
                    <h1>
                        Hi, I'm <br />
                        <span>Anirudh Sontakke</span>
                    </h1>

                    <p>MERN Stack Developer crafting beautiful web experiences</p>

                    <div className="hero-buttons">
                        <button className="primary-btn" onClick={() => {
                            router.push("/user/Contact")
                        }}>Get in Touch →</button>
                        <button className="secondary-btn">⬇ Download CV</button>
                    </div>
                </div>

                {/* RIGHT */}
                <div className="hero-right">
                    <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
                        alt="profile"
                    />
                </div>
            </div>

            {/* INFO SECTION */}
            {
                Data && Data.result?.map(item => (
                    <div key={item.id} className="info-section">

                        {/* LEFT */}
                        <div className="info-left">
                            <h3>{item.text}</h3>
                            <h4>
                                I am a passionate developer building modern, scalable and user-friendly applications.
                            </h4>
                        </div>

                        {/* RIGHT */}
                        <div className="info-right">
                            <div className="info-card">
                                <h3>{item.projectComplete}</h3>
                                <p>Projects</p>
                            </div>

                            <div className="info-card">
                                <h3>{item.technologies}</h3>
                                <p>Technologies</p>
                            </div>

                            <div className="info-card">
                                <h3>{item.yearExperience}</h3>
                                <p>Experience</p>
                            </div>

                            <div className="info-card">
                                <h3>{item.yearExperience}</h3>
                                <p>Clients</p>
                            </div>
                        </div>

                    </div>
                ))
            }

            {/* HERO */}
            <div className="hero">
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085" />
                <div className="overlay" />

                <div className="hero-content">
                    <h1>Hello, I'm a Developer 👋</h1>
                    <p>I build modern web applications</p>

                    <button onClick={() => router.push("/user/project")}>
                        View My Work
                    </button>
                </div>
            </div>

            {/* PROJECTS */}
            <div className="section">
                <h2>Projects</h2>

                <div className="grid">
                    {
                        getData && getData.result?.map(item => (
                            <div key={item.id} className="card">

                                <img
                                    src={"https://images.unsplash.com/photo-1498050108023-c5249f4df085"}
                                />

                                <div className="card-body">
                                    <h4>{item.text}</h4>

                                    <div className="links">
                                        <a href={item.link01} target="_blank">🔗 Live</a>
                                        <a href={item.link02} target="_blank">💻 Code</a>
                                    </div>
                                </div>

                            </div>
                        ))
                    }
                </div>

                <button className="main-btn" onClick={() => router.push("/user/project")}>
                    View All Projects
                </button>
            </div>

            {/* SKILLS */}
            <div className="section light">
                <h2>Skills</h2>

                <div className="grid">
                    {
                        data && data.result?.map(item => (
                            <div key={item.id} className="skill-card">
                                {item.skill}
                            </div>
                        ))
                    }
                </div>

                <button className="main-btn" onClick={() => router.push("/user/skills")}>
                    View All Skills
                </button>
            </div>

            {/* CTA */}
            <div className="cta-wrapper">
                <div className="cta-container">
                    <h1>Ready to Work Together?</h1>
                    <p>Let's discuss your project and bring ideas to life.</p>

                    <Link href="/User/Contact">
                        <button>Get In Touch</button>
                    </Link>
                </div>
            </div>

            <DownSide />

            {/* CSS */}
            <style jsx>{`
                /* INFO SECTION */
                .info-section {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 60px 40px;
                    gap: 40px;
                    background: #fafbfc;
                }

                .info-left h2 {
                    font-size: 24px;
                    margin-bottom: 10px;
                    color: #222;
                }
                    /* HERO MAIN */



                .info-left p {
                    font-size: 14px;
                    color: #666;
                }

                .info-right {
                    flex: 1;
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 15px;
                }

                .info-card {
                    background: white;
                    padding: 18px;
                    border-radius: 10px;
                    text-align: center;
                    border: 1px solid #e0e0e0;
                    transition: 0.3s;
                }

                .info-card h3 {
                    font-size: 18px;
                    color: #667eea;
                }

                .info-card p {
                    font-size: 13px;
                    color: #555;
                }

                .info-card:hover {
                    transform: translateY(-4px);
                    border-color: #667eea;
                    background: #f4f6ff;
                }

                /* HERO */
                .hero {
                    position: relative;
                    height: 400px;
                }

                .hero img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .overlay {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.5);
                }

                .hero-content {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    color: white;
                    text-align: center;
                }

                /* SECTION */
                .section {
                    padding: 80px 20px;
                    text-align: center;
                }

                .light {
                    background: #f5f7fa;
                }

                /* GRID */
                .grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                    gap: 20px;
                    max-width: 1000px;
                    margin: auto;
                }

                /* CARD */
                .card {
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                }

                .card img {
                    width: 100%;
                    height: 160px;
                    object-fit: cover;
                }

                .card-body {
                    padding: 15px;
                    text-align: left;
                }

                /* SKILL */
                .skill-card {
                    background: white;
                    padding: 15px;
                    border-radius: 8px;
                    border: 1px solid #eee;
                }

                /* BUTTON */
                .main-btn {
                    margin-top: 40px;
                    padding: 12px 25px;
                    border: none;
                    border-radius: 6px;
                    background: #667eea;
                    color: white;
                }

                /* CTA */
                .cta-wrapper {
                    padding: 60px;
                }

                .cta-container {
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    padding: 60px;
                    text-align: center;
                    color: white;
                    border-radius: 12px;
                }

                /* RESPONSIVE */
                @media (max-width: 768px) {
                    .info-section {
                        flex-direction: column;
                        text-align: center;
                    }
                }.hero {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 80px 60px;
    min-height: 90vh;
    background: #f9fafb;
}

/* LEFT */
.hero-left {
    flex: 1;
}

.hero-left h1 {
    font-size: 48px;
    font-weight: 700;
    color: #111;
    line-height: 1.2;
}

.hero-left span {
    color: #3b5bdb;
}

.hero-left p {
    margin-top: 15px;
    font-size: 16px;
    color: #666;
}

/* BUTTONS */
.hero-buttons {
    margin-top: 25px;
    display: flex;
    gap: 15px;
}

.primary-btn {
    background: black;
    color: white;
    padding: 12px 20px;
    border-radius: 6px;
    border: none;
    cursor: pointer;
}

.secondary-btn {
    background: white;
    color: black;
    padding: 12px 20px;
    border-radius: 6px;
    border: 1px solid #ddd;
    cursor: pointer;
}

/* RIGHT IMAGE */
.hero-right {
    flex: 1;
    display: flex;
    justify-content: center;
}

.hero-right img {
    width: 320px;
    height: 320px;
    border-radius: 50%;
    object-fit: cover;
    border: 10px solid #e5e7eb;
}

/* RESPONSIVE */
@media (max-width: 768px) {
    .hero {
        flex-direction: column;
        text-align: center;
    }

    .hero-right {
        margin-top: 30px;
    }
}
            `}</style>
        </>
    )
}

export default Page
