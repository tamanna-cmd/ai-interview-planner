import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api"
import { useContext } from "react"
import { InterviewContext } from "../Interview.context"

export const useInterview = () => {

    const context = useContext(InterviewContext)

    if(!context) {
        throw new Error("useInterview must be used within InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport || response)
            return response.interviewReport || response
        } 
        catch(error) {
            console.error("Generate Report Error:", error);
            throw error;   // re-throw for better handling
        } 
        finally {
            setLoading(false)
        }
    }

    const getReportById = async (interviewId) => {
        setLoading(true)   

        try {
            const response = await getInterviewReportById(interviewId)
            
            // Sirf yeh line change ki hai
            const fetchedReport = response.interviewReport || response.data || response;
            
            setReport(fetchedReport);
            return fetchedReport;
        }
        catch (error) {
            console.error("Get Report By Id Error:", error)
            throw error;           // re-throw kiya taaki frontend mein error handle ho sake
        }
        finally {
            setLoading(false)
        }
    }

    const getReports = async () => {
        setLoading(true)

        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)  
            return response.interviewReports 
        } 
        catch (error) {
            console.error("Get All Reports Error:", error)
            setReports([])   
        } 
        finally {
            setLoading(false)
        }
    }

    const getResumePdf = async (interviewId) => {
        setLoading(true)
         
        try {
            const response = await generateResumePdf({ interviewId })
            
            // If you are getting PDF buffer
            const url = window.URL.createObjectURL(new Blob([response], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewId}.pdf`)
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            window.URL.revokeObjectURL(url)
        }
        catch (error) {
            console.error("Get Resume PDF Error:", error)
            alert("Failed to download resume PDF")
        } 
        finally {
            setLoading(false)
        }
    }

    return { 
        loading, 
        report, 
        reports, 
        generateReport, 
        getReportById,
        getReports,
        getResumePdf
    }
}