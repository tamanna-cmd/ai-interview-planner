const resume = {
  name: "Rahul Sharma",
  title: "Full Stack Developer",
  contact: {
    email: "rahul.sharma.dev@gmail.com",
    phone: "+91 98765 43210",
    location: "Panipat, Haryana"
  },
  summary: "Passionate Full Stack Developer with 4 years of experience in building scalable web applications using MERN stack. Focused on clean code and great user experience.",

  experience: [
    {
      role: "Full Stack Developer",
      company: "TechNova Solutions",
      duration: "Jan 2023 - Present",
      details: "Developed multiple web applications using React, Node.js & MongoDB. Improved app performance by 40%."
    },
    {
      role: "Junior Developer",
      company: "CodeSphere Pvt Ltd",
      duration: "Jul 2022 - Dec 2022",
      details: "Worked on frontend and backend integration for client projects."
    }
  ],

  education: [
    {
      degree: "B.Tech Computer Science",
      school: "Kurukshetra University",
      year: "2018 - 2022"
    }
  ],

  skills: [
    "JavaScript", "React.js", "Node.js", "Express.js", 
    "MongoDB", "Tailwind CSS", "Git", "REST APIs"
  ],

  projects: [
    {
      name: "Resume Builder",
      description: "MERN stack app to create and download professional resumes."
    },
    {
      name: "E-Commerce Site",
      description: "Full-featured online store with cart and payment system."
    }
  ]
};





const selfDescription = "I am a dedicated Full Stack Developer skilled in the MERN stack. I enjoy building responsive and scalable web applications with clean, maintainable code. Always eager to learn new technologies and deliver high-quality solutions.";




const jobDescription = "We are looking for a Full Stack Developer with strong experience in React, Node.js, and MongoDB. Must have good knowledge of REST APIs and modern frontend frameworks. 2+ years of experience preferred.";




module.exports = {
    resume, selfDescription, jobDescription
}