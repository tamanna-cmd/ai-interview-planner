require("dotenv").config()

const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const app = require("./src/app")
const connectToDB = require("./src/config/database")

async function startServer() {
    try {
        await connectToDB()
        console.log("Database connected successfully");

        const server = app.listen(3000, () => {
            console.log("server is running on port 3000");
        });

        // Important: Increase timeout for AI requests
        server.timeout = 240000;          // 4 minutes
        server.keepAliveTimeout = 240000;

    } catch (error) {
        console.error("Failed to start server:", error.message);
    }
}

startServer()

// generateInterviewReport({resume, selfDescription, jobDescription})