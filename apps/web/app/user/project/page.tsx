"use client"

import { useGetProjectQuery } from "../../../redux/api/project.api"
import DownSide from "../../_compontes/DownSide"
import Navbar from "../../_compontes/Navbar"



interface ProjectItem {
    _id: string
    text: string
    link01: string
    link02: string
}

interface ProjectResponse {
    result: ProjectItem[]
}

const styles = `
    .page {
        min-height: 100vh;
        background-color: #0d0d0d;
        color: white;
        font-family: 'Segoe UI', sans-serif;
    }
    .page-title {
        padding: 40px 40px 16px;
    }
    .page-title h1 {
        font-size: 2.5rem;
        font-weight: 700;
        margin: 0;
    }
    .page-title h1 span {
        color: #f59e0b;
    }
    .page-title p {
        color: #9ca3af;
        margin-top: 6px;
        font-size: 0.9rem;
    }
    .cards-container {
        padding: 24px 40px;
        display: flex;
        flex-direction: column;
        gap: 32px;
    }
    .card {
        display: flex;
        flex-direction: row;
        max-width: 760px;
        background-color: #161616;
        border: 1px solid #2a2a2a;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 4px 24px rgba(0,0,0,0.4);
    }
    .card-image {
        width: 260px;
        min-height: 200px;
        flex-shrink: 0;
        overflow: hidden;
    }
    .card-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
    .card-content {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 24px 24px 24px 20px;
        flex: 1;
    }
    .card-content h2 {
        font-size: 1.25rem;
        font-weight: 600;
        color: #ffffff;
        margin: 0 0 16px 0;
        line-height: 1.4;
    }
    .card-links {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    .link-live {
        display: flex;
        align-items: center;
        gap: 8px;
        text-decoration: none;
        color: #f59e0b;
        font-size: 0.85rem;
    }
    .link-github {
        display: flex;
        align-items: center;
        gap: 8px;
        text-decoration: none;
        color: #60a5fa;
        font-size: 0.85rem;
    }
    .badge-live {
        background-color: rgba(245,158,11,0.1);
        border: 1px solid rgba(245,158,11,0.25);
        border-radius: 999px;
        padding: 2px 10px;
        font-size: 0.75rem;
        white-space: nowrap;
    }
    .badge-github {
        background-color: rgba(96,165,250,0.1);
        border: 1px solid rgba(96,165,250,0.25);
        border-radius: 999px;
        padding: 2px 10px;
        font-size: 0.75rem;
        white-space: nowrap;
    }
    .link-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 220px;
    }
`

const Project = () => {
    const { data } = useGetProjectQuery() as { data: ProjectResponse | undefined }

    return (
        <>
            <style>{styles}</style>

            <div className="page">
                <Navbar />

                <div className="page-title">
                    <h1>My <span>Projects</span></h1>
                    <p>A collection of work and builds</p>
                </div>

                <div className="cards-container">
                    {data && data.result.map((item: ProjectItem) => (
                        <div key={item._id} className="card">

                            <div className="card-image">
                                <img
                                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop"
                                    alt="project"
                                />
                            </div>

                            <div className="card-content">
                                <h2>{item.text}</h2>

                                <div className="card-links">
                                    <a href={item.link01} target="_blank" rel="noopener noreferrer" className="link-live">
                                        <span className="badge-live">🔗 Live</span>
                                        <span className="link-text">{item.link01}</span>
                                    </a>

                                    <a href={item.link02} target="_blank" rel="noopener noreferrer" className="link-github">
                                        <span className="badge-github">🐙 GitHub</span>
                                        <span className="link-text">{item.link02}</span>
                                    </a>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

                <DownSide />
            </div>
        </>
    )
}

export default Project