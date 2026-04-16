const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");
const playwright = require('playwright');

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job description"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("the technical question can be asked in the interview"),
        intention: z.string().describe("the intention of interviewer behind asking the question"),
        answer: z.string().describe("how to answer the question, what points to cover, what approach to take etc."),
    })).describe("Technical questions that can be asked in the interview along with their intentions and how to answer them"),

    behavioralQuestions: z.array(z.object({
        question: z.string().describe("the behavioral question can be asked in the interview"),
        intention: z.string().describe("the intention of interviewer behind asking the question"),
        answer: z.string().describe("how to answer the question, what points to cover, what approach to take etc."),
    })).describe("Behavioral questions that can be asked in interview along with their intention and how to answer them"),

    skillGaps: z.array(z.object({
        skill: z.string().describe("the skill which the candidate is lacking"),
        severity: z.enum(["low", "medium", "high"]).describe("The severity of the skill gap i.e. How important is that skill for the job"),
    })).describe("List of skill gaps in the candidate's profile along with their severity"),

    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structure, system design, mock interview etc."),
        tasks: z.array(z.string()).describe("List of the tasks to be done on this day to follow preparation plan"),
    })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),
    title: z.string().describe("the title of the job for which interview report is generated"),
})

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

    const prompt = `You MUST return ONLY valid JSON. No extra text, no explanation.

                    Strictly follow this exact structure and nothing else:
                    
                    {
                      "matchScore": number (0-100),
                      "technicalQuestions": [
                        {"question": "string", "intention": "string", "answer": "string"}
                      ],
                      "behavioralQuestions": [
                        {"question": "string", "intention": "string", "answer": "string"}
                      ],
                      "skillGaps": [
                        {"skill": "string", "severity": "low"|"medium"|"high"}
                      ],
                      "preparationPlan": [
                        {"day": number, "focus": "string", "tasks": ["task1", "task2"]}
                      ],
                      "title" : "string - exact job title from the Job Description"
                    }
                    
                    Resume: ${resume}
                    Self Description: ${selfDescription}
                    Job Description: ${jobDescription}
                    
                    Generate the JSON format now:`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",           
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                // responseSchema: zodToJsonSchema(interviewReportSchema),
            },
        });

        const text = response.text;
        console.log("Raw AI Response:", text);

        console.log("✅ Interview Report Generated Successfully!");
        return JSON.parse(text);

    } catch (error) {
        console.error("❌ Error generating interview report:", error.message);
        throw error;
    }
}


async function generatePdfFromHtml(htmlContent) {
    const browser = await playwright.chromium.launch()
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" })

    const pdfBuffer = await page.pdf({
        format: "A4", margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm"
        }
    })

    await browser.close()

    return pdfBuffer
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {

    const resumePdfSchema = z.object({
        html: z.string().describe("The HTML content of the resume which can be converted to PDF using any library like puppeteer")
    })

   const prompt = `Generate resume for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                    `

    try {
        const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(resumePdfSchema),
        }
    })

    console.log("working 1");

    const jsonContent = JSON.parse(response.text)

    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)

    return pdfBuffer

    } catch (error) {
        console.error("❌ Error generating resume pdf Buffer:", error.message);
        throw error;
    }
}

module.exports = { generateInterviewReport, generateResumePdf }