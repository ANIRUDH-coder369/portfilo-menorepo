"use client"

import { useState } from "react"
import { useGetAboutQuery } from "../../../redux/api/about.apis"
import Navbar from "../../_compontes/Navbar"
import DownSide from "../../_compontes/DownSide"

const Page = () => {
    const { data } = useGetAboutQuery()
    const [activeTab, setActiveTab] = useState("bio")

    return (
        <>
            <Navbar />

            <div className="about-container">
                <h1 className="title">About Me</h1>
                <p className="subtitle">Get to know me better</p>

                <div className="about-content">

                    {/* LEFT IMAGE */}
                    <div className="left">
                        <img
                            src="https://randomuser.me/api/portraits/women/44.jpg"
                            alt="profile"
                        />
                    </div>

                    {/* RIGHT */}
                    <div className="right">

                        {/* Tabs */}
                        <div className="tabs">
                            <button
                                className={activeTab === "bio" ? "active" : ""}
                                onClick={() => setActiveTab("bio")}
                            >
                                Bio
                            </button>

                            <button
                                className={activeTab === "education" ? "active" : ""}
                                onClick={() => setActiveTab("education")}
                            >
                                Education
                            </button>

                            <button
                                className={activeTab === "personal" ? "active" : ""}
                                onClick={() => setActiveTab("personal")}
                            >
                                Personal
                            </button>
                        </div>

                        {/* DATA */}
                        {
                            data && data.result?.map(item => (
                                <div key={item.id} className="info">

                                    {/* BIO */}
                                    {activeTab === "bio" && (
                                        <>
                                            <h2>Hello There!</h2>
                                            <p>{item.bio}</p>
                                        </>
                                    )}

                                    {/* EDUCATION */}
                                    {activeTab === "education" && (
                                        <>
                                            <h2>Education</h2>
                                            <p>{item.education}</p>
                                        </>
                                    )}

                                    {/* PERSONAL */}
                                    {activeTab === "personal" && (
                                        <>
                                            <h2>Personal Info</h2>

                                            <div className="details">
                                                <p><b>DOB:</b> {item.dateofBirth}</p>
                                                <p><b>Email:</b> {item.email}</p>
                                                <p><b>Language:</b> {item.language}</p>
                                                <p><b>Location:</b> {item.location}</p>
                                                <p><b>Phone:</b> {item.phone}</p>
                                            </div>
                                        </>
                                    )}

                                </div>
                            ))
                        }

                    </div>
                </div>
            </div>

            <DownSide />

            {/* CSS */}
            <style jsx>{`
                .about-container {
                    padding: 40px 80px;
                    background: #f9f9f9;
                    min-height: 100vh;
                }

                .title {
                    text-align: center;
                    font-size: 40px;
                    font-weight: bold;
                }

                .subtitle {
                    text-align: center;
                    color: gray;
                    margin-bottom: 30px;
                }

                .about-content {
                    display: flex;
                    gap: 40px;
                    align-items: center;
                }

                .left {
                    flex: 1;
                }

                .left img {
                    width: 100%;
                    border-radius: 10px;
                }

                .right {
                    flex: 1;
                }

                .tabs {
                    display: flex;
                    gap: 10px;
                    margin-bottom: 20px;
                }

                .tabs button {
                    padding: 10px 20px;
                    border: none;
                    background: #eee;
                    border-radius: 6px;
                    cursor: pointer;
                }

                .tabs .active {
                    background: #ddd;
                    font-weight: bold;
                }

                .info h2 {
                    margin-bottom: 10px;
                }

                .info p {
                    color: #555;
                    line-height: 1.6;
                }

                .details {
                    margin-top: 20px;
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 10px;
                }

                .details p {
                    background: #fff;
                    padding: 10px;
                    border-radius: 6px;
                }

                @media (max-width: 768px) {
                    .about-content {
                        flex-direction: column;
                    }

                    .about-container {
                        padding: 20px;
                    }
                }
            `}</style>
        </>
    )
}

export default Page
