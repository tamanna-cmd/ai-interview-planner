import React, { useState, useRef, useEffect } from 'react'
import "../style/home.scss"
import { useInterview } from '../hooks/useInterview'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const { loading, generateReport, reports = [], getReports, report } = useInterview()
    
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const resumeRef = useRef(null)
    const navigate = useNavigate()
    console.log(report);

    // Page load hone par reports load karo
    useEffect(() => {
        getReports()
    }, [])

    const handleGenerate = async () => {
        const resumeFile = resumeRef.current?.files[0]

        if (!jobDescription.trim() && !resumeFile) {
            alert("Please provide Job Description or upload a Resume")
            return
        }

        try {
            const data = await generateReport({
                jobDescription,
                selfDescription,
                resumeFile
            })

            if (data && data._id) {
                navigate(`/interview/${data._id}`)
            }
        } catch (error) {
            console.error("Error generating report:", error)
            alert("Failed to generate interview report. Please try again.")
        }
    }

    return (
        <div className="home-page">

            {/* Header */}
            <header className="page-header">
                <h1>Create Your Custom <span className="highlight">Interview Plan</span></h1>
                <p>Let our AI analyze the job requirements and your profile to build a winning strategy.</p>
            </header>

            {/* Main Input Area */}
            <div className="interview-input-group">
                
                {/* Left - Job Description */}
                <div className="left">
                    <label>Target Job Description</label>
                    <textarea 
                        name="jobDescription"
                        placeholder="Enter job Description here..."
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                    />
                </div>

                {/* Right - Resume & Self Description */}
                <div className="right">
                    <div className="input-group">
                        <label htmlFor="resume">Upload Resume</label>
                        <input 
                            type="file" 
                            name="resume" 
                            id="resume" 
                            accept=".pdf"
                            ref={resumeRef}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="selfDescription">Self Description</label>
                        <textarea 
                            name="selfDescription"
                            placeholder="Describe yourself in a few sentences..."
                            value={selfDescription}
                            onChange={(e) => setSelfDescription(e.target.value)}
                        />
                    </div>

                    <button 
                        className="generate-btn"
                        onClick={handleGenerate}
                        disabled={loading}
                    >
                        {loading ? "Generating..." : "Generate Interview Report"}
                    </button>
                </div>
            </div>

            {/* Recent Reports List */}
            {reports.length > 0 && (
                <section className='recent-reports'>
                    <h2>My Recent Interview Plans</h2>
                    <ul className='reports-list'>
                        {reports.map(report => (
                            <li 
                                key={report._id} 
                                className='report-item' 
                                onClick={() => navigate(`/interview/${report._id}`)}
                            >
                                <h3>{report.title || 'Untitled Position'}</h3>
                                <p className='report-meta'>
                                    Generated on {new Date(report.createdAt).toLocaleDateString()}
                                </p>
                                <p className={`match-score ${report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'}`}>
                                    Match Score: {report.matchScore}%
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Footer */}
            <footer className="page-footer">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Help Center</a>
            </footer>

        </div>
    )
}

export default Home