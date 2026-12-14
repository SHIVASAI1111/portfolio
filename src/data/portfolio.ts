// Single source of truth. Edit text/links here; UI components read from this file.
// Data below comes from the resume PDF. Anything marked TODO is NOT in the PDF.

export const portfolio = {
  name: "Maroju Shiva Sai",
  initials: "MS",
  role: "AI/ML Engineer",
  headline: "B.Tech graduate in Computer Science & Engineering (AI & ML)",
  subheadline:
    "I build machine learning and Generative AI projects in Python, from network intrusion detection to waste image classification.",
  availability: "Open to entry-level roles",
  location: "Hyderabad, Telangana, India",
  email: "marojushivasai213@gmail.com",
  phone: "+91 9642496976",
  resumeUrl: "/resume.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/shiva-saimaroju-a79499305", // From your earlier profile PDF; not in the new resume
    github: "#", // TODO: Add link
  },
  about: [
    "I'm a 2026 B.Tech graduate in Computer Science & Engineering with a specialization in AI & ML. My project work covers Python development, machine learning, data preprocessing and model evaluation, and I'm growing my skills in Generative AI: LLMs, prompt engineering, RAG workflows and agent frameworks like LangChain and LangGraph.",
    "I've built Defense Wave, a Flask-backed network intrusion detector, and an image classification platform for sustainable waste disposal. I also helped prototype a Personalized Career and Skills Advisor at the Google Cloud Gen AI Exchange Hackathon 2025. I'm looking to contribute to AI/ML and agentic AI solutions.",
  ],
  skills: [
    { group: "Programming & Backend", items: ["Python", "SQL", "REST APIs", "Flask", "Django (fundamentals)"] },
    { group: "Generative & Agentic AI", items: ["LLM Fundamentals", "Prompt Engineering", "RAG Concepts", "LangChain (basics)", "LangGraph (basics)"] },
    { group: "AI & Machine Learning", items: ["Machine Learning", "Deep Learning Fundamentals", "NLP Fundamentals", "Classification", "Model Evaluation"] },
    { group: "Data Processing & Libraries", items: ["Pandas", "NumPy", "Scikit-learn", "Keras", "OpenCV", "Data Cleaning", "Exploratory Data Analysis"] },
    { group: "Tools", items: ["Git", "GitHub", "Jupyter Notebook", "VS Code", "Matplotlib"] },
  ],
  highlights: [
    { label: "Education", value: "B.Tech, CSE (AI & ML), Malla Reddy Engineering College and Management Sciences, 2022–2026" },
    { label: "Certification", value: "Python for Data Science, NPTEL (2026)" },
    { label: "Simulation", value: "Deloitte Data Analytics Job Simulation, Forage (Oct 2026)" },
  ],
  projects: [
    {
      title: "Defense Wave: AI-Based Network Intrusion Detection",
      problem: "Detecting network anomalies and classifying authentication failures.",
      impact:
        "Python application with a Flask backend that serves predictions through a web interface. Compares KNN, SVC and Naive Bayes models, with data preprocessing, feature extraction, model evaluation and documented test validations.",
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Flask"],
      demo: "#", // TODO: Add link
      source: "#", // TODO: Add link
    },
    {
      title: "AI-Driven Platform for Sustainable Waste Disposal",
      problem: "Categorizing waste from images to support sustainable disposal.",
      impact:
        "Image classification application using MobileNetV2 and Random Forest techniques, with image preprocessing, feature extraction and model evaluation to improve classification performance.",
      stack: ["Python", "OpenCV", "Keras", "Scikit-learn"],
      demo: "#", // TODO: Add link
      source: "#", // TODO: Add link
    },
    {
      title: "Personalized Career and Skills Advisor (Hackathon Prototype)",
      problem: "Giving users structured career and skills guidance.",
      impact:
        "Team prototype built at the Google Cloud Gen AI Exchange Hackathon 2025, turning user requirements into structured AI-assisted guidance flows.",
      stack: ["Generative AI"], // TODO: Add exact tech stack (resume doesn't list it)
      demo: "#", // TODO: Add link
      source: "#", // TODO: Add link
    },
  ],
  timeline: [
    {
      kind: "Simulation",
      title: "Data Analytics Job Simulation",
      org: "Deloitte (Forage)",
      date: "Oct 2026",
      bullets: ["Executed data cleaning, validation, anomaly checks and structured analytical reporting aligned with business use cases."],
    },
    { kind: "Certification", title: "Python for Data Science", org: "NPTEL", date: "2026", bullets: [] },
    {
      kind: "Education",
      title: "B.Tech, Computer Science and Engineering (AI & ML)",
      org: "Malla Reddy Engineering College and Management Sciences, Hyderabad",
      date: "2022 – 2026",
      bullets: ["CGPA: 6.49", "No active backlogs"],
    },
    {
      kind: "Workshop",
      title: "Build Your First RAG App",
      org: "Google Developer Group (GDG) On Campus & MREM",
      date: "Oct 2025",
      bullets: [],
    },
    { kind: "Webinar", title: "Agentic AI", org: "GeeksforGeeks & MREM", date: "Sep 2025", bullets: [] },
    { kind: "Education", title: "Intermediate (MPC)", org: "Sri Chaitanya Junior Kalasala", date: "2020 – 2022", bullets: ["CGPA: 8.56"] },
    { kind: "Education", title: "SSC", org: "Kallam Anji Reddy Vidyalaya School", date: "2020", bullets: ["CGPA: 9.8"] },
  ],
};
export type Portfolio = typeof portfolio;
